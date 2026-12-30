import { applicationDefault, cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'

// Emulator mode is decided solely by FIREBASE_USE_EMULATORS. The .env vars
// FIREBASE_AUTH_EMULATOR_HOST / FIREBASE_FIRESTORE_EMULATOR_HOST are meant for
// the client SDK (via runtimeConfig), but the Admin SDK reads the same names —
// so in live mode they must be cleared or Firestore/Auth silently lose credentials.
const useEmulators = process.env.FIREBASE_USE_EMULATORS === 'true'

if (useEmulators) {
  let authHost =
    process.env.FIREBASE_AUTH_EMULATOR_HOST_SERVER ||
    process.env.FIREBASE_AUTH_EMULATOR_HOST ||
    '127.0.0.1'
  // Admin SDK requires host:port format
  if (!authHost.includes(':')) {
    authHost = `${authHost}:${process.env.FIREBASE_AUTH_EMULATOR_PORT || 9099}`
  }
  process.env.FIREBASE_AUTH_EMULATOR_HOST = authHost

  // Firestore emulator, used by server API routes (products, sitemap)
  if (!process.env.FIRESTORE_EMULATOR_HOST) {
    const host = process.env.FIREBASE_FIRESTORE_EMULATOR_HOST || '127.0.0.1'
    const port = process.env.FIREBASE_FIRESTORE_EMULATOR_PORT || '8080'
    process.env.FIRESTORE_EMULATOR_HOST = host.includes(':') ? host : `${host}:${port}`
  }
} else {
  delete process.env.FIREBASE_AUTH_EMULATOR_HOST
  delete process.env.FIRESTORE_EMULATOR_HOST
}

const getInlineCredential = () => {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replaceAll(String.raw`\n`, '\n')

  if (!projectId || !clientEmail || !privateKey) return null

  return cert({
    projectId,
    clientEmail,
    privateKey,
  })
}

export const getFirebaseAdminApp = () => {
  if (getApps().length) return getApps()[0]

  if (useEmulators) {
    return initializeApp({ projectId: process.env.FIREBASE_ADMIN_PROJECT_ID ?? 'wise-heritage-dev' })
  }

  const credential = getInlineCredential() ?? applicationDefault()
  return initializeApp({ credential })
}

export const getFirebaseAdminAuth = () => {
  return getAuth(getFirebaseAdminApp())
}

export const mergeCustomClaims = async (uid, claims) => {
  const adminAuth = getFirebaseAdminAuth()
  const user = await adminAuth.getUser(uid)
  const mergedClaims = { ...user.customClaims, ...claims }

  await adminAuth.setCustomUserClaims(uid, mergedClaims)
  return mergedClaims
}
