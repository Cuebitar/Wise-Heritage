/**
 * scripts/sync-live-to-staging.mjs
 * Mirrors Firestore data from the live (production) project into the staging
 * project, so staging.wiseheritage.com.my shows the same content as the live site.
 *
 * Copies every root collection (and subcollections) from live, overwriting the
 * matching documents on staging. Documents that exist only on staging are kept
 * unless --prune is passed. Live is never written to.
 *
 * Storage is not synced: both environments already read the same bucket (see
 * apphosting.staging.yaml). Auth users are not synced either — staging has its
 * own Auth project and its own admin accounts.
 *
 * Usage:
 *   npm run sync-staging                       # copy everything
 *   npm run sync-staging -- --dry-run          # preview, write nothing
 *   npm run sync-staging -- --prune            # also delete staging-only docs (asks first)
 *   npm run sync-staging -- --collections=products,settings
 *
 * Requirements:
 *   - .env         with live FIREBASE_ADMIN_* credentials (loaded via --env-file)
 *   - .env.staging with staging FIREBASE_ADMIN_* credentials (read by this script;
 *     override the path with STAGING_ENV_FILE=path/to/file)
 */

import { readFileSync } from 'node:fs'
import * as readline from 'node:readline/promises'
import { cert, initializeApp } from 'firebase-admin/app'
import { getFirestore, Timestamp, GeoPoint } from 'firebase-admin/firestore'

const args = process.argv.slice(2)
const dryRun = args.includes('--dry-run')
const prune = args.includes('--prune')
const assumeYes = args.includes('--yes')
const onlyCollections = args.find(a => a.startsWith('--collections='))?.split('=')[1]?.split(',').filter(Boolean)

// ─── DO NOT talk to the emulator — both sides are real projects ───────────────
delete process.env.FIRESTORE_EMULATOR_HOST
delete process.env.FIREBASE_AUTH_EMULATOR_HOST

// ─── Credentials ──────────────────────────────────────────────────────────────
const parseEnvFile = (path) => {
  let text
  try {
    text = readFileSync(path, 'utf8')
  } catch {
    console.error(`Could not read ${path}. Set STAGING_ENV_FILE to point at the staging env file.`)
    process.exit(1)
  }
  return Object.fromEntries(
    text.split('\n')
      .map(line => line.trim())
      .filter(line => line && !line.startsWith('#') && line.includes('='))
      .map((line) => {
        const i = line.indexOf('=')
        return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^(['"])(.*)\1$/, '$2')]
      }),
  )
}

const credentialFrom = (env, label) => {
  const projectId = env.FIREBASE_ADMIN_PROJECT_ID
  const clientEmail = env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = env.FIREBASE_ADMIN_PRIVATE_KEY?.replaceAll(String.raw`\n`, '\n')
  if (!projectId || !clientEmail || !privateKey) {
    console.error(`Missing FIREBASE_ADMIN_PROJECT_ID / FIREBASE_ADMIN_CLIENT_EMAIL / FIREBASE_ADMIN_PRIVATE_KEY for ${label}`)
    console.error('Run: npm run sync-staging')
    process.exit(1)
  }
  return { projectId, credential: cert({ projectId, clientEmail, privateKey }) }
}

const live = credentialFrom(process.env, 'live (.env)')
const staging = credentialFrom(parseEnvFile(process.env.STAGING_ENV_FILE ?? '.env.staging'), 'staging (.env.staging)')

if (live.projectId === staging.projectId) {
  console.error(`Live and staging both point at ${live.projectId}; refusing to sync a project onto itself.`)
  process.exit(1)
}

const liveDb = getFirestore(initializeApp({ credential: live.credential }, 'live'))
const stagingDb = getFirestore(initializeApp({ credential: staging.credential }, 'staging'))

// ─── Copy helpers (same shape as pull-from-live.mjs) ──────────────────────────
function cloneValue(value) {
  if (value === null || value === undefined) return value
  if (value instanceof Timestamp) return new Timestamp(value.seconds, value.nanoseconds)
  if (value instanceof GeoPoint) return new GeoPoint(value.latitude, value.longitude)
  if (value && value.constructor?.name === 'DocumentReference') return stagingDb.doc(value.path)
  if (Array.isArray(value)) return value.map(cloneValue)
  if (typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, cloneValue(v)]))
  }
  return value
}

const BATCH_SIZE = 400
const stats = { written: 0, deleted: 0 }

// Deletes documents in a staging collection that are absent from the live snapshot.
async function pruneStagingOnlyDocs(liveSnapshot, targetColl, indent) {
  const targetSnap = await targetColl.get()
  const liveIds = new Set(liveSnapshot.docs.map(d => d.id))
  for (const docSnap of targetSnap.docs) {
    if (liveIds.has(docSnap.id)) continue
    if (!dryRun) await stagingDb.recursiveDelete(docSnap.ref)
    stats.deleted++
    console.log(`${indent}  delete ${docSnap.ref.path} (staging only)`)
  }
}

async function copyCollection(sourceColl, targetColl, depth = 0) {
  const snapshot = await sourceColl.get()
  const indent = '  '.repeat(depth)
  if (depth === 0) console.log(`${indent}${sourceColl.id}: ${snapshot.size} doc(s)`)

  for (let i = 0; i < snapshot.docs.length; i += BATCH_SIZE) {
    const batch = stagingDb.batch()
    for (const docSnap of snapshot.docs.slice(i, i + BATCH_SIZE)) {
      batch.set(targetColl.doc(docSnap.id), cloneValue(docSnap.data()))
    }
    if (!dryRun) await batch.commit()
    stats.written += Math.min(BATCH_SIZE, snapshot.docs.length - i)
  }

  if (prune) await pruneStagingOnlyDocs(snapshot, targetColl, indent)

  for (const docSnap of snapshot.docs) {
    for (const subcoll of await docSnap.ref.listCollections()) {
      await copyCollection(subcoll, targetColl.doc(docSnap.id).collection(subcoll.id), depth + 1)
    }
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────
console.log(`${dryRun ? '[dry run] ' : ''}Firestore sync: ${live.projectId} → ${staging.projectId}`)
if (prune && !dryRun && !assumeYes) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  const answer = await rl.question(`--prune will DELETE documents on ${staging.projectId} that do not exist on live. Continue? (yes/no) `)
  rl.close()
  if (answer.trim().toLowerCase() !== 'yes') {
    console.log('Aborted.')
    process.exit(0)
  }
}

let collections = await liveDb.listCollections()
if (onlyCollections) {
  const missing = onlyCollections.filter(name => !collections.some(c => c.id === name))
  if (missing.length) console.warn(`Not found on live, ignored: ${missing.join(', ')}`)
  collections = collections.filter(c => onlyCollections.includes(c.id))
}
console.log(`Collections: ${collections.map(c => c.id).join(', ') || '(none)'}\n`)

for (const coll of collections) {
  await copyCollection(coll, stagingDb.collection(coll.id))
}

if (prune && !onlyCollections) {
  const liveNames = new Set(collections.map(c => c.id))
  for (const coll of await stagingDb.listCollections()) {
    if (liveNames.has(coll.id)) continue
    const snap = await coll.get()
    for (const docSnap of snap.docs) {
      if (!dryRun) await stagingDb.recursiveDelete(docSnap.ref)
      stats.deleted++
    }
    console.log(`${coll.id}: staging-only collection, ${snap.size} doc(s) deleted`)
  }
}

const deletedVerb = dryRun ? 'would delete' : 'deleted'
const deletedSummary = prune ? `, ${deletedVerb} ${stats.deleted}` : ''
console.log(`\n${dryRun ? 'Would write' : 'Wrote'} ${stats.written} doc(s)${deletedSummary}.`)

if (dryRun) {
  console.log('Nothing was changed.')
} else {
  const keptNote = prune ? '' : ' (staging-only docs kept; use --prune to remove them)'
  console.log(`Staging now mirrors live${keptNote}.`)
}
