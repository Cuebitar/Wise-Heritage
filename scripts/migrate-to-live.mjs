/**
 * scripts/migrate-to-live.mjs
 * Clears live Firestore then imports data from scripts/emulator-export.json.
 *
 * IMPORTANT: This script will PERMANENTLY DELETE all existing data in the live
 * Firestore database before writing the exported data. Run with care.
 *
 * Usage:
 *   node --env-file=.env scripts/migrate-to-live.mjs
 *
 * Run export-emulator.mjs first to generate emulator-export.json.
 */

import { readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cert, initializeApp, getApps } from 'firebase-admin/app'
import { getFirestore, Timestamp, GeoPoint } from 'firebase-admin/firestore'
import * as readline from 'node:readline/promises'

const __filename = fileURLToPath(import.meta.url)
const __dir = dirname(__filename)
const EXPORT_PATH = join(__dir, 'emulator-export.json')

// ─── DO NOT set FIRESTORE_EMULATOR_HOST — we want the live database ───────────
delete process.env.FIRESTORE_EMULATOR_HOST
delete process.env.FIREBASE_AUTH_EMULATOR_HOST

// ─── Build live credentials from .env ────────────────────────────────────────
const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replaceAll(String.raw`\n`, '\n')

if (!projectId || !clientEmail || !privateKey) {
  console.error('Missing required env vars: FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY')
  console.error('Make sure you ran: node --env-file=.env scripts/migrate-to-live.mjs')
  process.exit(1)
}

const app = getApps().length
  ? getApps()[0]
  : initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) })

const db = getFirestore(app)

// ─── Deserialize special types from the export JSON ──────────────────────────
function deserializeValue(value) {
  if (value === null || value === undefined) return value
  if (Array.isArray(value)) return value.map(deserializeValue)
  if (typeof value === 'object') {
    if (value._type === 'timestamp') {
      return new Timestamp(value._seconds, value._nanoseconds)
    }
    if (value._type === 'geopoint') {
      return new GeoPoint(value._latitude, value._longitude)
    }
    if (value._type === 'reference') {
      return db.doc(value._path)
    }
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, deserializeValue(v)]))
  }
  return value
}

// ─── Delete all documents in a collection (batched, recursive) ───────────────
async function deleteCollection(collRef) {
  const snapshot = await collRef.get()
  if (snapshot.empty) return

  // Delete subcollections first
  for (const docSnap of snapshot.docs) {
    const subcollections = await docSnap.ref.listCollections()
    for (const subcoll of subcollections) {
      await deleteCollection(subcoll)
    }
  }

  // Delete in batches of 500
  const BATCH_SIZE = 500
  for (let i = 0; i < snapshot.docs.length; i += BATCH_SIZE) {
    const batch = db.batch()
    snapshot.docs.slice(i, i + BATCH_SIZE).forEach(doc => batch.delete(doc.ref))
    await batch.commit()
  }
}

// ─── Write all documents for a collection (batched, recursive) ───────────────
async function importCollection(collRef, collData) {
  const docIds = Object.keys(collData)
  if (docIds.length === 0) return

  const BATCH_SIZE = 500
  for (let i = 0; i < docIds.length; i += BATCH_SIZE) {
    const batch = db.batch()

    for (const docId of docIds.slice(i, i + BATCH_SIZE)) {
      const { _data } = collData[docId]
      const docRef = collRef.doc(docId)
      batch.set(docRef, deserializeValue(_data))
    }

    await batch.commit()
  }

  // Import subcollections after the parent documents are written
  for (const docId of docIds) {
    const { _subcollections } = collData[docId]
    for (const [subcollId, subcollData] of Object.entries(_subcollections)) {
      const subcollRef = collRef.doc(docId).collection(subcollId)
      await importCollection(subcollRef, subcollData)
    }
  }
}

// ─── Confirmation prompt ──────────────────────────────────────────────────────
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

console.log('\n⚠️  WARNING: This will PERMANENTLY DELETE all data in the live Firestore database:')
console.log(`   Project: ${projectId}`)
console.log(`   Then import data from: ${EXPORT_PATH}\n`)

const answer = await rl.question('Type "yes" to confirm: ')
rl.close()

if (answer.trim().toLowerCase() !== 'yes') {
  console.log('Aborted.')
  process.exit(0)
}

// ─── Main ─────────────────────────────────────────────────────────────────────
let exportData
try {
  exportData = JSON.parse(readFileSync(EXPORT_PATH, 'utf-8'))
} catch (err) {
  console.error(`Could not read ${EXPORT_PATH}. Run export-emulator.mjs first.`)
  process.exit(1)
}

const collections = Object.keys(exportData)
console.log(`\nCollections to migrate: ${collections.join(', ')}`)

// ─── Step 1: Clear live database ─────────────────────────────────────────────
console.log('\n[1/2] Clearing live Firestore …')

for (const collId of collections) {
  process.stdout.write(`  Deleting ${collId} … `)
  const collRef = db.collection(collId)
  await deleteCollection(collRef)
  console.log('done')
}

// ─── Step 2: Import emulator data ────────────────────────────────────────────
console.log('\n[2/2] Importing emulator data …')

for (const collId of collections) {
  const collData = exportData[collId]
  const count = Object.keys(collData).length
  process.stdout.write(`  Writing ${collId} (${count} docs) … `)
  await importCollection(db.collection(collId), collData)
  console.log('done')
}

console.log('\nMigration complete.')
