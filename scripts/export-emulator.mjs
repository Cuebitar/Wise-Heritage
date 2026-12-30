/**
 * scripts/export-emulator.mjs
 * Exports ALL Firestore data from the local emulator to scripts/emulator-export.json.
 *
 * Usage:
 *   node scripts/export-emulator.mjs
 *
 * Requires the Firestore emulator running on localhost:8080.
 */

import { writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { initializeApp, getApps } from 'firebase-admin/app'
import { getFirestore, Timestamp, GeoPoint } from 'firebase-admin/firestore'

// ─── Point Admin SDK at the local emulator ────────────────────────────────────
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080'

const app = getApps().length
  ? getApps()[0]
  : initializeApp({ projectId: 'wise-heritage-dev' })

const db = getFirestore(app)

const __filename = fileURLToPath(import.meta.url)
const __dir = dirname(__filename)
const OUTPUT_PATH = join(__dir, 'emulator-export.json')

// ─── Serialize Firestore special types so JSON.stringify handles them ─────────
function serializeValue(value) {
  if (value === null || value === undefined) return value
  if (value instanceof Timestamp) {
    return { _type: 'timestamp', _seconds: value.seconds, _nanoseconds: value.nanoseconds }
  }
  if (value instanceof GeoPoint) {
    return { _type: 'geopoint', _latitude: value.latitude, _longitude: value.longitude }
  }
  if (value && typeof value === 'object' && value.constructor?.name === 'DocumentReference') {
    return { _type: 'reference', _path: value.path }
  }
  if (Array.isArray(value)) {
    return value.map(serializeValue)
  }
  if (typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, serializeValue(v)]))
  }
  return value
}

// ─── Recursively export a collection and its subcollections ──────────────────
async function exportCollection(collRef) {
  const snapshot = await collRef.get()
  const docs = {}

  for (const docSnap of snapshot.docs) {
    const data = serializeValue(docSnap.data())
    const subcollections = await docSnap.ref.listCollections()
    const subcollectionData = {}

    for (const subcoll of subcollections) {
      subcollectionData[subcoll.id] = await exportCollection(subcoll)
    }

    docs[docSnap.id] = { _data: data, _subcollections: subcollectionData }
  }

  return docs
}

// ─── Main ─────────────────────────────────────────────────────────────────────
console.log('Connecting to emulator at 127.0.0.1:8080 …')

const rootCollections = await db.listCollections()
console.log(`Found ${rootCollections.length} root collection(s): ${rootCollections.map(c => c.id).join(', ')}`)

const exportData = {}

for (const coll of rootCollections) {
  console.log(`  Exporting collection: ${coll.id} …`)
  exportData[coll.id] = await exportCollection(coll)
  const count = Object.keys(exportData[coll.id]).length
  console.log(`    → ${count} document(s)`)
}

writeFileSync(OUTPUT_PATH, JSON.stringify(exportData, null, 2))
console.log(`\nExport complete. Written to: ${OUTPUT_PATH}`)
