<template>
  <div class="section-pad">
    <section class="shell ">
      <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span class="eyebrow-light">Catalog</span>
          <h1 class="headline mt-6 max-w-3xl">A curated equipment catalog with faster paths to shortlisting and enquiry.</h1>
        </div>
        <div class="surface-panel p-6 sm:p-8">
          <p class="section-copy">Filter by category, scan product ranges, and move straight into WhatsApp or enquiry when you need pricing, availability, or specification advice.</p>
        </div>
      </div>
    </section>

    <section class="shell mt-12">
      <div class="surface-panel p-5 sm:p-6">
        <div class="grid gap-4 lg:grid-cols-[1fr_260px]">
          <div class="relative">
            <input v-model="searchQuery" type="text" class="input-field pl-12" placeholder="Search products, categories, brands..." />
            <svg class="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-dental-secondary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-4.3-4.3" />
            </svg>
          </div>
          <select v-model="selectedCategory" class="input-field">
            <option v-for="category in categories" :key="category" :value="category">{{ category }}</option>
          </select>
        </div>

        <div class="mt-4 flex flex-wrap gap-2">
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            class="rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] transition duration-300"
            :class="selectedCategory === category ? 'bg-dental-blue-dark text-white' : 'bg-white/70 text-dental-secondary border border-[rgba(19,54,74,0.12)] hover:border-[rgba(19,54,74,0.24)]'"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <section class="shell mt-8">
      <div class="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p class="text-sm text-dental-secondary">
          Showing <span class="font-bold text-dental-blue-dark">{{ filteredProducts.length }}</span> products
        </p>
        <button type="button" class="line-link" @click="clearFilters">Reset filters</button>
      </div>

      <div v-if="filteredProducts.length" class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <NuxtLink
          v-for="product in filteredProducts"
          :key="product.id"
          :to="`/products/${product.id}`"
          class="surface-panel group overflow-hidden p-6 transition duration-300 hover:-translate-y-1"
        >
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-dental-blue">{{ product.category }}</p>
              <h2 class="mt-5 text-4xl leading-[0.95]">{{ product.name }}</h2>
            </div>
            <div class="flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(19,54,74,0.1)] text-xl text-dental-blue-dark">{{ product.image }}</div>
          </div>
          <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ product.description }}</p>
          <div class="mt-6 flex items-center justify-between border-t border-[rgba(19,54,74,0.08)] pt-5">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary">{{ product.brand }}</p>
              <p class="mt-1 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">{{ product.price }}</p>
            </div>
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(19,54,74,0.12)] transition duration-300 group-hover:translate-x-1">→</span>
          </div>
        </NuxtLink>
      </div>

      <div v-else class="surface-panel p-10 text-center">
        <p class="font-heading text-5xl">No products match this search.</p>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">Try another category or reset the filters to browse the full catalog.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter, useSeoMeta } from '#imports'
import { categories, products } from '~/data/products.js'

const route = useRoute()
const router = useRouter()
const searchQuery = ref('')
const selectedCategory = ref('All')

onMounted(() => {
  if (typeof route.query.category === 'string' && categories.includes(route.query.category)) {
    selectedCategory.value = route.query.category
  }
})

watch(selectedCategory, (value) => {
  if (value === 'All') {
    const { category, ...rest } = route.query
    router.replace({ query: rest })
    return
  }

  router.replace({ query: { ...route.query, category: value } })
})

const filteredProducts = computed(() => {
  let list = products
  if (selectedCategory.value !== 'All') {
    list = list.filter((product) => product.category === selectedCategory.value)
  }
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase()
    list = list.filter((product) => [product.name, product.brand, product.category, product.description].some((value) => value.toLowerCase().includes(query)))
  }
  return list
})

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'All'
}

useSeoMeta({
  title: 'Catalog',
  description: 'Browse Wise Heritage dental equipment by category, compare systems, and move quickly into enquiry.',
})
</script>
