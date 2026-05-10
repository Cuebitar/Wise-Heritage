import { getHeader, readBody } from 'h3'
import { getFirebaseAdminAuth, mergeCustomClaims } from '~/lib/firebaseAdmin'

export default defineEventHandler(async (event) => {
  const authHeader = getHeader(event, 'authorization')

  if (!authHeader?.startsWith('Bearer ')) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Missing Firebase ID token.',
    })
  }

  const token = authHeader.slice('Bearer '.length)
  const adminAuth = getFirebaseAdminAuth()
  const decodedToken = await adminAuth.verifyIdToken(token)

  const body = await readBody<{ passwordUpdated?: boolean }>(event).catch(
    (): { passwordUpdated?: boolean } => ({})
  )
  const passwordUpdated = typeof body.passwordUpdated === 'boolean' ? body.passwordUpdated : true

  const claims = await mergeCustomClaims(decodedToken.uid, { passwordUpdated })

  return {
    ok: true,
    claims: {
      role: claims.role ?? null,
      passwordUpdated: Boolean(claims.passwordUpdated),
    },
  }
})
