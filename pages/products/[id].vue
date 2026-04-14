<template>
  <div class="min-h-screen bg-[#f8fbfd] font-sans selection:bg-[#00538a] selection:text-white pb-20">
    <div v-if="product">
      <!-- Minimal Breadcrumb -->
      <div class="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <nav class="flex items-center space-x-2 text-[13px] font-medium text-[#64748b]">
          <NuxtLink to="/" class="transition hover:text-dental-blue-dark">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/products" class="transition hover:text-dental-blue-dark">Products</NuxtLink>
          <span>/</span>
          <NuxtLink :to="`/products?category=${encodeURIComponent(product.category)}`" class="transition hover:text-dental-blue-dark">{{ product.category }}</NuxtLink>
          <span>/</span>
          <span class="text-dental-blue-dark truncate max-w-[200px]">{{ product.name }}</span>
        </nav>
      </div>

      <!-- New Figma-Matched Hero Section -->
      <section class="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-[55%_1fr] lg:gap-16 lg:items-center">
          
          <!-- Hero Image Card -->
          <div class="relative flex h-[500px] w-full items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1ea2b1] to-[#0d616c] shadow-[0_20px_50px_rgba(13,97,108,0.2)] sm:h-[600px]">
            <div class="text-[12rem] filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.25)] sm:text-[18rem] transition-transform duration-700 hover:scale-105">
              {{ product.image }}
            </div>
          </div>
          
          <!-- Hero Content -->
          <div class="flex flex-col justify-center py-6">
            <div class="mb-4">
               <span class="inline-flex items-center rounded-full bg-[#357c8c] px-3 py-1 font-bold uppercase tracking-wider text-white text-[10px] sm:text-xs">
                 {{ product.badge || 'Premium Clinical Series' }}
               </span>
            </div>
            
            <h1 class="text-4xl font-extrabold tracking-tight text-[#1e293b] sm:text-5xl lg:text-[4.2rem] leading-[1.05] mb-6">
              {{ product.name }}
            </h1>
            
            <div class="mb-2">
              <span class="text-[2.5rem] font-bold text-[#08778e] tracking-tight">{{ product.price }}</span>
            </div>
            <p class="text-[14px] text-[#64748b] mb-10 font-medium">Professional Grade Pricing • Includes 2-Year Warranty</p>
            
            <!-- Trust Badges -->
            <div class="flex flex-col sm:flex-row gap-4 mb-10">
               <div class="flex items-center gap-3 rounded-xl bg-[#edf1f5] px-6 py-4 text-[15px] font-bold text-[#334155] w-full">
                 <svg class="h-6 w-6 text-[#08778e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                 FDA Cleared Device
               </div>
               <div class="flex items-center gap-3 rounded-xl bg-[#edf1f5] px-6 py-4 text-[15px] font-bold text-[#334155] w-full">
                 <svg class="h-6 w-6 text-[#08778e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
                 SDR Compliant
               </div>
            </div>
            
            <!-- WhatsApp CTA -->
            <a href="https://wa.me/1234567890" target="_blank" class="flex w-full items-center justify-center gap-3 rounded-xl bg-[#22c55e] px-8 py-5 text-[18px] font-bold text-white transition-all duration-300 hover:bg-[#16a34a] hover:-translate-y-1 shadow-[0_10px_20px_rgba(34,197,94,0.25)]">
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12c0 2.17.69 4.18 1.86 5.82L3 22l4.24-.85C8.82 22.31 10.36 23 12 23c5.52 0 10-4.48 10-10S17.52 2 12 2zm4.31 14.34c-.19.53-.98 1.02-1.54 1.13-.41.08-1.02.16-2.92-.63-2.28-.95-3.75-3.23-3.87-3.39-.11-.15-.92-1.22-.92-2.33 0-1.11.58-1.65.79-1.88.21-.23.46-.29.61-.29s.3.01.44.01c.14 0 .33-.05.51.39.19.45.65 1.58.7 1.68.05.11.08.23.01.38-.08.15-.12.24-.26.4-.14.16-.29.35-.41.48-.14.15-.29.32-.12.61.16.29.74 1.23 1.59 1.99.78.69 1.5.94 1.86 1.16.51.31.84.14 1.14-.14.3-.28 1.25-1.46 1.58-1.95.33-.5.66-.41 1.11-.24.45.16 2.87 1.35 3.36 1.59.49.24.82.37.94.57.11.2.11 1.17-.08 1.71z"/></svg>
              Inquire via WhatsApp
            </a>
          </div>
        </div>
      </section>

      <!-- Engineered for Excellence Section -->
      <section class="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 text-center pt-16 pb-16">
        <h2 class="text-3xl sm:text-[2.8rem] font-extrabold text-[#111827] mb-4 tracking-tight">Engineered for Excellence</h2>
        <div class="mx-auto h-1.5 w-16 bg-[#08778e] rounded-full mb-14"></div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          
          <!-- Hospital-grade Stainless Steel -->
          <div class="col-span-1 md:col-span-2 lg:col-span-1 rounded-[1.5rem] bg-[#edf1f5] p-8 flex flex-col justify-start">
            <svg class="h-9 w-9 text-[#08778e] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10M12 13v4m-2-2h4"/></svg>
            <h3 class="text-[20px] font-bold text-[#111827] mb-3">Hospital-grade Stainless Steel</h3>
            <p class="text-[15px] text-[#6b7280] leading-relaxed pr-2">Crafted from surgical-grade alloy for unmatched durability and corrosion resistance during repeated sterilization cycles.</p>
          </div>
          
          <!-- Silent-drive Technology -->
          <div class="rounded-[1.5rem] bg-[#0d6175] p-8 flex flex-col justify-start shadow-md">
            <svg class="h-9 w-9 text-white mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z m6.414-2v-2m4.121-4.121l.707-.707m-4.828 0l.707.707M17.121 17.121l.707.707M16 11v2m3-2v2" /></svg>
            <h3 class="text-[20px] font-bold text-white mb-3">Silent-drive Technology</h3>
            <p class="text-[15px] text-[#93c5d1] leading-relaxed pr-2">Reduced acoustic signature for a calmer clinical environment and patient comfort.</p>
          </div>
          
          <!-- Precision micro-motor -->
          <div class="rounded-[1.5rem] bg-[#edf1f5] p-8 flex flex-col justify-start">
            <svg class="h-9 w-9 text-[#08778e] mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"/></svg>
            <h3 class="text-[20px] font-bold text-[#111827] mb-3">Precision micro-motor</h3>
            <p class="text-[15px] text-[#6b7280] leading-relaxed pr-2">Delivering consistent torque and vibration frequency for absolute control during delicate procedures.</p>
          </div>
          
          <!-- Autoclave safe -->
          <div class="col-span-1 md:col-span-2 lg:col-span-3 rounded-[1.5rem] bg-[#edf1f5] p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 mt-2">
            <div class="flex shrink-0 items-center justify-center h-20 w-20 bg-white rounded-[1.2rem] shadow-sm">
              <svg class="h-9 w-9 text-[#08778e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3a2 2 0 00-2 2v9.33A5.002 5.002 0 1014 14.33V5a2 2 0 00-2-2z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 11v3" />
              </svg>
            </div>
            <div class="text-center sm:text-left">
              <h3 class="text-[22px] font-bold text-[#111827] mb-2 sm:mt-1 tracking-tight">Autoclave safe (134°C)</h3>
              <p class="text-[16px] text-[#6b7280] leading-relaxed max-w-3xl">Fully validated for high-temperature sterilization protocols, ensuring patient safety and regulatory adherence.</p>
            </div>
          </div>
          
        </div>
      </section>

      <!-- Specifications & Benefits Section -->
      <section class="max-w-7xl mx-auto px-4 pb-24 pt-8 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-2 lg:gap-24">
          
          <!-- Left: Technical Specifications -->
          <div>
            <h2 class="text-[2.2rem] font-bold text-[#1e293b] mb-12 tracking-tight">Technical Specifications</h2>
            <div class="flex flex-col">
              <div v-for="(value, key) in product.specs" :key="key" class="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-[#e2e8f0]/80 group hover:border-[#cbd5e1] transition-colors">
                <span class="text-[16px] text-[#64748b] mb-1 sm:mb-0">{{ key }}</span>
                <span class="text-[16px] font-bold text-[#0f172a]">{{ value }}</span>
              </div>
            </div>
          </div>
          
          <!-- Right: Practitioner Benefits Card -->
          <div class="rounded-[2.5rem] bg-[#edf1f5] p-10 lg:p-14 border border-white border-opacity-40 shadow-sm backdrop-blur-sm">
            <h3 class="text-[1.8rem] font-bold text-[#08778e] mb-10 tracking-tight">Practitioner Benefits</h3>
            <div class="flex flex-col gap-8">
              <div v-for="(feature, idx) in combinedFeatures" :key="idx" class="flex items-start gap-5">
                <div class="mt-1 flex shrink-0 items-center justify-center rounded-full text-[#08778e]">
                  <!-- Figma checkmark circle icon -->
                  <svg class="h-[26px] w-[26px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <h4 class="text-[17px] font-bold text-[#1e293b]">{{ feature.title }}</h4>
                  <p class="mt-1.5 text-[15px] leading-relaxed text-[#64748b] pr-6">{{ feature.description }}</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      <!-- Documentation & Downloads -->
      <section class="bg-[linear-gradient(180deg,#ffffff_0%,#f0f6fa_100%)] py-20 border-b border-[#e2e8f0]">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.06)] ring-1 ring-[#e2e8f0]">
            <div class="bg-dental-blue p-8 text-white sm:p-10">
              <h2 class="text-3xl font-extrabold tracking-tight">Resources & Documentations</h2>
              <p class="mt-3 text-base text-white/80">Everything you need to evaluate, configure, and maintain your equipment. Review detailed brochures and complete manuals below.</p>
            </div>
            <div class="p-8 sm:p-10 divide-y divide-[#e2e8f0]">
              <div v-for="doc in documents" :key="doc.title" class="flex flex-col gap-5 py-6 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
                <div class="flex items-center gap-5">
                  <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-500 ring-1 ring-red-100">
                    <svg class="h-7 w-7" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2.5L17.5 9H13V4.5zM6 20V4h5v7h7v9H6zM8 12h8v2H8v-2zm0 4h5v2H8v-2z"/></svg>
                  </div>
                  <div>
                    <h4 class="text-lg font-bold text-[#0f172a]">{{ doc.title }}</h4>
                    <p class="mt-1 text-sm text-[#64748b] leading-tight">{{ doc.meta }}</p>
                  </div>
                </div>
                <div class="flex w-full gap-3 sm:w-auto">
                  <a :href="doc.href" target="_blank" class="flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#e2e8f0] bg-white px-5 py-3 text-sm font-bold text-[#0f172a] transition hover:bg-[#f8fafc] sm:flex-none">
                    Preview
                  </a>
                  <a :href="doc.href" :download="doc.fileName" class="flex flex-1 items-center justify-center gap-2 rounded-xl bg-dental-blue-dark px-5 py-3 text-sm font-bold text-white transition hover:bg-[#003b61] sm:flex-none">
                    Download
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="bg-white py-24">
        <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div class="text-center mb-16">
            <h2 class="text-xs font-bold uppercase tracking-widest text-dental-blue">Clarifications</h2>
            <h3 class="mt-3 text-3xl font-extrabold tracking-tight text-[#0f172a] sm:text-4xl">Frequently Asked Questions</h3>
          </div>
          <div class="space-y-4">
            <details v-for="faq in faqItems" :key="faq.question" class="group rounded-2xl border border-[#e2e8f0] bg-[#fbfdff] p-6 transition-all duration-300 open:border-dental-blue open:bg-white open:shadow-md">
              <summary class="flex cursor-pointer list-none items-center justify-between gap-6 text-left font-bold text-[#0f172a] [&::-webkit-details-marker]:hidden">
                <span class="text-lg">{{ faq.question }}</span>
                <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#64748b] transition-all duration-300 group-open:rotate-45 group-open:bg-dental-blue/10 group-open:text-dental-blue">
                  <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>
                </span>
              </summary>
              <p class="mt-5 text-base leading-7 text-[#475569] pr-12">{{ faq.answer }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- Related Products -->
      <section v-if="relatedProducts.length" class="bg-[#f8fafc] py-20 border-t border-[#e2e8f0]">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-[#64748b]">Related Products</p>
              <h2 class="mt-2 text-3xl font-extrabold text-[#0f172a]">Explore Similar Equipment</h2>
            </div>
            <NuxtLink :to="`/products?category=${encodeURIComponent(product.category)}`" class="text-sm font-bold text-dental-blue transition hover:text-dental-blue-dark inline-flex items-center gap-1">
              View all
              <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            </NuxtLink>
          </div>
          <div class="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <NuxtLink
              v-for="related in relatedProducts"
              :key="related.id"
              :to="`/products/${related.id}`"
              class="group rounded-[2rem] border border-[#e2e8f0] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div class="flex items-start gap-5">
                <div class="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#f8fafc] ring-1 ring-[#e2e8f0] text-5xl transition-transform duration-500 group-hover:scale-110">
                  {{ related.image }}
                </div>
                <div class="min-w-0">
                  <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748b]">{{ related.brand }}</p>
                  <h3 class="mt-1 text-lg font-bold text-[#0f172a] transition group-hover:text-dental-blue">{{ related.name }}</h3>
                  <p class="mt-4 text-base font-extrabold text-dental-blue-dark">{{ related.price }}</p>
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </section>
    </div>

    <!-- 404 State -->
    <div v-else class="mx-auto max-w-4xl px-4 py-32 text-center sm:px-6 lg:px-8">
      <div class="inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-500 mb-6">
        <svg class="h-10 w-10" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
      </div>
      <h2 class="text-3xl font-extrabold text-[#0f172a]">Product Not Found</h2>
      <p class="mt-4 text-lg text-[#64748b]">The product you requested is unavailable or the link may be outdated.</p>
      <NuxtLink to="/products" class="mt-8 inline-flex items-center justify-center rounded-xl bg-dental-blue-dark px-8 py-3 text-sm font-bold text-white transition hover:bg-[#003b61]">
        Browse Catalog
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useSeoMeta, useHead } from '#imports'
import { products } from '~/data/products.js'

const route = useRoute()

const product = computed(() => products.find((item) => item.id === Number.parseInt(route.params.id, 10)))

const toSlug = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const getSpecValue = (item, key) => item?.specs?.[key] ?? null
const productSlug = computed(() => (product.value ? toSlug(product.value.name) : 'product'))

const heroSummary = computed(() => {
  if (!product.value) return ''
  return `${product.value.description} Designed for practices that want dependable performance, patient confidence, and straightforward day-to-day operation.`
})

// Unified and restyled features using the creative UI
const combinedFeatures = computed(() => {
  if (!product.value) return []
  return product.value.features.map((feature, idx) => {
    // Alternate colors for the icons
    const colorClass = idx % 3 === 0 ? 'bg-dental-blue-dark' : idx % 3 === 1 ? 'bg-[#0ea5e9]' : 'bg-[#10b981]'
    return {
      title: feature,
      description: `${feature} is precision-engineered to improve usability, maintain operational consistency, and guarantee operator confidence during repetitive daily clinical procedures.`,
      colorClass,
      number: `0${idx + 1}`
    }
  })
})

const documents = computed(() => {
  if (!product.value) return []
  const slug = productSlug.value
  return [
    {
      title: 'Product Brochure',
      meta: `${product.value.brand} overview, feature highlights, and system requirements.`,
      href: `/documents/products/${slug}-brochure.pdf`,
      fileName: `${slug}-brochure.pdf`,
    },
    {
      title: 'Operator Manual',
      meta: `Comprehensive care guidance, calibrations, and daily setup references for ${product.value.name}.`,
      href: `/documents/products/${slug}-manual.pdf`,
      fileName: `${slug}-manual.pdf`,
    },
  ]
})

const faqItems = computed(() => {
  if (!product.value) return []
  const warranty = getSpecValue(product.value, 'Warranty') ?? 'standard manufacturer warranty'
  return [
    {
      question: `Why is ${product.value.name} considered a premium choice?`,
      answer: `This model natively integrates ${product.value.features[0].toLowerCase()} into an ultra-reliable frame, reducing downtime and providing rapid return on investment for high-throughput clinics.`,
    },
    {
      question: 'Do I need specific installation requirements?',
      answer: `Before setup, please review the Operator Manual above which outlines critical spatial, electrical, and structural prerequisites designed specifically for ${product.value.brand} equipment.`,
    },
    {
      question: 'What is the covered warranty period?',
      answer: `The baseline technical warranty is listed at ${warranty}. Extensions and maintenance packages can be configured directly with our sales team prior to dispatch.`,
    },
    {
      question: 'How do I procure additional compatible accessories?',
      answer: `All original parts, handpieces, and complementary accessories can be directly ordered through our support concierge once your central unit is successfully registered.`,
    }
  ]
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products.filter((item) => item.category === product.value.category && item.id !== product.value.id).slice(0, 3)
})

const pageTitle = computed(() => (product.value ? `${product.value.name} | Professional Dental Equipment` : 'Product | Professional Dental Equipment'))
const pageDescription = computed(() => (
  product.value
    ? `${product.value.name} by ${product.value.brand}. Explore selling points, technical specifications, brochure PDFs, user manual downloads, and FAQs for this ${product.value.category.toLowerCase()} product.`
    : 'Explore professional dental equipment with technical specifications, brochures, and product support information.'
))
const canonicalUrl = computed(() => `https://dentapro.com.my/products/${route.params.id}`)

useSeoMeta({
  title: () => pageTitle.value,
  description: () => pageDescription.value,
  ogTitle: () => pageTitle.value,
  ogDescription: () => pageDescription.value,
  ogType: 'website',
  ogUrl: () => canonicalUrl.value,
  twitterCard: 'summary_large_image',
  twitterTitle: () => pageTitle.value,
  twitterDescription: () => pageDescription.value,
})

const structuredData = computed(() => {
  if (!product.value) return []
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.value.name,
      description: pageDescription.value,
      brand: {
        '@type': 'Brand',
        name: product.value.brand,
      },
      category: product.value.category,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'MYR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'MYR',
          valueAddedTaxIncluded: false,
        },
        availability: 'https://schema.org/InStock',
        url: canonicalUrl.value,
      },
      additionalProperty: product.value.specs ? Object.entries(product.value.specs).map(([name, value]) => ({
        '@type': 'PropertyValue',
        name,
        value,
      })) : [],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.value.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ]
})

useHead({
  link: [{ rel: 'canonical', href: () => canonicalUrl.value }],
  script: computed(() => structuredData.value.map((entry) => ({
    type: 'application/ld+json',
    innerHTML: JSON.stringify(entry),
  }))),
})
</script>
