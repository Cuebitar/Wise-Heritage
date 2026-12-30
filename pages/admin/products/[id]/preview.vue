<template>
  <div class="min-h-screen bg-dental-gray-light">

    <!-- ─── Admin preview bar ───────────────────────────────────────────────── -->
    <div class="sticky top-0 z-50 border-b border-[rgba(19,54,74,0.1)] bg-dental-blue-dark/95 backdrop-blur-md">
      <div class="shell flex flex-wrap items-center gap-3 py-3">
        <span class="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Preview</span>
        <span class="h-4 w-px bg-white/20"></span>
        <span class="flex-1 truncate text-sm font-semibold text-white">{{ product?.name || 'Loading…' }}</span>

        <span
          v-if="product"
          class="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em]"
          :class="product.isPublished
            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'"
        >
          <span class="h-1.5 w-1.5 rounded-full" :class="product.isPublished ? 'bg-emerald-400' : 'bg-amber-400'" />
          {{ product.isPublished ? 'Published' : 'Draft' }}
        </span>

        <div class="flex items-center gap-2">
          <NuxtLink
            :to="`/admin-product/${route.params.id}`"
            class="rounded-full border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/10"
          >
            Edit product
          </NuxtLink>
          <NuxtLink
            to="/admin-product"
            class="rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-white/20"
          >
            Dashboard
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="shell py-24 text-center text-sm text-dental-secondary">
      Loading preview…
    </div>

    <template v-else-if="product">

      <!-- ─── §1  Card preview ──────────────────────────────────────────────── -->
      <section class="shell pt-10">
        <div class="mb-6">
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary">Listing card preview</p>
          <p class="mt-1 text-sm text-dental-secondary">How this product appears in the catalog grid.</p>
        </div>
        <div class="max-w-xs">
          <div class="surface-panel group flex flex-col overflow-hidden">
            <!-- Image -->
            <div
              class="relative flex items-center justify-center overflow-hidden rounded-t-[2rem] p-10"
              style="aspect-ratio: 4/3; background: linear-gradient(135deg, rgba(159,224,209,0.12) 0%, rgba(19,54,74,0.04) 100%);"
            >
              <img
                v-if="primaryImage"
                :src="primaryImage.url"
                :alt="primaryImage.alt || product.name"
                class="h-full w-full object-contain"
                style="filter: drop-shadow(0 18px 32px rgba(10,33,49,0.14));"
              />
              <div v-else class="flex h-full items-center justify-center">
                <svg aria-hidden="true" class="h-20 w-20 opacity-15" fill="none" stroke="currentColor" stroke-width="1" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
            </div>
            <!-- Text -->
            <div class="flex flex-1 flex-col p-6">
              <h3 class="font-heading text-[1.65rem] font-semibold leading-tight tracking-[-0.02em]">{{ product.name }}</h3>
              <p class="mt-3 line-clamp-3 text-sm leading-[1.75] text-dental-secondary">{{ product.shortDescription }}</p>
              <div class="mt-auto flex items-center justify-between border-t border-[rgba(19,54,74,0.08)] pt-4 mt-5">
                <span class="text-xs font-bold uppercase tracking-[0.16em] text-dental-blue">{{ product.category }}</span>
                <span class="text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary">{{ product.brand }}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ─── Divider ──────────────────────────────────────────────────────── -->
      <div class="shell mt-12 mb-8">
        <div class="flex items-center gap-4">
          <div class="h-px flex-1 bg-[rgba(19,54,74,0.1)]"></div>
          <p class="text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary">Full product page preview</p>
          <div class="h-px flex-1 bg-[rgba(19,54,74,0.1)]"></div>
        </div>
        <p class="mt-2 text-center text-xs text-dental-secondary">How the detail page will look when visitors open this product.</p>
      </div>

      <!-- ─── §2  Full product page preview ────────────────────────────────── -->
      <div class="space-y-5 pb-16">

        <!-- Hero grid -->
        <section class="shell">
          <div class="hero-grid items-stretch">
            <!-- Left: dark hero panel -->
            <div class="surface-panel-dark relative overflow-hidden p-8 sm:p-10">
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(159,224,209,0.16),transparent_38%)]"></div>
              <div class="relative flex h-full min-h-[28rem] flex-col justify-between">
                <div>
                  <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">{{ product.subcategory || product.category }}</p>
                  <h1 class="mt-5 max-w-xl font-heading text-6xl leading-[0.92]">{{ product.name }}</h1>
                  <p class="mt-5 max-w-lg text-sm leading-7 text-white/70">{{ heroSummary }}</p>
                </div>
                <div class="mt-10 grid gap-4 sm:grid-cols-2">
                  <div class="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                    <p class="text-sm font-bold uppercase tracking-[0.16em] text-white/48">Pricing</p>
                    <p class="mt-4 font-heading text-4xl">Contact for pricing</p>
                  </div>
                  <div class="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
                    <p class="text-sm font-bold uppercase tracking-[0.16em] text-white/48">Brand</p>
                    <p class="mt-4 font-heading text-4xl">{{ product.brand }}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: enquiry panel -->
            <div class="surface-panel relative overflow-hidden p-8 sm:p-10">
              <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">Direct enquiry</p>
              <h2 class="mt-5 font-heading text-5xl">Speak with our sales team when this product moves from interest to shortlist.</h2>
              <div class="mt-8 space-y-4">
                <div class="btn-primary !flex !w-full cursor-default select-none opacity-60">Enquire on WhatsApp</div>
                <div class="btn-secondary !flex !w-full cursor-default select-none opacity-60">Send by email</div>
                <div class="btn-secondary !flex !w-full cursor-default select-none opacity-60">Use contact form</div>
              </div>
              <div class="mt-8 grid gap-4 sm:grid-cols-2">
                <div class="rounded-[1.4rem] border border-[rgba(19,54,74,0.1)] bg-white/70 p-4">
                  <p class="text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary">Trust</p>
                  <p class="mt-2 text-sm leading-6 text-dental-secondary">Official sourcing guidance and after-sales coordination.</p>
                </div>
                <div class="rounded-[1.4rem] border border-[rgba(19,54,74,0.1)] bg-white/70 p-4">
                  <p class="text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary">Support</p>
                  <p class="mt-2 text-sm leading-6 text-dental-secondary">Training, and service contract options.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Image gallery -->
        <section v-if="productImages.length" class="shell">
          <div class="surface-panel overflow-hidden p-6">
            <p class="text-xs font-bold uppercase tracking-[0.18em] text-dental-secondary mb-4">Images ({{ productImages.length }})</p>
            <div class="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
              <div
                v-for="(img, i) in productImages"
                :key="i"
                class="group relative aspect-square overflow-hidden rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white"
              >
                <img :src="img.url" :alt="img.alt || product.name" class="h-full w-full object-contain p-3" />
                <span v-if="img.isPrimary" class="absolute right-2 top-2 rounded-full bg-dental-blue px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">Primary</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Excellence cards -->
        <section class="shell">
          <div class="grid gap-6 lg:grid-cols-3">
            <div v-for="card in excellenceCards" :key="card.title" class="surface-panel p-6">
              <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ card.label }}</p>
              <h2 class="mt-5 text-3xl">{{ card.title }}</h2>
              <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ card.copy }}</p>
            </div>
          </div>
        </section>

        <!-- Specs + features -->
        <section class="shell">
          <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <!-- Specs -->
            <div class="surface-panel p-7">
              <p class="section-kicker">Technical specifications</p>
              <div v-if="specsEntries.length" class="mt-6 space-y-4">
                <div
                  v-for="[key, val] in specsEntries"
                  :key="key"
                  class="flex flex-col gap-1 border-b border-[rgba(19,54,74,0.08)] pb-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span class="text-sm font-medium text-dental-secondary">{{ key }}</span>
                  <span class="text-sm font-bold uppercase tracking-[0.12em] text-dental-blue-dark text-right w-full block">{{ val }}</span>
                </div>
              </div>
              <p v-else class="mt-6 text-sm text-dental-secondary italic">No specifications added yet.</p>
            </div>

            <!-- Features / Benefits -->
            <div class="surface-panel-dark p-7">
              <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Practitioner benefits</p>
              <div v-if="combinedFeatures.length" class="mt-6 space-y-5">
                <div v-for="feat in combinedFeatures" :key="feat.title" class="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <h3 class="text-3xl">{{ feat.title }}</h3>
                  <p class="mt-3 text-sm leading-7 text-white/68">{{ feat.description }}</p>
                </div>
              </div>
              <p v-else class="mt-6 text-sm text-white/50 italic">No features or benefits added yet.</p>
            </div>
          </div>
        </section>

        <!-- Official EMS Dental page -->
        <section v-if="product.emsDentalUrl" class="shell">
          <div class="surface-panel flex flex-col gap-6 p-7 lg:flex-row lg:items-center lg:justify-between">
            <div class="max-w-2xl">
              <p class="section-kicker">From the manufacturer</p>
              <h2 class="mt-3 font-heading text-3xl sm:text-4xl">Explore {{ product.name }} on EMS Dental</h2>
              <p class="mt-3 break-all text-xs text-dental-secondary">{{ product.emsDentalUrl }}</p>
            </div>
            <a :href="product.emsDentalUrl" target="_blank" rel="noopener" class="btn-secondary shrink-0">Visit EMS Dental ↗</a>
          </div>
        </section>

        <!-- FAQs -->
        <section v-if="faqItems.length" class="shell">
          <div class="surface-panel p-7">
            <p class="section-kicker">FAQ</p>
            <div class="mt-6 space-y-4">
              <details
                v-for="faq in faqItems"
                :key="faq.question"
                class="rounded-[1.5rem] border border-[rgba(19,54,74,0.08)] bg-white/60 p-5"
              >
                <summary class="cursor-pointer list-none text-lg font-semibold text-dental-blue-dark">{{ faq.question }}</summary>
                <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ faq.answer }}</p>
              </details>
            </div>
          </div>
        </section>

        <!-- Documents -->
        <section v-if="product.documents?.length" class="shell">
          <div class="surface-panel p-7">
            <p class="section-kicker">Documents</p>
            <ul class="mt-6 space-y-3">
              <li
                v-for="docItem in product.documents"
                :key="docItem.label"
                class="flex items-center gap-3 rounded-2xl border border-[rgba(19,54,74,0.1)] bg-white/60 p-4"
              >
                <svg aria-hidden="true" class="h-5 w-5 flex-shrink-0 text-dental-secondary/60" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5.586a1 1 0 0 1 .707.293l5.414 5.414a1 1 0 0 1 .293.707V19a2 2 0 0 1-2 2z" />
                </svg>
                <div class="flex-1 min-w-0">
                  <p class="font-semibold text-dental-blue-dark">{{ docItem.label }}</p>
                  <p class="text-xs text-dental-secondary">{{ docItem.docType }} · {{ docItem.fileName }}</p>
                </div>
                <a
                  v-if="docItem.storageUrl || docItem.url"
                  :href="docItem.storageUrl || docItem.url"
                  target="_blank"
                  rel="noopener"
                  class="text-xs font-bold uppercase tracking-[0.14em] text-dental-blue hover:underline"
                >
                  Download
                </a>
              </li>
            </ul>
          </div>
        </section>

      </div>
    </template>

    <!-- Not found -->
    <section v-else class="shell py-20">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Product not found.</h1>
        <NuxtLink to="/admin-product" class="btn-primary mt-8">Return to dashboard</NuxtLink>
      </div>
    </section>

  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useSeoMeta } from '#imports'
import { useProductsStore } from '~/stores/products'

definePageMeta({ middleware: ['auth', 'password-update'] })

const route = useRoute()
const productsStore = useProductsStore()

const product = ref(null)
const loading = ref(true)

onMounted(async () => {
  product.value = await productsStore.fetchById(route.params.id)
  loading.value = false
})

const primaryImage = computed(() => {
  if (!product.value) return null
  const imgs = product.value.images || []
  return imgs.find(i => i.isPrimary) || imgs[0] || null
})

const productImages = computed(() => (product.value?.images || []).filter(i => i.url))

const specsEntries = computed(() => Object.entries(product.value?.technicalSpecs || {}))

const heroSummary = computed(() => {
  if (!product.value) return ''
  return `${product.value.shortDescription} Built for clinics that want cleaner workflow, stronger patient confidence, and dependable daily performance.`
})

const combinedFeatures = computed(() => {
  const features = product.value?.standoutFeatures || []
  const benefits = product.value?.practitionerBenefits || []
  return [...features, ...benefits].slice(0, 6).map(text => ({
    title: text,
    description: `${text} helps the system feel easier to adopt, more consistent to operate, and more credible inside demanding treatment workflows.`,
  }))
})

const excellenceCards = computed(() => {
  if (!product.value) return []
  return [
    { label: 'Engineering', title: 'Built for daily reliability', copy: `The ${product.value.name} is framed around predictable use, straightforward cleaning routines, and long-term clinical value.` },
    { label: 'Workflow', title: 'Designed for room efficiency', copy: 'The layout and operating logic support smoother appointments, cleaner setup, and less friction between operator and assistant.' },
    { label: 'Support', title: 'Backed by local guidance', copy: 'Wise Heritage can support specification questions, training, and after-sales service coordination.' },
  ]
})

const faqItems = computed(() => product.value?.faqs || [])

useSeoMeta({ title: 'Product Preview', robots: 'noindex, nofollow' })
</script>
