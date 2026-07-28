import { getFirestore } from 'firebase-admin/firestore'
import { getFirebaseAdminApp } from '~/lib/firebaseAdmin'

export default defineCachedEventHandler(
  async () => {
    try {
      const adminApp = getFirebaseAdminApp()
      // `getApps()[0]` can be typed as `FirebaseApp | undefined`, so we guard for TS.
      if (!adminApp) throw new Error('Firebase Admin app is not initialized')

      const db = getFirestore(adminApp)
      const snap = await db
        .collection('products')
        .where('isPublished', '==', true)
        .get()

      // Comparison pages (pages/compare/) are intentionally left out of the sitemap for now —
      // they're live for direct/preview access but not yet ready to be publicly discoverable.
      return snap.docs.map((doc) => {
        const data = doc.data()
        const slug = data.slug || doc.id
        const lastmod =
          data.updatedAt?.toDate?.().toISOString().slice(0, 10) ??
          new Date().toISOString().slice(0, 10)

        return {
          loc: `/products/${slug}`,
          lastmod,
        }
      })
    } catch (err) {
      console.error('[sitemap-urls] Firestore error:', err)
      return []
    }
  },
  {
    name: 'sitemap-urls',
    maxAge: 60 * 60,
  },
)
