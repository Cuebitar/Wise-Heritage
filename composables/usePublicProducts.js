import { computed } from 'vue'

// Products are fetched from /api/products (server-rendered for SEO).
// The fetch runs during SSR, gets inlined into the payload, and is reused
// across client-side navigations — no per-page Firestore reads in the browser.
export const usePublicProducts = () => {
  const asyncData = useAsyncData(
    'public_products',
    () => $fetch('/api/products'),
    { default: () => [] },
  )

  const { data: products, pending, error, status, refresh } = asyncData

  const loaded = computed(() => status.value === 'success')

  // Awaitable in <script setup> so SSR waits for products before rendering.
  // { force: true } refetches (previous behavior kept for compatibility).
  const loadProducts = async ({ force = false } = {}) => {
    if (force) {
      await refresh()
    } else {
      await asyncData
    }
    return products.value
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
