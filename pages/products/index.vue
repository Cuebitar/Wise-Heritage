<template>
  <div class="section-pad">
    <!-- Page header -->
    <section class="shell">
      <div class="max-w-2xl">
        <p class="section-kicker mb-3">Product Catalog</p>
        <h1 class="headline">Our Products</h1>
        <p class="section-copy mt-4">
          Browse our full range of professional dental equipment, grouped by category.
        </p>
      </div>
    </section>

    <!-- Category sections -->
    <section
      v-for="group in groupedProducts"
      :key="group.category"
      class="shell mt-20"
    >
      <!-- Category heading -->
      <div class="mb-10 border-b border-[rgba(19,54,74,0.1)] pb-5">
        <h2 class="font-heading text-5xl font-semibold tracking-[-0.03em] uppercase lg:text-6xl">
          {{ group.category }}
        </h2>
      </div>

      <!-- Product grid -->
      <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        <NuxtLink
          v-for="product in group.products"
          :key="product.id"
          :to="`/products/${product.slug}`"
          class="surface-panel group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_35px_80px_rgba(10,33,49,0.18)]"
        >
          <!-- Product image -->
          <div
            class="relative flex items-center justify-center overflow-hidden rounded-t-[2rem] p-10"
            style="
              aspect-ratio: 4/3;
              background: linear-gradient(135deg, rgba(159,224,209,0.12) 0%, rgba(19,54,74,0.04) 100%);
            "
          >
            <img
              v-if="product.images?.[0]?.url"
              :src="product.images[0].url"
              :alt="product.images[0].alt || product.name"
              class="h-full w-full object-contain transition duration-500 group-hover:scale-[1.05]"
              style="filter: drop-shadow(0 18px 32px rgba(10,33,49,0.14));"
            />
            <div v-else class="flex h-full items-center justify-center">
              <svg
                class="h-20 w-20 opacity-15"
                style="color: var(--muted);"
                fill="none"
                stroke="currentColor"
                stroke-width="1"
                viewBox="0 0 24 24"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <!-- Shine on hover -->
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
            <p class="mt-3 line-clamp-3 text-sm leading-[1.75] text-dental-secondary">
              {{ product.shortDescription }}
            </p>

            <div class="mt-auto flex items-center justify-between border-t border-[rgba(19,54,74,0.08)] pt-4 mt-5">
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
import { computed } from 'vue'
import { useSeoMeta } from '#imports'
import { products } from '~/data/products'

const categoryOrder = ['Prophylaxis Systems', 'Handpieces', 'Scalers & Polishers', 'Accessories']

const groupedProducts = computed(() => {
  const map = new Map()
  for (const product of products) {
    if (!product.isPublished) continue
    if (!map.has(product.category)) map.set(product.category, [])
    map.get(product.category).push(product)
  }
  // Sort categories by defined order, then alphabetically for any extras
  return Array.from(map.entries())
    .sort(([a], [b]) => {
      const ai = categoryOrder.indexOf(a)
      const bi = categoryOrder.indexOf(b)
      if (ai === -1 && bi === -1) return a.localeCompare(b)
      if (ai === -1) return 1
      if (bi === -1) return -1
      return ai - bi
    })
    .map(([category, prods]) => ({ category, products: prods }))
})

useSeoMeta({
  title: 'Products',
  description: 'Browse Wise Heritage dental equipment by category — prophylaxis systems, handpieces, scalers, and accessories.',
})
</script>
