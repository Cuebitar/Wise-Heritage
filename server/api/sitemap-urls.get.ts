import { getFirestore } from 'firebase-admin/firestore'
import { getFirebaseAdminApp } from '~/lib/firebaseAdmin'

// Bump when pages/products/[id].vue's title/description/schema output changes
// (YYYY-MM-DD). Last: length-capped titles and meta descriptions.
const PRODUCT_TEMPLATE_UPDATED = '2026-11-17'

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
        const docDate =
          data.updatedAt?.toDate?.().toISOString().slice(0, 10) ??
          new Date().toISOString().slice(0, 10)
        // Head tags are generated in code, so a template change alters every product
        // page without touching Firestore. Report whichever change is newer.
        let lastmod = PRODUCT_TEMPLATE_UPDATED
        if (docDate > lastmod) lastmod = docDate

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
