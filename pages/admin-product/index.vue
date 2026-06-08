<template>
  <div class="section-pad pb-28">
    <AdminAccountHeader
      eyebrow="Admin dashboard"
      title="Product catalog and customer enquiries."
      description="Manage products, answer inbound leads, and keep the public-facing company details aligned with your latest operations."
    />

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
          <span
            v-if="enquiries.length"
            class="inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-dental-blue px-1 text-xs text-white"
          >
            {{ enquiries.length }}
          </span>
        </button>
      </div>
    </section>

    <!-- Products tab -->
    <template v-if="tab === 'products'">
      <section class="shell mt-10">

        <!-- Top bar: search + add button -->
        <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div class="relative w-full sm:max-w-xs">
            <input
              v-model="searchQuery"
              class="input-field pl-10"
              placeholder="Search products..."
            />
            <svg
              class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dental-secondary"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <NuxtLink to="/admin/products/add" class="btn-primary shrink-0 self-start sm:self-auto">
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add product
          </NuxtLink>
        </div>

        <!-- Seed banner — only when empty -->
        <div
          v-if="productsLoaded && !productList.length"
          class="surface-panel mb-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p class="font-semibold text-dental-blue-dark">No products yet</p>
            <p class="mt-1 text-sm leading-6 text-dental-secondary">
              Seed the catalog with the built-in starter set to get up and running quickly.
            </p>
          </div>
          <button
            type="button"
            class="btn-secondary shrink-0 self-start sm:self-auto"
            :disabled="seeding"
            @click="seedProducts"
          >
            {{ seeding ? 'Seeding...' : 'Seed initial catalog' }}
          </button>
        </div>

        <!-- Loading -->
        <div v-if="loadingProducts" class="surface-panel py-12 text-center text-sm text-dental-secondary">
          Loading catalog...
        </div>

        <!-- Table -->
        <div
          v-else-if="filteredProducts.length"
          class="surface-panel overflow-hidden"
        >
          <div class="overflow-x-auto">
            <table class="min-w-full text-left text-sm">
              <thead class="bg-[rgba(19,54,74,0.05)] text-dental-secondary">
                <tr>
                  <th class="px-5 py-3.5 font-bold uppercase tracking-[0.16em]">Product</th>
                  <th class="hidden px-5 py-3.5 font-bold uppercase tracking-[0.16em] sm:table-cell">Category</th>
                  <th class="hidden px-5 py-3.5 font-bold uppercase tracking-[0.16em] md:table-cell">Subcategory</th>
                  <th class="hidden px-5 py-3.5 font-bold uppercase tracking-[0.16em] lg:table-cell">Status</th>
                  <th class="px-5 py-3.5 font-bold uppercase tracking-[0.16em]">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="product in filteredProducts"
                  :key="product.firestoreId"
                  class="border-t border-[rgba(19,54,74,0.07)] bg-white/40 transition duration-150 hover:bg-white/70"
                >
                  <td class="px-5 py-4">
                    <p class="font-semibold text-dental-blue-dark">{{ product.name }}</p>
                    <p class="text-xs text-dental-secondary">{{ product.technicalSpecs?.Brand ?? product.brand }}</p>
                  </td>
                  <td class="hidden px-5 py-4 text-dental-secondary sm:table-cell">{{ product.category }}</td>
                  <td class="hidden px-5 py-4 text-dental-secondary md:table-cell">{{ product.subcategory || '—' }}</td>
                  <td class="hidden px-5 py-4 lg:table-cell">
                    <span
                      class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]"
                      :class="product.isPublished
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-amber-50 text-amber-700 border border-amber-200'"
                    >
                      <span class="h-1.5 w-1.5 rounded-full" :class="product.isPublished ? 'bg-emerald-500' : 'bg-amber-500'" />
                      {{ product.isPublished ? 'Published' : 'Draft' }}
                    </span>
                  </td>
                  <td class="px-5 py-4">
                    <div class="flex gap-2">
                      <NuxtLink
                        :to="`/admin-product/${product.firestoreId}`"
                        class="btn-secondary !px-4 !py-2 !text-xs"
                      >
                        Edit
                      </NuxtLink>
                      <NuxtLink
                        :to="`/admin/products/${product.firestoreId}/preview`"
                        class="rounded-full border border-[rgba(19,54,74,0.12)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary transition duration-300 hover:border-dental-blue hover:text-dental-blue"
                      >
                        Preview
                      </NuxtLink>
                      <button
                        type="button"
                        class="rounded-full border border-[rgba(19,54,74,0.12)] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary transition duration-300 hover:border-red-300 hover:text-red-600"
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
        </div>

        <!-- Empty search state -->
        <div v-else-if="searchQuery" class="surface-panel py-12 text-center text-sm text-dental-secondary">
          No products match "<span class="font-semibold">{{ searchQuery }}</span>".
        </div>

      </section>
    </template>

    <!-- Enquiries tab -->
    <template v-if="tab === 'enquiries'">
      <section class="shell mt-10">
        <div v-if="loadingEnquiries" class="surface-panel py-12 text-center text-sm text-dental-secondary">
          Loading enquiries...
        </div>

        <div v-else-if="enquiries.length" class="space-y-5">
          <div v-for="enquiry in enquiries" :key="enquiry.id" class="surface-panel p-6">
            <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ enquiry.subject }}</p>
                <h3 class="mt-2 font-heading text-2xl">{{ enquiry.name }}</h3>
                <p class="mt-1 text-sm text-dental-secondary">
                  <a :href="`mailto:${enquiry.email}`" class="hover:text-dental-blue-dark">{{ enquiry.email }}</a>
                  <span v-if="enquiry.phone"> · {{ enquiry.phone }}</span>
                  <span v-if="enquiry.clinic"> · {{ enquiry.clinic }}</span>
                </p>
              </div>
              <p class="shrink-0 text-sm text-dental-secondary">{{ formatDate(enquiry.submittedAt) }}</p>
            </div>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ enquiry.message }}</p>
            <div class="mt-5">
              <a
                :href="`mailto:${enquiry.email}?subject=Re: ${encodeURIComponent(enquiry.subject)}`"
                class="btn-secondary !px-4 !py-2"
              >
                Reply by email
              </a>
            </div>
          </div>
        </div>

        <div v-else class="surface-panel py-12 text-center text-sm text-dental-secondary">
          No enquiries received yet.
        </div>
      </section>
    </template>

    <!-- Floating add button (products tab only) -->
    <Transition name="fab">
      <NuxtLink
        v-if="tab === 'products'"
        to="/admin/products/add"
        class="fixed bottom-8 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full shadow-[0_18px_40px_rgba(46,140,139,0.38)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(46,140,139,0.46)] sm:h-auto sm:w-auto sm:gap-2.5 sm:rounded-full sm:px-5 sm:py-3.5"
        style="background: linear-gradient(135deg, var(--teal) 0%, #206d7b 100%); color: #fff9f1;"
        aria-label="Add product"
      >
        <svg class="h-5 w-5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        <span class="hidden text-sm font-bold uppercase tracking-[0.18em] sm:block">Add product</span>
      </NuxtLink>
    </Transition>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query } from 'firebase/firestore'
import { useSeoMeta } from '#imports'
import { products as staticProducts } from '~/data/products'

definePageMeta({ middleware: ['auth', 'password-update'] })

const { $db } = useNuxtApp()

const tab = ref('products')
const productList = ref([])
const enquiries = ref([])
const searchQuery = ref('')
const loadingProducts = ref(true)
const loadingEnquiries = ref(false)
const productsLoaded = ref(false)
const seeding = ref(false)

const filteredProducts = computed(() => {
  if (!searchQuery.value.trim()) return productList.value
  const q = searchQuery.value.toLowerCase()
  return productList.value.filter((p) =>
    [p.name, p.technicalSpecs?.Brand ?? p.brand, p.category].some((v) => v?.toLowerCase().includes(q)),
  )
})

const loadProducts = async () => {
  loadingProducts.value = true
  const snapshot = await getDocs(query(collection($db, 'products'), orderBy('name')))
  productList.value = snapshot.docs.map((d) => ({ firestoreId: d.id, ...d.data() }))
  productsLoaded.value = true
  loadingProducts.value = false
}

const deleteProduct = async (firestoreId, name) => {
  if (!confirm(`Delete "${name}"? This cannot be undone.`)) return
  await deleteDoc(doc($db, 'products', firestoreId))
  productList.value = productList.value.filter((p) => p.firestoreId !== firestoreId)
}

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

const loadEnquiries = async () => {
  if (enquiries.value.length) return
  loadingEnquiries.value = true
  const snapshot = await getDocs(query(collection($db, 'enquiries'), orderBy('submittedAt', 'desc')))
  enquiries.value = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
  loadingEnquiries.value = false
}

const switchToEnquiries = () => {
  tab.value = 'enquiries'
  loadEnquiries()
}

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

<style scoped>
.fab-enter-active,
.fab-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fab-enter-from,
.fab-leave-to {
  opacity: 0;
  transform: translateY(8px) scale(0.95);
}
</style>
