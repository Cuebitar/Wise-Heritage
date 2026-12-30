<template>
  <div class="section-pad">
    <!-- Page header -->
    <section class="shell">
      <div class="max-w-2xl">
        <p class="section-kicker mb-3">Product Catalog</p>
        <h1 class="headline">EMS AIRFLOW® Air Polishers, PIEZON® Scalers &amp; GBT Equipment</h1>
        <p class="section-copy mt-4">
          Browse our full range of EMS dental equipment in Malaysia — AIRFLOW® air polishers, PIEZON® ultrasonic scalers, prophylaxis powders, and Guided Biofilm Therapy accessories.
        </p>
      </div>
    </section>

    <!-- Sticky search + jump bar -->
    <div
      v-if="loaded && groupedProducts.length"
      class="sticky z-20 mt-4"
      style="top: var(--nav-offset);"
    >
      <div class="shell py-4">
        <div class="flex items-center gap-3">
          <!-- Search input -->
          <div class="relative flex-1">
            <svg
              class="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-dental-secondary opacity-40"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <label for="product-search" class="sr-only">Search products</label>
            <input
              id="product-search"
              v-model="searchQuery"
              type="text"
              placeholder="Search products…"
              autocomplete="off"
              class="w-full rounded-full border border-[rgba(17,42,58,0.14)] py-3 pl-11 pr-9 text-sm outline-none transition placeholder:text-dental-secondary/50 focus:border-dental-blue focus:shadow-[0_0_0_2px_rgba(46,140,139,0.12)]"
              style="background: rgba(255,250,243,0.9);"
              @keyup.enter="scrollToNextResult"
            />
            <button
              v-if="searchQuery"
              type="button"
              aria-label="Clear search"
              @click="searchQuery = ''"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-dental-secondary/50 transition hover:text-dental-secondary"
            >
              <svg class="h-3.5 w-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <!-- Category position indicator / jump -->
          <div class="relative hidden shrink-0 sm:block sm:w-48">
            <label for="product-category-jump" class="sr-only">Jump to category</label>
            <select
              id="product-category-jump"
              :value="visibleCategory"
              class="w-full cursor-pointer appearance-none rounded-full border border-[rgba(17,42,58,0.14)] py-3 pl-4 pr-8 text-sm text-dental-navy outline-none transition focus:border-dental-blue focus:shadow-[0_0_0_2px_rgba(46,140,139,0.12)]"
              style="background: rgba(255,250,243,0.9);"
              @change="scrollToCategory($event.target.value)"
            >
              <option value="" disabled>All categories</option>
              <option v-for="g in filteredGroupedProducts" :key="g.category" :value="g.category">
                {{ g.category }}
              </option>
            </select>
            <svg
              class="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-dental-secondary opacity-50"
              fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Loading -->
    <section v-if="pending && !loaded" class="shell mt-16">
      <div class="surface-panel py-12 text-center text-sm text-dental-secondary">
        Loading products from database...
      </div>
    </section>

    <!-- Error -->
    <section v-else-if="error" class="shell mt-16">
      <div class="surface-panel p-10 text-center">
        <h2 class="font-heading text-4xl">Products could not be loaded.</h2>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">
          Please refresh the page or try again later.
        </p>
      </div>
    </section>

    <!-- Empty catalog -->
    <section v-else-if="loaded && !groupedProducts.length" class="shell mt-16">
      <div class="surface-panel p-10 text-center">
        <h2 class="font-heading text-4xl">No published products yet.</h2>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">
          Published products will appear here.
        </p>
      </div>
    </section>

    <!-- No search results -->
    <section
      v-if="loaded && searchQuery && !filteredGroupedProducts.length"
      class="shell mt-12"
    >
      <div class="surface-panel p-10 text-center">
        <h2 class="font-heading text-4xl">No products found.</h2>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">
          Try a different search term or
          <button
            type="button"
            class="underline underline-offset-2 transition hover:text-dental-blue"
            @click="searchQuery = ''"
          >
            show all products
          </button>.
        </p>
      </div>
    </section>

    <!-- Category sections -->
    <section
      v-for="group in filteredGroupedProducts"
      :key="group.category"
      :id="categoryId(group.category)"
      class="shell mt-20"
      style="scroll-margin-top: calc(var(--nav-offset) + 4rem);"
    >
      <!-- Category heading -->
      <div class="mb-10 flex flex-col gap-3 border-b border-[rgba(19,54,74,0.1)] pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <h2 class="font-heading text-3xl font-semibold tracking-[-0.02em] uppercase lg:text-4xl">
          {{ group.category }}
        </h2>
        <ul v-if="mdaCertsFor(group.category).length" class="flex flex-col gap-0.5 text-xs leading-5 text-dental-secondary sm:items-end sm:text-right">
          <li v-for="cert in mdaCertsFor(group.category)" :key="cert.regNo">
            <span class=" font-medium uppercase tracking-[0.12em]">MDA Product Cert. Reg. No.</span>
            <span class="whitespace-nowrap font-bold"> {{ cert.regNo }}</span>
          </li>
        </ul>
      </div>

      <!-- Product grid -->
      <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <NuxtLink
          v-for="product in group.products"
          :key="product.id"
          :id="`product-${product.id}`"
          :to="`/products/${product.slug}`"
          class="surface-panel group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_80px_rgba(10,33,49,0.18)]"
        >
          <!-- Product image -->
          <div
            class="relative flex items-center justify-center overflow-hidden rounded-t-[2rem] p-10"
            style="aspect-ratio: 4/3; background: linear-gradient(135deg, rgba(159,224,209,0.12) 0%, rgba(19,54,74,0.04) 100%);"
          >
            <img
              v-if="product.images?.[0]?.url"
              :src="product.images[0].url"
              :alt="product.images[0].alt || product.name"
              width="800"
              height="600"
              loading="lazy"
              class="h-full w-full object-contain transition duration-500 group-hover:scale-[1.05]"
              style="filter: drop-shadow(0 18px 32px rgba(10,33,49,0.14));"
            />
            <div v-else class="flex h-full items-center justify-center">
              <svg
                class="h-20 w-20 opacity-15"
                style="color: var(--muted);"
                fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <div
              class="pointer-events-none absolute inset-0 rounded-t-[2rem] opacity-0 transition duration-500 group-hover:opacity-100"
              style="background: linear-gradient(135deg, rgba(255,255,255,0.07), transparent 55%);"
            />
          </div>

          <!-- Text content -->
          <div class="flex flex-1 flex-col p-6">
            <h3 class="font-heading text-[1.65rem] font-semibold leading-tight tracking-[-0.02em]">
              {{ product.name }}
            </h3>
            <p class="mt-3 mb-5 line-clamp-3 text-sm leading-[1.75] text-dental-secondary">
              {{ product.shortDescription }}
            </p>

            <div class="mt-auto flex items-center justify-between border-t border-[rgba(19,54,74,0.08)] pt-4">
              <span class="text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary">
                View details
              </span>
              <span
                class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(19,54,74,0.12)] text-sm transition duration-300 group-hover:translate-x-1 group-hover:border-dental-blue group-hover:text-dental-blue"
              >
                →
              </span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useHead, useRouter, useRoute, useSeoMeta } from '#imports'
import { usePublicProducts } from '~/composables/usePublicProducts.js'
import { sortCategories, sortProducts } from '~/composables/useCatalogOrder.js'
import { useProductsStore } from '~/stores/products'

const { products, pending, loaded, error, loadProducts } = usePublicProducts()
const productsStore = useProductsStore()

// Fetch during SSR so the full catalog is in the initial HTML for crawlers
await Promise.all([loadProducts(), productsStore.fetchCatalogOrder()])

const route = useRoute()
const router = useRouter()

const searchQuery = ref(route.query.q ?? '')
const visibleCategory = ref('')
const resultIndex = ref(0)

watch(searchQuery, (val) => {
  resultIndex.value = 0
  router.replace({ query: val ? { q: val } : {} })
})

const MDA_CERTS = [
  { pattern: /^piezon/i, regNo: 'GB3226421-76262' },
  { pattern: /^air-?flow.*prophylaxis/i, regNo: 'GB97258314717' },
]

// Certificates shown beside a category title, matched on the category name
const mdaCertsFor = (category) =>
  MDA_CERTS.filter(({ pattern }) => pattern.test(category ?? ''))

const categoryId = (cat) => `cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

const groupedProducts = computed(() => {
  const map = new Map()
  for (const product of products.value) {
    if (!product.isPublished) continue
    if (!map.has(product.category)) map.set(product.category, [])
    map.get(product.category).push(product)
  }
  return sortCategories([...map.keys()], productsStore.categoryOrder)
    .map((category) => ({
      category,
      products: sortProducts(map.get(category), productsStore.productOrder[category] ?? []),
    }))
})

const normalize = (s) => s?.toLowerCase().replace(/[^a-z0-9\s]/g, '') ?? ''

const filteredGroupedProducts = computed(() => {
  const q = normalize(searchQuery.value.trim())
  if (!q) return groupedProducts.value
  return groupedProducts.value
    .map(group => ({
      ...group,
      products: group.products.filter(p =>
        normalize(p.name).includes(q) ||
        normalize(p.shortDescription).includes(q) ||
        normalize(p.brand).includes(q) ||
        normalize(p.subcategory).includes(q)
      ),
    }))
    .filter(group => group.products.length > 0)
})

const allFilteredProducts = computed(() =>
  filteredGroupedProducts.value.flatMap(g => g.products)
)

const scrollToNextResult = async () => {
  const products = allFilteredProducts.value
  if (!products.length) return
  const idx = resultIndex.value % products.length
  await nextTick()
  const el = document.getElementById(`product-${products[idx].id}`)
  el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el?.classList.add('card-ping')
  setTimeout(() => el?.classList.remove('card-ping'), 900)
  resultIndex.value = idx + 1
}

const scrollToCategory = async (target) => {
  if (!target) return
  await nextTick()
  document.getElementById(categoryId(target))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const updateVisibleCategory = () => {
  // nav (~92px) + sticky bar (~52px) + a bit of breathing room
  const threshold = 160
  let found = ''
  for (const g of filteredGroupedProducts.value) {
    const el = document.getElementById(categoryId(g.category))
    if (el && el.getBoundingClientRect().top <= threshold) {
      found = g.category
    }
  }
  visibleCategory.value = found
}

onMounted(() => {
  window.addEventListener('scroll', updateVisibleCategory, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateVisibleCategory)
})

const BASE = 'https://wiseheritage.com.my'
const PAGE = `${BASE}/products`
// Leads with the generic nouns ("air polishers", "ultrasonic scalers") and carries the
// EMS brand names alongside them, so the page can match both a brand search and a
// category search. See data/seoTerms.js.
const DESC = 'Dental air polishers, ultrasonic scalers and prophylaxis powders in Malaysia — the EMS AIRFLOW® and PIEZON® catalog, with consumables and accessories.'

useSeoMeta({
  // Full title (template disabled below) — generic nouns + EMS brands, ≤ 60 chars.
  title: 'Air Polishers & Scalers Malaysia — EMS AIRFLOW® & PIEZON®',
  description: DESC,
  keywords: 'dental air polisher Malaysia, air polishing unit, air polishing machine, dental ultrasonic scaler Malaysia, piezo scaler, dental prophylaxis powder, air polishing powder, EMS dental equipment, EMS AIRFLOW, EMS PIEZON, EMS equipment Malaysia, dentist equipment, dental equipment Malaysia, dental clinic equipment, dental equipment supplier Malaysia, Guided Biofilm Therapy, Wise Heritage',
  ogUrl: PAGE,
  ogType: 'website',
  ogTitle: 'Dental Air Polishers & Ultrasonic Scalers Malaysia — EMS AIRFLOW® & PIEZON® | Wise Heritage',
  ogDescription: DESC,
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: 'Dental Air Polishers & Scalers Malaysia — EMS AIRFLOW® & PIEZON®',
  twitterDescription: DESC,
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  // The title above is complete; appending "| Wise Heritage" would exceed 60 chars.
  titleTemplate: null,
  link: [{ rel: 'canonical', href: PAGE }],
})
</script>

<style scoped>
@keyframes card-ping {
  0%   { box-shadow: 0 0 0 0 rgba(46,140,139,0.45), var(--shadow-soft); }
  50%  { box-shadow: 0 0 0 6px rgba(46,140,139,0.15), var(--shadow-soft); }
  100% { box-shadow: 0 0 0 0 rgba(46,140,139,0), var(--shadow-soft); }
}
@keyframes card-image-pop {
  0%   { transform: scale(1); }
  40%  { transform: scale(1.1); }
  100% { transform: scale(1); }
}
.card-ping {
  animation: card-ping 0.9s ease-out forwards;
}
.card-ping :deep(img) {
  animation: card-image-pop 0.9s ease-out forwards;
}

/* The ring highlight stays: it marks the search result without moving anything. */
@media (prefers-reduced-motion: reduce) {
  .card-ping :deep(img) {
    animation: none;
  }
}
</style>
