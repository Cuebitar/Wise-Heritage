import { getFirebaseAdminAuth, mergeCustomClaims } from '../lib/firebaseAdmin.js'

const args = process.argv.slice(2)

const getArgValue = (flag) => {
  const index = args.indexOf(flag)
  if (index === -1) return undefined
  return args[index + 1]
}

const parseBoolean = (value, fallback) => {
  if (value === undefined) return fallback
  return value === 'true'
}

const email = getArgValue('--email')
const uid = getArgValue('--uid')
const passwordUpdated = parseBoolean(getArgValue('--password-updated'), false)

if (!email && !uid) {
  console.error('Usage: npm run set-admin -- --email admin@example.com [--password-updated false]')
  console.error('   or: npm run set-admin -- --uid FIREBASE_UID [--password-updated false]')
  process.exit(1)
}

const adminAuth = getFirebaseAdminAuth()
const targetUser = email
  ? await adminAuth.getUserByEmail(email)
  : await adminAuth.getUser(uid)

const claims = await mergeCustomClaims(targetUser.uid, {
  role: 'admin',
  passwordUpdated,
})

console.log(`Updated claims for ${targetUser.email ?? targetUser.uid}`)
console.log(JSON.stringify(claims, null, 2))
console.log('Ask the user to sign out and sign back in so the new claims refresh.')
