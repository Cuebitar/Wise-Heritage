<template>
  <div class="section-pad">
    <template v-if="categoryName && categoryProducts.length">
      <section class="shell">
        <nav class="flex flex-wrap items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-dental-secondary sm:gap-2 sm:text-sm sm:tracking-[0.16em]">
          <NuxtLink to="/" class="transition hover:text-dental-blue-dark">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/products" class="transition hover:text-dental-blue-dark">Catalog</NuxtLink>
          <span>/</span>
          <span class="text-dental-blue-dark">{{ meta.title }}</span>
        </nav>
      </section>

      <section class="shell mt-4">
        <div class="max-w-2xl">
          <p class="section-kicker mb-3">{{ meta.kicker }}</p>
          <h1 class="headline">{{ meta.title }}</h1>
          <p class="section-copy mt-4">{{ meta.intro }}</p>
        </div>
      </section>

      <!-- Subcategory filter chips — client-side filter only, not separate URLs -->
      <section v-if="subcategories.length > 1" class="shell mt-8">
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            class="rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition"
            :class="activeSubcategory === '' ? 'border-dental-blue bg-dental-blue text-white' : 'border-[rgba(19,54,74,0.14)] text-dental-secondary hover:border-dental-blue'"
            @click="activeSubcategory = ''"
          >
            All {{ meta.title }}
          </button>
          <button
            v-for="sub in subcategories"
            :key="sub"
            type="button"
            class="rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition"
            :class="activeSubcategory === sub ? 'border-dental-blue bg-dental-blue text-white' : 'border-[rgba(19,54,74,0.14)] text-dental-secondary hover:border-dental-blue'"
            @click="activeSubcategory = sub"
          >
            {{ sub }}
          </button>
        </div>
      </section>

      <section class="shell mt-10">
        <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          <NuxtLink
            v-for="product in visibleProducts"
            :key="product.id"
            :to="`/products/${product.slug}`"
            class="surface-panel group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_80px_rgba(10,33,49,0.18)]"
          >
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
            </div>
            <div class="flex flex-1 flex-col p-6">
              <p v-if="product.subcategory" class="text-xs font-bold uppercase tracking-[0.16em] text-dental-blue">{{ product.subcategory }}</p>
              <h2 class="mt-2 font-heading text-[1.65rem] font-semibold leading-tight tracking-[-0.02em]">
                {{ product.name }}
              </h2>
              <p class="mt-3 mb-5 line-clamp-3 text-sm leading-[1.75] text-dental-secondary">
                {{ product.shortDescription }}
              </p>
              <div class="mt-auto flex items-center justify-between border-t border-[rgba(19,54,74,0.08)] pt-4">
                <span class="text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary">View details</span>
                <span class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(19,54,74,0.12)] text-sm transition duration-300 group-hover:translate-x-1 group-hover:border-dental-blue group-hover:text-dental-blue">→</span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </section>

      <section class="shell mt-16">
        <div class="surface-panel-dark p-8 text-center sm:p-12">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-light">Talk to Wise Heritage</p>
          <h2 class="headline mx-auto mt-4 max-w-3xl text-white">Get pricing, availability, and installation guidance for {{ meta.title }}.</h2>
          <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <NuxtLink to="/contact#contact-form" class="btn-primary">Contact Us</NuxtLink>
            <NuxtLink to="/products" class="btn-secondary !border-white/15 !bg-white/10 !text-white">Browse Full Catalog</NuxtLink>
          </div>
        </div>
      </section>
    </template>

    <section v-else-if="loaded" class="shell">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Category not found.</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">This category may have moved, or has no published products right now.</p>
        <NuxtLink to="/products" class="btn-primary mt-8">Browse catalog</NuxtLink>
      </div>
    </section>

    <section v-else class="shell">
      <div class="surface-panel py-12 text-center text-sm text-dental-secondary">
        Loading products from database...
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useHead, useRoute, useSeoMeta } from '#imports'
import { usePublicProducts } from '~/composables/usePublicProducts.js'
import { categoryMeta, categoryNameFromSlug, subcategorySlug } from '~/utils/categoryMeta'

const route = useRoute()
const { products, loaded, loadProducts } = usePublicProducts()

// Fetch during SSR so category content, meta tags, and JSON-LD are in the initial HTML
await loadProducts()

const categoryName = computed(() => categoryNameFromSlug(String(route.params.slug)))
const meta = computed(() => (categoryName.value ? categoryMeta[categoryName.value] : null))

const categoryProducts = computed(() => {
  if (!categoryName.value) return []
  return products.value.filter((product) => product.category === categoryName.value)
})

// Unknown/empty category slug → real 404 status for crawlers
if (import.meta.server && loaded.value && (!categoryName.value || !categoryProducts.value.length)) {
  setResponseStatus(useRequestEvent(), 404)
}

const subcategories = computed(() => {
  const set = new Set()
  categoryProducts.value.forEach((product) => {
    if (product.subcategory) set.add(product.subcategory)
  })
  return [...set]
})

const activeSubcategory = ref('')

const visibleProducts = computed(() => {
  if (!activeSubcategory.value) return categoryProducts.value
  return categoryProducts.value.filter((product) => product.subcategory === activeSubcategory.value)
})

const BASE = 'https://wiseheritage.com.my'
const PAGE = computed(() => `${BASE}/products/category/${meta.value?.slug ?? route.params.slug}`)

useSeoMeta({
  title: () => meta.value?.metaTitle ?? 'Product Category | Wise Heritage',
  description: () => meta.value?.description ?? 'EMS dental equipment category from Wise Heritage Malaysia.',
  ogUrl: () => PAGE.value,
  ogType: 'website',
  ogTitle: () => meta.value ? `${meta.value.metaTitle} | Wise Heritage` : 'Wise Heritage',
  ogDescription: () => meta.value?.description ?? '',
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: () => meta.value?.metaTitle ?? 'Wise Heritage',
  twitterDescription: () => meta.value?.description ?? '',
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  link: [{ rel: 'canonical', href: () => PAGE.value }],
  script: () => {
    if (!categoryName.value || !categoryProducts.value.length) return []
    return [{
      type: 'application/ld+json',
      key: 'category-schema',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CollectionPage',
            '@id': `${PAGE.value}#collectionpage`,
            name: meta.value.metaTitle,
            description: meta.value.description,
            url: PAGE.value,
            isPartOf: { '@id': `${BASE}/#website` },
            about: { '@id': `${BASE}/#organization` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
              { '@type': 'ListItem', position: 2, name: 'Catalog', item: `${BASE}/products` },
              { '@type': 'ListItem', position: 3, name: meta.value.title, item: PAGE.value },
            ],
          },
          {
            '@type': 'ItemList',
            itemListElement: categoryProducts.value.map((product, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${BASE}/products/${product.slug}`,
              name: product.name,
            })),
          },
        ],
      }),
    }]
  },
})
</script>
