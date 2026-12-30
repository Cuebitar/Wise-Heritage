/**
 * scripts/upload-site-assets.mjs
 * One-off: uploads site-wide static images (logo.png, og-image.png) that were
 * previously served from /public to Firebase Storage instead, and prints the
 * resulting URLs so they can be wired into app.vue / og:image meta tags.
 *
 * Usage: node --env-file=.env scripts/upload-site-assets.mjs
 */

import { readFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { getStorage } from 'firebase-admin/storage'
import { getFirebaseAdminApp } from '../lib/firebaseAdmin.js'

const bucketName = process.env.FIREBASE_STORAGE_BUCKET
const app = getFirebaseAdminApp()
const bucket = getStorage(app).bucket(bucketName)

const assets = [
  { local: 'public/logo.png', remote: 'site/logo.png', contentType: 'image/png' },
  { local: 'public/og-image.png', remote: 'site/og-image.png', contentType: 'image/png' },
]

for (const { local, remote, contentType } of assets) {
  const token = randomUUID()
  await bucket.file(remote).save(readFileSync(local), {
    metadata: { contentType, metadata: { firebaseStorageDownloadTokens: token } },
  })
  const url = `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodeURIComponent(remote)}?alt=media&token=${token}`
  console.log(`${local} -> ${url}`)
}
