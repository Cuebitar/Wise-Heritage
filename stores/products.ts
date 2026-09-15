import { defineStore } from 'pinia'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore'

// Admin reads/writes go through the client SDK directly (see actions below), so
// documents here are loosely typed Firestore data plus the doc id — not the
// strict public `Product` shape from ~/types/product.
type AdminProduct = Record<string, any> & { firestoreId: string }

export const useProductsStore = defineStore('products', {
  state: () => ({
    list: [] as AdminProduct[],          // published products only (public catalog, from /api/products)
    adminList: [] as AdminProduct[],     // all products regardless of isPublished (admin dashboard)
    current: null as AdminProduct | null, // single product loaded by id, for the admin edit/preview pages
    fetched: false,    // guards the public published-list fetch (/api/products)
    adminFetched: false, // guards the admin all-products fetch
    brands: [] as string[],

    // Manually-set catalog arrangement (settings/catalogOrder): category display
    // order, and per-category product display order. Drives both the admin
    // listing and the public catalog page — see composables/useCatalogOrder.js.
    categoryOrder: [] as string[],
    productOrder: {} as Record<string, string[]>,
    catalogOrderFetched: false,
  }),

  actions: {
    // ── Public read ────────────────────────────────────────────────────────
    // Published products only, served by the SSR-cached /api/products endpoint
    // (queries Firestore via the Admin SDK server-side — see server/api/products.get.ts).
    async fetchPublished() {
      if (this.fetched) return this.list
      this.list = await $fetch('/api/products')
      this.fetched = true
      return this.list
    },

    // Manually-set category/product display order (settings/catalogOrder), served by
    // the SSR-cached /api/catalog-order endpoint so the public catalog page and
    // homepage render in the admin's chosen arrangement from first paint.
    async fetchCatalogOrder({ force = false } = {}) {
      if (this.catalogOrderFetched && !force) {
        return { categoryOrder: this.categoryOrder, productOrder: this.productOrder }
      }
      const payload = await $fetch('/api/catalog-order')
      this.categoryOrder = Array.isArray(payload?.categories) ? payload.categories : []
      this.productOrder = payload?.products && typeof payload.products === 'object' ? payload.products : {}
      this.catalogOrderFetched = true
      return { categoryOrder: this.categoryOrder, productOrder: this.productOrder }
    },

    // Persists the admin's category display order. Merged into settings/catalogOrder
    // so it never clobbers the per-category product order stored alongside it.
    async saveCategoryOrder(order: string[]) {
      const { $db } = useNuxtApp()
      await setDoc(
        doc($db, 'settings', 'catalogOrder'),
        { categories: order, updatedAt: serverTimestamp() },
        { merge: true },
      )
      this.categoryOrder = order
    },

    // Persists the admin's product display order within a single category.
    async saveProductOrder(category: string, order: string[]) {
      const { $db } = useNuxtApp()
      await setDoc(
        doc($db, 'settings', 'catalogOrder'),
        { products: { [category]: order }, updatedAt: serverTimestamp() },
        { merge: true },
      )
      this.productOrder = { ...this.productOrder, [category]: order }
    },

    // ── Admin ───────────────────────────────────────────────────────────────
    // Kept separate from `list` so an admin session browsing drafts can never
    // leak unpublished products into the public-facing computed.
    async fetchAllForAdmin({ force = false } = {}) {
      if (this.adminFetched && !force) return this.adminList
      const { $db } = useNuxtApp()
      const snap = await getDocs(query(collection($db, 'products'), orderBy('name')))
      this.adminList = snap.docs.map((d) => ({ firestoreId: d.id, ...d.data() }))
      this.adminFetched = true
      return this.adminList
    },

    async fetchById(id: string) {
      const { $db } = useNuxtApp()
      const snap = await getDoc(doc($db, 'products', id))
      this.current = snap.exists() ? { firestoreId: snap.id, ...snap.data() } : null
      return this.current
    },

    async fetchBrands() {
      const { $db } = useNuxtApp()
      const snap = await getDocs(collection($db, 'products'))
      const seen = new Set<string>()
      for (const d of snap.docs) {
        const brand = d.data().technicalSpecs?.Brand || d.data().brand
        if (brand) seen.add(brand)
      }
      this.brands = [...seen].sort()
      return this.brands
    },

    async isSlugTaken(slug: string, excludeId: string | null = null) {
      const { $db } = useNuxtApp()
      const snap = await getDocs(query(collection($db, 'products'), where('slug', '==', slug)))
      return snap.docs.some((d) => d.id !== excludeId)
    },

    async createProduct(data: Record<string, any>) {
      const { $db } = useNuxtApp()
      const docRef = await addDoc(collection($db, 'products'), data)
      return docRef.id
    },

    async updateProduct(id: string, data: Record<string, any>) {
      const { $db } = useNuxtApp()
      await updateDoc(doc($db, 'products', id), data)
    },

    async deleteProduct(id: string) {
      const { $db } = useNuxtApp()
      await deleteDoc(doc($db, 'products', id))
      this.adminList = this.adminList.filter((p) => p.firestoreId !== id)
    },

    // Seeds Firestore from the legacy static catalogue (data/products.ts).
    async seedProducts(staticProducts: Record<string, any>[]) {
      const { $db } = useNuxtApp()
      for (const product of staticProducts) {
        const id = product.slug || product.id
        await setDoc(doc($db, 'products', id), { ...product, createdAt: new Date().toISOString() }, { merge: false })
        if (!this.adminList.find((p) => p.firestoreId === id)) {
          this.adminList.push({ firestoreId: id, ...product })
        }
      }
    },
  },
})
