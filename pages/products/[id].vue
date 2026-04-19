<template>
  <div class="section-pad">
    <div v-if="product" class="space-y-14">
      <section class="shell">
        <nav class="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary">
          <NuxtLink to="/" class="transition hover:text-dental-blue-dark">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/products" class="transition hover:text-dental-blue-dark">Catalog</NuxtLink>
          <span>/</span>
          <NuxtLink :to="`/products?category=${encodeURIComponent(product.category)}`" class="transition hover:text-dental-blue-dark">{{ product.category }}</NuxtLink>
          <span>/</span>
          <span class="text-dental-blue-dark">{{ product.name }}</span>
        </nav>
      </section>

      <section class="shell">
        <div class="hero-grid items-stretch">
          <div class="surface-panel-dark relative overflow-hidden p-8 sm:p-10">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(159,224,209,0.16),transparent_38%)]"></div>
            <div class="relative flex h-full min-h-[28rem] flex-col justify-between">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9fe0d1]">{{ product.badge || 'Clinical Series' }}</p>
                <h1 class="mt-5 max-w-xl font-heading text-6xl leading-[0.92]">{{ product.name }}</h1>
                <p class="mt-5 max-w-lg text-sm leading-7 text-white/70">{{ heroSummary }}</p>
              </div>
              <div class="mt-10 grid gap-4 sm:grid-cols-2">
                <div class="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                  <p class="text-[10px] font-bold uppercase tracking-[0.24em] text-white/48">Pricing</p>
                  <p class="mt-4 font-heading text-4xl">{{ product.price }}</p>
                </div>
                <div class="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                  <p class="text-[10px] font-bold uppercase tracking-[0.24em] text-white/48">Brand</p>
                  <p class="mt-4 font-heading text-4xl">{{ product.brand }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="surface-panel relative overflow-hidden p-8 sm:p-10">
            <div class="absolute right-8 top-8 flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(19,54,74,0.12)] text-2xl text-dental-blue-dark">
              {{ product.image }}
            </div>
            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-dental-blue">Direct enquiry</p>
            <h2 class="mt-5 font-heading text-5xl">Speak with our sales team when this product moves from interest to shortlist.</h2>
            <div class="mt-8 space-y-4">
              <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-primary !flex !w-full">Enquire on WhatsApp</a>
              <a :href="`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Enquiry for ${product.name}`)}`" class="btn-secondary !flex !w-full">Send by email</a>
              <NuxtLink to="/contact" class="btn-secondary !flex !w-full">Use contact form</NuxtLink>
            </div>
            <div class="mt-8 grid gap-4 sm:grid-cols-2">
              <div class="rounded-[1.4rem] border border-[rgba(19,54,74,0.1)] bg-white/70 p-4">
                <p class="text-[10px] font-bold uppercase tracking-[0.24em] text-dental-secondary">Trust</p>
                <p class="mt-2 text-sm leading-6 text-dental-secondary">Official sourcing guidance and after-sales coordination.</p>
              </div>
              <div class="rounded-[1.4rem] border border-[rgba(19,54,74,0.1)] bg-white/70 p-4">
                <p class="text-[10px] font-bold uppercase tracking-[0.24em] text-dental-secondary">Support</p>
                <p class="mt-2 text-sm leading-6 text-dental-secondary">Installation planning, training, and service contract options.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="shell">
        <div class="grid gap-6 lg:grid-cols-3">
          <div v-for="card in excellenceCards" :key="card.title" class="surface-panel p-6">
            <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ card.label }}</p>
            <h2 class="mt-5 text-3xl">{{ card.title }}</h2>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ card.copy }}</p>
          </div>
        </div>
      </section>

      <section class="shell">
        <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div class="surface-panel p-7">
            <p class="section-kicker">Technical specifications</p>
            <div class="mt-6 space-y-4">
              <div v-for="(value, key) in product.specs" :key="key" class="flex flex-col gap-1 border-b border-[rgba(19,54,74,0.08)] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <span class="text-sm font-medium text-dental-secondary">{{ key }}</span>
                <span class="text-sm font-bold uppercase tracking-[0.12em] text-dental-blue-dark">{{ value }}</span>
              </div>
            </div>
          </div>

          <div class="surface-panel-dark p-7">
            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9fe0d1]">Practitioner benefits</p>
            <div class="mt-6 space-y-5">
              <div v-for="feature in combinedFeatures" :key="feature.title" class="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <h3 class="text-3xl">{{ feature.title }}</h3>
                <p class="mt-3 text-sm leading-7 text-white/68">{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="shell">
        <div class="surface-panel p-7">
          <p class="section-kicker">FAQ</p>
          <div class="mt-6 space-y-4">
            <details v-for="faq in faqItems" :key="faq.question" class="rounded-[1.5rem] border border-[rgba(19,54,74,0.08)] bg-white/60 p-5">
              <summary class="cursor-pointer list-none text-lg font-semibold text-dental-blue-dark">{{ faq.question }}</summary>
              <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ faq.answer }}</p>
            </details>
          </div>
        </div>
      </section>

      <section v-if="relatedProducts.length" class="shell">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="section-kicker">Related products</p>
            <h2 class="mt-3 font-heading text-4xl">Explore adjacent systems</h2>
          </div>
          <NuxtLink :to="`/products?category=${encodeURIComponent(product.category)}`" class="line-link">View category →</NuxtLink>
        </div>
        <div class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <NuxtLink v-for="related in relatedProducts" :key="related.id" :to="`/products/${related.id}`" class="surface-panel p-6">
            <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ related.category }}</p>
            <h3 class="mt-5 text-3xl">{{ related.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ related.description }}</p>
            <p class="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">{{ related.price }}</p>
          </NuxtLink>
        </div>
      </section>
    </div>

    <section v-else class="shell">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Product not found.</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">The product may have moved or the link may be outdated.</p>
        <NuxtLink to="/products" class="btn-primary mt-8">Browse catalog</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
/**
 * pages/products/[id].vue
 * ─────────────────────────────────────────────────────────────────────────────
 * Dynamic product detail page. Route param: /products/:id (integer)
 *
 * Data flow:
 *  1. `route.params.id`  — parsed from the URL as a string, cast to int
 *  2. `product`          — computed ref finding the matching product in products.js
 *  3. All sections below are derived computed properties from `product`
 *
 * Sections rendered (in order):
 *  - Breadcrumb nav        — home / catalog / category / product name
 *  - Hero                  — dark card with product name, price, brand, summary
 *  - Enquiry panel         — WhatsApp, email, and contact form CTAs
 *  - Excellence cards      — 3 card pitch: engineering, workflow, support
 *  - Specs + Features      — side-by-side: spec table + practitioner benefits
 *  - Documents             — brochure and manual download links
 *  - FAQ                   — accordion details/summary items
 *  - Related products      — same-category products (max 3, excl. current)
 *  - 404 state             — shown when product ID is not found
 *
 * Computed helpers:
 *  - heroSummary()         — appends a standard trailer sentence to description
 *  - combinedFeatures()    — wraps raw feature strings with generated descriptions
 *  - excellenceCards()     — 3 static cards populated with product name
 *  - documents()           — generates brochure + manual hrefs from product slug
 *  - faqItems()            — 4 FAQ entries mixing dynamic and static answers
 *  - relatedProducts()     — filters products by category, excludes current
 *
 * SEO:
 *  - useSeoMeta sets title + description dynamically from product data
 *  - useHead sets a canonical URL using the product id and siteConfig.domain
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { computed } from 'vue'
import { useHead, useRoute, useSeoMeta } from '#imports'
import { products } from '~/data/products.js'
import { siteConfig } from '~/data/site.js'

const route = useRoute()
const product = computed(() => products.find((item) => item.id === Number.parseInt(route.params.id, 10)))

const heroSummary = computed(() => {
  if (!product.value) return ''
  return `${product.value.description} Built for clinics that want cleaner workflow, stronger patient confidence, and dependable daily performance.`
})

const combinedFeatures = computed(() => {
  if (!product.value) return []
  return product.value.features.map((feature) => ({
    title: feature,
    description: `${feature} helps the system feel easier to adopt, more consistent to operate, and more credible inside demanding treatment workflows.`,
  }))
})

const excellenceCards = computed(() => {
  if (!product.value) return []
  return [
    { label: 'Engineering', title: 'Built for daily reliability', copy: `The ${product.value.name} is framed around predictable use, straightforward cleaning routines, and long-term clinical value.` },
    { label: 'Workflow', title: 'Designed for room efficiency', copy: 'The layout and operating logic support smoother appointments, cleaner setup, and less friction between operator and assistant.' },
    { label: 'Support', title: 'Backed by local guidance', copy: 'Wise Heritage can support specification questions, installation planning, training, and after-sales service coordination.' },
  ]
})

const faqItems = computed(() => {
  if (!product.value) return []
  return [
    {
      question: `Why consider ${product.value.name}?`,
      answer: `It combines ${product.value.features[0].toLowerCase()} with a support-friendly configuration, making it appealing for clinics that need both performance and operational confidence.`,
    },
    {
      question: 'Can your team help with installation planning?',
      answer: 'Yes. Wise Heritage can support specification review, room planning conversations, installation coordination, and post-install onboarding.',
    },
    {
      question: 'How do I request a quotation?',
      answer: 'Use the WhatsApp button, email the admin team, or send a formal enquiry through the contact page and mention the product name.',
    },
    {
      question: 'Is after-sales support available?',
      answer: 'Service options can include preventive maintenance planning, troubleshooting support, and coordination for replacement parts depending on the system and package.',
    },
  ]
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products.filter((item) => item.category === product.value.category && item.id !== product.value.id).slice(0, 3)
})

useSeoMeta({
  title: () => (product.value ? product.value.name : 'Product'),
  description: () => (product.value ? `${product.value.name} by ${product.value.brand}. Technical specifications, benefits, downloads, FAQs, and enquiry access.` : 'Dental equipment product detail'),
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: product.value ? `${siteConfig.domain}/products/${product.value.id}` : `${siteConfig.domain}/products`,
    },
  ],
})
</script>
