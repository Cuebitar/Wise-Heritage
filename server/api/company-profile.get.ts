import { getFirestore, Timestamp } from 'firebase-admin/firestore'
import { getFirebaseAdminApp } from '~/lib/firebaseAdmin'

// Firestore Timestamps are not JSON-serializable — convert to ISO strings.
// Mirrors the helper in products.get.ts.
const serializeValue = (value: unknown): unknown => {
  if (value instanceof Timestamp) return value.toDate().toISOString()
  if (Array.isArray(value)) return value.map(serializeValue)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, serializeValue(v)]))
  }
  return value
}

/**
 * Public company profile (settings/companyProfile), served so that SSR can render
 * admin-edited values into the initial HTML.
 *
 * Previously this document was only ever read client-side, which meant the
 * <meta name="description"> and footer/contact details that crawlers saw were
 * always the hardcoded data/site.js defaults — admin edits never reached Google
 * and caused a visible swap after hydration.
 *
 * Returns {} when the document or Admin credentials are unavailable; the caller
 * merges over data/site.js defaults, so an empty result degrades to those.
 */
export default defineCachedEventHandler(
  async () => {
    try {
      const adminApp = getFirebaseAdminApp()
      // `getApps()[0]` can be typed as `FirebaseApp | undefined`, so we guard for TS.
      if (!adminApp) throw new Error('Firebase Admin app is not initialized')

      const db = getFirestore(adminApp)
      const snap = await db.collection('settings').doc('companyProfile').get()

      if (!snap.exists) return {}

      return serializeValue(snap.data()) as Record<string, unknown>
    } catch (err) {
      // Never fail the page render over the profile — fall back to defaults.
      console.error('[company-profile] Firestore error:', err)
      return {}
    }
  },
  {
    name: 'company-profile',
    // Short cache so admin edits appear quickly; swr serves stale while refreshing.
    // Matches the products route.
    maxAge: 60,
    swr: true,
  },
)
