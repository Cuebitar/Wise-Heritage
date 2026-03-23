<template>
  <div>
    <!-- Hero -->
    <section class="bg-hero-gradient py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">Product Catalog</span>
        <h1 class="font-heading text-5xl font-bold text-white mb-4">Our Products</h1>
        <p class="text-primary-100 text-xl max-w-xl mx-auto">Browse our complete range of professional dental equipment and supplies.</p>
      </div>
    </section>

    <!-- Filters & Products -->
    <section class="py-12 bg-dental-gray-light min-h-screen">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <!-- Search + Filter Bar -->
        <div class="flex flex-col md:flex-row gap-4 mb-8">
          <div class="relative flex-1">
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dental-secondary" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35"/>
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search products, brands, categories..."
              class="input-field pl-12"
            />
          </div>
          <select v-model="selectedCategory" class="input-field md:w-64">
            <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>

        <!-- Category Chips -->
        <div class="flex flex-wrap gap-2 mb-8">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="selectedCategory = cat"
            :class="['px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
              selectedCategory === cat
                ? 'bg-dental-blue text-white shadow-btn'
                : 'bg-white text-dental-secondary hover:text-dental-blue border border-primary-200 hover:border-dental-blue'
            ]"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Results count -->
        <p class="text-dental-secondary text-sm mb-6">
          Showing <span class="font-semibold text-dental-blue">{{ filteredProducts.length }}</span> products
          <span v-if="selectedCategory !== 'All'"> in <strong>{{ selectedCategory }}</strong></span>
          <span v-if="searchQuery"> matching "<strong>{{ searchQuery }}</strong>"</span>
        </p>

        <!-- Product Grid -->
        <div v-if="filteredProducts.length" class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <NuxtLink
            v-for="product in filteredProducts"
            :key="product.id"
            :to="`/products/${product.id}`"
            class="card overflow-hidden group hover:-translate-y-1 transition-all duration-300"
          >
            <div class="bg-gradient-to-br from-primary-50 to-primary-100 h-44 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
              {{ product.image }}
            </div>
            <div class="p-5">
              <div class="flex items-center justify-between mb-2">
                <span v-if="product.badge" :class="['badge', product.badgeColor === 'blue' ? 'badge-blue' : 'badge-sky']">{{ product.badge }}</span>
                <span v-else></span>
                <span class="text-xs text-dental-secondary font-medium">{{ product.brand }}</span>
              </div>
              <h3 class="font-semibold text-dental-text text-sm leading-tight mb-1 group-hover:text-dental-blue transition-colors">{{ product.name }}</h3>
              <p class="text-xs text-dental-secondary mb-3">{{ product.category }}</p>
              <div class="flex items-center justify-between">
                <span class="text-dental-blue font-bold text-sm">{{ product.price }}</span>
                <span class="text-dental-blue opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs font-medium">View Details →</span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- Empty state -->
        <div v-else class="text-center py-20">
          <div class="text-6xl mb-4">🔍</div>
          <h3 class="font-heading text-2xl font-bold text-dental-blue-dark mb-2">No products found</h3>
          <p class="text-dental-secondary mb-6">Try adjusting your search or filter criteria.</p>
          <button @click="clearFilters" class="btn-primary">Clear Filters</button>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-14 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="section-title mb-4">Can't Find What You Need?</h2>
        <p class="section-sub mb-8">We carry many more products from our supplier network. Contact us and our team will help you source the right equipment.</p>
        <NuxtLink to="/contact" class="btn-primary">Contact Our Team</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { products, categories } from '~/data/products.js'

const searchQuery = ref('')
const selectedCategory = ref('All')

const filteredProducts = computed(() => {
  let list = products
  if (selectedCategory.value !== 'All') {
    list = list.filter(p => p.category === selectedCategory.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    )
  }
  return list
})

const clearFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'All'
}
</script>
