/**
 * scripts/pull-from-live.mjs
 * Copies all Firestore data from the live (production) database into the local emulator.
 *
 * Usage:
 *   node --env-file=.env scripts/pull-from-live.mjs
 *
 * Requirements:
 *   - Firestore emulator running on localhost:8080
 *   - .env with FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY
 */

import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore, Timestamp, GeoPoint } from 'firebase-admin/firestore'

// ─── Credentials ──────────────────────────────────────────────────────────────
const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replaceAll(String.raw`\n`, '\n')

if (!projectId || !clientEmail || !privateKey) {
  console.error('Missing required env vars: FIREBASE_ADMIN_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY')
  console.error('Run: node --env-file=.env scripts/pull-from-live.mjs')
  process.exit(1)
}

// ─── Source: live production Firestore ────────────────────────────────────────
const prodApp = initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) }, 'prod')
const prodDb = getFirestore(prodApp)

// ─── Target: local emulator (use explicit settings instead of env var) ────────
const emulatorApp = initializeApp({ projectId }, 'emulator')
const emulatorDb = getFirestore(emulatorApp)
emulatorDb.settings({ host: '127.0.0.1:8080', ssl: false })

// ─── Copy helpers ─────────────────────────────────────────────────────────────
function cloneValue(value, targetDb) {
  if (value === null || value === undefined) return value
  if (value instanceof Timestamp) return new Timestamp(value.seconds, value.nanoseconds)
  if (value instanceof GeoPoint) return new GeoPoint(value.latitude, value.longitude)
  if (value && value.constructor?.name === 'DocumentReference') {
    return targetDb.doc(value.path)
  }
  if (Array.isArray(value)) return value.map(v => cloneValue(v, targetDb))
  if (typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cloneValue(v, targetDb)]))
  }
  return value
}

async function copyCollection(sourceCollRef, targetCollRef) {
  const snapshot = await sourceCollRef.get()
  if (snapshot.empty) return 0

  let count = 0
  const BATCH_SIZE = 400

  for (let i = 0; i < snapshot.docs.length; i += BATCH_SIZE) {
    const batch = emulatorDb.batch()
    for (const docSnap of snapshot.docs.slice(i, i + BATCH_SIZE)) {
      batch.set(targetCollRef.doc(docSnap.id), cloneValue(docSnap.data(), emulatorDb))
      count++
    }
    await batch.commit()
  }

  for (const docSnap of snapshot.docs) {
    const subcollections = await docSnap.ref.listCollections()
    for (const subcoll of subcollections) {
      const targetSubcoll = targetCollRef.doc(docSnap.id).collection(subcoll.id)
      count += await copyCollection(subcoll, targetSubcoll)
    }
  }

  return count
}

// ─── Main ─────────────────────────────────────────────────────────────────────
console.log(`Connecting to live Firestore (project: ${projectId}) …`)
const rootCollections = await prodDb.listCollections()
console.log(`Found ${rootCollections.length} collection(s): ${rootCollections.map(c => c.id).join(', ')}\n`)

for (const coll of rootCollections) {
  process.stdout.write(`Copying ${coll.id} … `)
  const count = await copyCollection(coll, emulatorDb.collection(coll.id))
  console.log(`${count} doc(s) written`)
}

console.log('\nDone. Emulator now mirrors live Firestore.')
console.log('Save the state with: npm run emulator:save')
