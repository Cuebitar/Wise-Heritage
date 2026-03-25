<template>
  <div class="bg-dental-gray-light min-h-screen">

    <div class="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav class="flex text-sm text-dental-secondary mb-8" aria-label="Breadcrumb">
        <ol class="inline-flex items-center space-x-1 md:space-x-3 whitespace-nowrap overflow-x-auto scroolbar-hide">
          <li class="inline-flex items-center">
            <NuxtLink to="/" class="inline-flex items-center hover:text-dental-blue transition-colors">
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
              Home
            </NuxtLink>
          </li>
          <li>
            <div class="flex items-center">
              <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
              <NuxtLink to="/products" class="ml-1 md:ml-2 hover:text-dental-blue transition-colors">Products</NuxtLink>
            </div>
          </li>
          <li v-if="product">
            <div class="flex items-center">
              <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
              <NuxtLink :to="`/products?category=${encodeURIComponent(product.category)}`" class="ml-1 md:ml-2 hover:text-dental-blue transition-colors">{{ product.category }}</NuxtLink>
            </div>
          </li>
          <li v-if="product" aria-current="page">
            <div class="flex items-center">
              <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path></svg>
              <span class="ml-1 md:ml-2 text-gray-500 font-medium truncate max-w-[200px]">{{ product.name }}</span>
            </div>
          </li>
        </ol>
      </nav>

      <div v-if="product" class="bg-white rounded-2xl shadow-sm overflow-hidden border border-primary-100">
        <div class="grid md:grid-cols-2">
          <!-- Image -->
          <div class="bg-gradient-to-br from-primary-50 to-primary-100 h-96 md:h-full flex items-center justify-center text-9xl p-12">
            {{ product.image }}
          </div>
          
          <!-- Details -->
          <div class="p-8 md:p-12">
            <div class="flex items-center gap-3 mb-4">
              <span v-if="product.badge" :class="['badge', product.badgeColor === 'blue' ? 'badge-blue' : 'badge-sky']">{{ product.badge }}</span>
              <span class="text-sm font-medium text-dental-secondary uppercase tracking-wider">{{ product.brand }}</span>
            </div>
            
            <h1 class="font-heading text-4xl font-bold text-dental-blue-dark mb-2">{{ product.name }}</h1>
            <p class="text-dental-blue font-semibold text-2xl mb-6">{{ product.price }}</p>
            
            <p class="text-gray-600 leading-relaxed mb-8">{{ product.description }}</p>
            
            <!-- Features & Specs -->
            <div class="grid sm:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 class="font-semibold text-dental-text mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-dental-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" /></svg>
                  Key Features
                </h3>
                <ul class="space-y-2">
                  <li v-for="feature in product.features" :key="feature" class="text-sm text-gray-600 flex items-start gap-2">
                    <span class="text-dental-blue mt-0.5">•</span> {{ feature }}
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 class="font-semibold text-dental-text mb-4 flex items-center gap-2">
                  <svg class="w-5 h-5 text-dental-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Specifications
                </h3>
                <dl class="space-y-2">
                  <div v-for="(value, key) in product.specs" :key="key" class="text-sm flex">
                    <dt class="font-medium text-gray-700 w-1/2">{{ key }}:</dt>
                    <dd class="text-gray-600 w-1/2">{{ value }}</dd>
                  </div>
                </dl>
              </div>
            </div>
            
            <div class="pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/contact" class="btn-primary text-center flex-1">Inquire Now</NuxtLink>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-20">
        <h2 class="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
        <NuxtLink to="/products" class="btn-primary">Return to Catalog</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'nuxt/app'
import { products } from '~/data/products.js'

const route = useRoute()
const product = computed(() => {
  return products.find(p => p.id === parseInt(route.params.id))
})
</script>
