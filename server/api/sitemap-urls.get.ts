import { getFirestore } from 'firebase-admin/firestore'
import { getFirebaseAdminApp } from '~/lib/firebaseAdmin'
import { categorySlug } from '~/utils/categoryMeta'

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
      const today = new Date().toISOString().slice(0, 10)
      const categoriesSeen = new Map<string, string>()

      const productUrls = snap.docs.map((doc) => {
        const data = doc.data()
        const slug = data.slug || doc.id
        const lastmod = data.updatedAt?.toDate?.().toISOString().slice(0, 10) ?? today

        // Track the most recent update per category so its dedicated page carries a real lastmod too
        if (data.category) {
          const existing = categoriesSeen.get(data.category)
          if (!existing || lastmod > existing) categoriesSeen.set(data.category, lastmod)
        }

        return {
          loc: `/products/${slug}`,
          lastmod,
        }
      })

      // Dedicated category landing pages — only for categories with at least one published product,
      // so an empty category (no products yet) never gets sitemapped or crawled as a thin page.
      const categoryUrls = [...categoriesSeen.entries()].map(([category, lastmod]) => ({
        loc: `/products/category/${categorySlug(category)}`,
        lastmod,
      }))

      return [...productUrls, ...categoryUrls]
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
