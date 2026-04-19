<template>
  <div class="section-pad">

    <!-- Page header with signed-in email + logout -->
    <section class="shell">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span class="eyebrow-light">Admin dashboard</span>
          <h1 class="headline mt-4 max-w-3xl">Product catalog and customer enquiries.</h1>
        </div>
        <div class="flex items-center gap-4">
          <span class="text-sm text-dental-secondary">{{ user?.email }}</span>
          <button type="button" class="btn-secondary !px-4 !py-2" @click="handleLogout">Sign out</button>
        </div>
      </div>
    </section>

    <!-- Tab navigation -->
    <section class="shell mt-8">
      <div class="flex gap-3">
        <button
          type="button"
          class="rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-[0.16em] transition duration-300"
          :class="tab === 'products' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] bg-white/70 text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
          @click="tab = 'products'"
        >
          Products
        </button>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-[0.16em] transition duration-300"
          :class="tab === 'enquiries' ? 'bg-dental-blue-dark text-white' : 'border border-[rgba(19,54,74,0.14)] bg-white/70 text-dental-secondary hover:border-[rgba(19,54,74,0.28)]'"
          @click="switchToEnquiries"
        >
          Enquiries
          <span v-if="enquiries.length" class="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-dental-blue px-1 text-[10px] text-white">
            {{ enquiries.length }}
          </span>
        </button>
      </div>
    </section>

    <!-- ═══════════════════════════════════════
         PRODUCTS TAB
         ═══════════════════════════════════════ -->
    <template v-if="tab === 'products'">
      <section class="shell mt-10 grid gap-8 xl:grid-cols-[360px_1fr]">

        <!-- Create product form -->
        <div class="surface-panel p-6">
          <h2 class="font-heading text-4xl">Add product</h2>
          <form class="mt-6 space-y-4" @submit.prevent="createProduct">
            <input v-model="draft.name" class="input-field" placeholder="Product name" required />
            <input v-model="draft.brand" class="input-field" placeholder="Brand" required />
            <select v-model="draft.category" class="input-field" required>
              <option value="" disabled>Select category</option>
              <option v-for="cat in editableCategories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
            <input v-model="draft.price" class="input-field" placeholder="Price (e.g. From RM 18,000)" required />
            <textarea v-model="draft.description" rows="4" class="input-field resize-none" placeholder="Short description" required></textarea>
            <button class="btn-primary w-full" type="submit" :disabled="saving">
              {{ saving ? 'Adding...' : 'Add product' }}
            </button>
          </form>

          <!-- Seed button — only shown when catalog is empty -->
          <div v-if="productsLoaded && !productList.length" class="mt-6 border-t border-[rgba(19,54,74,0.08)] pt-6">
            <p class="text-sm leading-7 text-dental-secondary">
              No products yet. Seed the catalog with the built-in starter set to get up and running quickly.
            </p>
            <button type="button" class="btn-secondary mt-4 w-full" :disabled="seeding" @click="seedProducts">
              {{ seeding ? 'Seeding...' : 'Seed initial catalog' }}
            </button>
          </div>
        </div>

        <!-- Product list -->
        <div class="surface-panel p-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 class="font-heading text-4xl">Catalog records</h2>
            <input v-model="searchQuery" class="input-field sm:max-w-xs" placeholder="Search products..." />
          </div>

          <!-- Loading -->
          <div v-if="loadingProducts" class="mt-8 py-10 text-center text-sm text-dental-secondary">
            Loading catalog...
          </div>

          <!-- Table -->
          <div v-else-if="filteredProducts.length" class="mt-6 overflow-auto rounded-[1.5rem] border border-[rgba(19,54,74,0.08)]">
            <table class="min-w-full text-left text-sm">
              <thead class="bg-[rgba(19,54,74,0.05)] text-dental-secondary">
                <tr>
                  <th class="px-4 py-3 font-bold uppercase tracking-[0.18em]">Product</th>
                  <th class="hidden px-4 py-3 font-bold uppercase tracking-[0.18em] sm:table-cell">Category</th>
                  <th class="hidden px-4 py-3 font-bold uppercase tracking-[0.18em] md:table-cell">Price</th>
                  <th class="px-4 py-3 font-bold uppercase tracking-[0.18em]">Actions</th>
                </tr>
              </thead>
              <tbody class="bg-white/50">
                <tr
                  v-for="product in filteredProducts"
                  :key="product.firestoreId"
                  class="border-t border-[rgba(19,54,74,0.08)]"
                >
                  <td class="px-4 py-4">
                    <p class="font-semibold text-dental-blue-dark">{{ product.name }}</p>
                    <p class="text-xs text-dental-secondary">{{ product.brand }}</p>
                  </td>
                  <td class="hidden px-4 py-4 text-dental-secondary sm:table-cell">{{ product.category }}</td>
                  <td class="hidden px-4 py-4 text-dental-secondary md:table-cell">{{ product.price }}</td>
                  <td class="px-4 py-4">
                    <div class="flex gap-3">
                      <NuxtLink :to="`/admin-product/${product.firestoreId}`" class="btn-secondary !px-4 !py-2">Edit</NuxtLink>
                      <button
                        type="button"
                        class="rounded-full border border-[rgba(19,54,74,0.12)] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary transition duration-300 hover:border-red-300 hover:text-red-600"
                        @click="deleteProduct(product.firestoreId, product.name)"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Empty state -->
          <div v-else class="mt-6 py-10 text-center text-sm text-dental-secondary">
            {{ searchQuery ? 'No products match your search.' : 'No products yet. Add one above or seed the initial catalog.' }}
          </div>
        </div>
      </section>
    </template>

    <!-- ═══════════════════════════════════════
         ENQUIRIES TAB
         ═══════════════════════════════════════ -->
    <template v-if="tab === 'enquiries'">
      <section class="shell mt-10">
        <!-- Loading -->
        <div v-if="loadingEnquiries" class="surface-panel py-10 text-center text-sm text-dental-secondary">
          Loading enquiries...
        </div>

        <!-- List -->
        <div v-else-if="enquiries.length" class="space-y-5">
          <div v-for="enquiry in enquiries" :key="enquiry.id" class="surface-panel p-6">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ enquiry.subject }}</p>
                <h3 class="mt-2 text-2xl">{{ enquiry.name }}</h3>
                <p class="mt-1 text-sm text-dental-secondary">
                  <a :href="`mailto:${enquiry.email}`" class="hover:text-dental-blue-dark">{{ enquiry.email }}</a>
                  <span v-if="enquiry.phone"> · {{ enquiry.phone }}</span>
                  <span v-if="enquiry.clinic"> · {{ enquiry.clinic }}</span>
                </p>
              </div>
              <p class="shrink-0 text-xs text-dental-secondary">{{ formatDate(enquiry.submittedAt) }}</p>
            </div>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ enquiry.message }}</p>
            <div class="mt-4 flex gap-3">
              <a :href="`mailto:${enquiry.email}?subject=Re: ${encodeURIComponent(enquiry.subject)}`" class="btn-secondary !px-4 !py-2">Reply by email</a>
            </div>
          </div>
        </div>

        <!-- Empty -->
        <div v-else class="surface-panel py-10 text-center text-sm text-dental-secondary">
          No enquiries received yet.
        </div>
      </section>
    </template>

  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore'
import { useSeoMeta } from '#imports'
import { useAuth } from '~/composables/useAuth.js'
import { categories, products as staticProducts } from '~/data/products.js'

definePageMeta({ middleware: 'auth' })

const { user, logout } = useAuth()
const { $db } = useNuxtApp()

// ─── State ───────────────────────────────────────────────────────────────────
const tab = ref('products')
const productList = ref([])
const enquiries = ref([])
const searchQuery = ref('')
const loadingProducts = ref(true)
const loadingEnquiries = ref(false)
const productsLoaded = ref(false)
const saving = ref(false)
const seeding = ref(false)

const draft = reactive({ name: '', brand: '', category: '', price: '', description: '' })

// Exclude 'All' from the create form
const editableCategories = categories.filter((c) => c !== 'All')

// ─── Computed ─────────────────────────────────────────────────────────────────
const filteredProducts = computed(() => {
  if (!searchQuery.value.trim()) return productList.value
  const q = searchQuery.value.toLowerCase()
  return productList.value.filter((p) =>
    [p.name, p.brand, p.category].some((v) => v?.toLowerCase().includes(q)),
  )
})

// ─── Firestore: Products ──────────────────────────────────────────────────────
const loadProducts = async () => {
  loadingProducts.value = true
  const snapshot = await getDocs(query(collection($db, 'products'), orderBy('name')))
  productList.value = snapshot.docs.map((d) => ({ firestoreId: d.id, ...d.data() }))
  productsLoaded.value = true
  loadingProducts.value = false
}

const createProduct = async () => {
  saving.value = true
  const payload = {
    name: draft.name,
    brand: draft.brand,
    category: draft.category,
    price: draft.price,
    description: draft.description,
    features: [],
    specs: {},
    image: '✦',
    badge: 'New',
    badgeColor: 'sky',
    createdAt: new Date().toISOString(),
  }
  const docRef = await addDoc(collection($db, 'products'), payload)
  productList.value.unshift({ firestoreId: docRef.id, ...payload })
  Object.assign(draft, { name: '', brand: '', category: '', price: '', description: '' })
  saving.value = false
}

const deleteProduct = async (firestoreId, name) => {
  if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
  await deleteDoc(doc($db, 'products', firestoreId))
  productList.value = productList.value.filter((p) => p.firestoreId !== firestoreId)
}

/** Seed the Firestore products collection from the static data file. */
const seedProducts = async () => {
  seeding.value = true
  for (const product of staticProducts) {
    const docRef = await addDoc(collection($db, 'products'), {
      ...product,
      createdAt: new Date().toISOString(),
    })
    productList.value.push({ firestoreId: docRef.id, ...product })
  }
  seeding.value = false
}

// ─── Firestore: Enquiries ─────────────────────────────────────────────────────
const loadEnquiries = async () => {
  if (enquiries.value.length) return // already loaded
  loadingEnquiries.value = true
  const snapshot = await getDocs(query(collection($db, 'enquiries'), orderBy('submittedAt', 'desc')))
  enquiries.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
  loadingEnquiries.value = false
}

const switchToEnquiries = () => {
  tab.value = 'enquiries'
  loadEnquiries()
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
const handleLogout = () => logout()

const formatDate = (iso) => {
  if (!iso) return ''
  return new Date(iso).toLocaleString('en-MY', { dateStyle: 'medium', timeStyle: 'short' })
}

onMounted(loadProducts)

useSeoMeta({
  title: 'Admin Dashboard',
  description: 'Admin product and enquiry dashboard.',
  robots: 'noindex, nofollow',
})
</script>
