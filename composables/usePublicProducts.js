import { collection, getDocs, query, where } from 'firebase/firestore'

const normalizeArray = (value) => Array.isArray(value) ? value : []
const normalizeObject = (value) => value && typeof value === 'object' && !Array.isArray(value) ? value : {}

const normalizeProduct = (docSnap) => {
  const data = docSnap.data()
  const technicalSpecs = normalizeObject(data.technicalSpecs)
  const brand = data.brand || technicalSpecs.Brand || ''

  return {
    firestoreId: docSnap.id,
    id: data.id || docSnap.id,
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
    technicalSpecs: {
      ...technicalSpecs,
      ...(brand ? { Brand: brand } : {}),
    },
  }
}

export const usePublicProducts = () => {
  const products = useState('public_products', () => [])
  const pending = useState('public_products_pending', () => false)
  const loaded = useState('public_products_loaded', () => false)
  const error = useState('public_products_error', () => null)

  const loadProducts = async ({ force = false } = {}) => {
    if (!process.client || pending.value || (loaded.value && !force)) return products.value

    pending.value = true
    error.value = null

    try {
      const { $db } = useNuxtApp()
      const snapshot = await getDocs(query(
        collection($db, 'products'),
        where('isPublished', '==', true),
      ))

      products.value = snapshot.docs
        .map(normalizeProduct)
        .sort((a, b) => {
          const categorySort = a.category.localeCompare(b.category)
          return categorySort || a.name.localeCompare(b.name)
        })
      loaded.value = true
      return products.value
    } catch (err) {
      console.error('[usePublicProducts] Failed to load products:', err)
      error.value = err
      return products.value
    } finally {
      pending.value = false
    }
  }

  const productBySlug = (slug) => products.value.find((product) => product.slug === slug)

  return {
    products,
    pending,
    loaded,
    error,
    loadProducts,
    productBySlug,
  }
}
