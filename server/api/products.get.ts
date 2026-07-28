import { getFirestore, Timestamp } from 'firebase-admin/firestore'
import { getFirebaseAdminApp } from '~/lib/firebaseAdmin'

const normalizeArray = (value: unknown) => (Array.isArray(value) ? value : [])
const normalizeObject = (value: unknown): Record<string, unknown> =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : {}

// Firestore Timestamps are not JSON-serializable — convert to ISO strings
const serializeValue = (value: unknown): unknown => {
  if (value instanceof Timestamp) return value.toDate().toISOString()
  if (Array.isArray(value)) return value.map(serializeValue)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, serializeValue(v)]))
  }
  return value
}

const normalizeProduct = (doc: FirebaseFirestore.QueryDocumentSnapshot) => {
  const data = serializeValue(doc.data()) as Record<string, any>
  const technicalSpecs = normalizeObject(data.technicalSpecs)
  const brand = data.brand || technicalSpecs.Brand || ''

  return {
    firestoreId: doc.id,
    id: data.id || doc.id,
    ...data,
    brand,
    category: data.category || 'Uncategorized',
    subcategory: data.subcategory || '',
    shortDescription: data.shortDescription || '',
    standoutFeatures: normalizeArray(data.standoutFeatures),
    practitionerBenefits: normalizeArray(data.practitionerBenefits),
    images: normalizeArray(data.images),
    documents: normalizeArray(data.documents),
    faqs: normalizeArray(data.faqs),
    relatedBlogIds: normalizeArray(data.relatedBlogIds),
    name: data.name || '',
    technicalSpecs: {
      ...technicalSpecs,
      ...(brand ? { Brand: brand } : {}),
    },
  }
}

export default defineCachedEventHandler(
  async () => {
    const adminApp = getFirebaseAdminApp()
    // `getApps()[0]` can be typed as `FirebaseApp | undefined`, so we guard for TS.
    if (!adminApp) throw new Error('Firebase Admin app is not initialized')

    const db = getFirestore(adminApp)
    const snap = await db
      .collection('products')
      .where('isPublished', '==', true)
      .get()

    return snap.docs
      .map(normalizeProduct)
      .sort((a, b) => {
        const categorySort = a.category.localeCompare(b.category)
        return categorySort || String(a.name ?? '').localeCompare(String(b.name ?? ''))
      })
  },
  {
    name: 'public-products',
    // Short cache so admin edits appear quickly; swr serves stale while refreshing
    maxAge: 60,
    swr: true,
  },
)
