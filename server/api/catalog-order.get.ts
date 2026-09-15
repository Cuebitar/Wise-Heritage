import { getFirestore } from 'firebase-admin/firestore'
import { getFirebaseAdminApp } from '~/lib/firebaseAdmin'

/**
 * Public catalog order (settings/catalogOrder), served so SSR can render the
 * admin's chosen category and product order into the initial HTML.
 * Mirrors company-profile.get.ts. Returns {} when the document or Admin
 * credentials are unavailable; callers fall back to alphabetical order.
 */
export default defineCachedEventHandler(
  async () => {
    try {
      const adminApp = getFirebaseAdminApp()
      if (!adminApp) throw new Error('Firebase Admin app is not initialized')

      const db = getFirestore(adminApp)
      const snap = await db.collection('settings').doc('catalogOrder').get()

      if (!snap.exists) return {}

      const data = snap.data() ?? {}
      return {
        categories: Array.isArray(data.categories) ? data.categories : [],
        products: data.products && typeof data.products === 'object' ? data.products : {},
      }
    } catch (err) {
      console.error('[catalog-order] Firestore error:', err)
      return {}
    }
  },
  {
    name: 'catalog-order',
    maxAge: 60,
    swr: true,
  },
)
