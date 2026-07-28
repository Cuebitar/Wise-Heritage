import { computed } from 'vue'
import { useProductsStore } from '~/stores/products'

// Products are fetched from /api/products (server-rendered for SEO) and cached
// in the Pinia products store. The fetch runs during SSR, gets inlined into the
// payload, and is reused across client-side navigations — no per-page Firestore
// reads in the browser.
export const usePublicProducts = () => {
  const store = useProductsStore()

  const asyncData = useAsyncData(
    'public_products',
    () => store.fetchPublished(),
    { default: () => [] },
  )

  const { pending, error, status, refresh } = asyncData
  const products = computed(() => store.list)

  const loaded = computed(() => status.value === 'success')

  // Awaitable in <script setup> so SSR waits for products before rendering.
  // { force: true } refetches (previous behavior kept for compatibility).
  const loadProducts = async ({ force = false } = {}) => {
    if (force) {
      store.fetched = false
      await refresh()
    } else {
      await asyncData
    }
    return store.list
  }

  const productBySlug = (slug) => store.list.find((product) => product.slug === slug)

  return {
    products,
    pending,
    loaded,
    error,
    loadProducts,
    productBySlug,
  }
}
