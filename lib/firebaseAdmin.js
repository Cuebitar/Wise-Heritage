import { applicationDefault, cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'

if (!process.env.FIREBASE_AUTH_EMULATOR_HOST && process.env.FIREBASE_AUTH_EMULATOR_HOST_SERVER) {
  process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST_SERVER
}

// Auto-set emulator host with port when FIREBASE_USE_EMULATORS=true and no explicit host given
if (process.env.FIREBASE_USE_EMULATORS === 'true' && !process.env.FIREBASE_AUTH_EMULATOR_HOST) {
  process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099'
}

// Ensure the host includes the port (Admin SDK requires host:port format)
if (process.env.FIREBASE_AUTH_EMULATOR_HOST && !process.env.FIREBASE_AUTH_EMULATOR_HOST.includes(':')) {
  process.env.FIREBASE_AUTH_EMULATOR_HOST = `${process.env.FIREBASE_AUTH_EMULATOR_HOST}:9099`
}

const getInlineCredential = () => {
  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!projectId || !clientEmail || !privateKey) return null

  return cert({
    projectId,
    clientEmail,
    privateKey,
  })
}

export const getFirebaseAdminApp = () => {
  if (getApps().length) return getApps()[0]

  const isEmulator = !!process.env.FIREBASE_AUTH_EMULATOR_HOST
  if (isEmulator) {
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
  const mergedClaims = { ...(user.customClaims ?? {}), ...claims }

  await adminAuth.setCustomUserClaims(uid, mergedClaims)
  return mergedClaims
}
