<template>
  <div class="section-pad">
    <div v-if="product" class="space-y-5">
      <section class="shell">
        <nav class="flex flex-wrap items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-dental-secondary sm:gap-2 sm:text-sm sm:tracking-[0.16em]">
          <NuxtLink to="/" class="transition hover:text-dental-blue-dark">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/products" class="transition hover:text-dental-blue-dark">Catalog</NuxtLink>
          <span>/</span>
          <NuxtLink :to="`/products#${categoryId(product.category)}`" class="transition hover:text-dental-blue-dark">{{ product.category }}</NuxtLink>
          <span>/</span>
          <span class="text-dental-blue-dark">{{ product.name }}</span>
        </nav>
      </section>

      <section class="shell">
        <div class="product-hero-grid overflow-hidden rounded-[2rem] border border-[rgba(19,54,74,0.1)] bg-white/70 shadow-card backdrop-blur">
          <!-- Title first in visual order so the product name is always visible without scrolling past the image — especially on tablet, where the grid stacks to one column.
               The description sits in its own block placed after the image on mobile/tablet, but rejoins the title visually on desktop where both columns are visible at once. -->
          <div class="hero-title-block flex flex-col p-5 pb-0 sm:p-7 sm:pb-0 lg:p-9 lg:pb-0">
            <div class="flex flex-wrap gap-2">
              <span class="rounded-full bg-[rgba(46,140,139,0.1)] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-dental-blue-dark">{{ product.category }}</span>
              <span v-if="product.subcategory" class="rounded-full bg-[rgba(207,166,109,0.16)] px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-dental-blue-dark">{{ product.subcategory }}</span>
            </div>

            <h1 class="mt-4 font-heading text-3xl leading-[0.98] tracking-[-0.03em] text-dental-blue-dark sm:text-4xl lg:text-6xl">{{ product.name }}</h1>
            <p class="mt-4 hidden max-w-2xl text-sm leading-7 text-dental-secondary sm:text-base lg:block">{{ heroSummary }}</p>
          </div>

          <div class="hero-media-block p-4 pt-3 sm:p-6 sm:pt-4 lg:bg-white lg:p-7">
            <div class="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-[rgba(19,54,74,0.08)] bg-[#f8f5ef] sm:aspect-square">
              <img
                :src="selectedProductImage?.url || '/logo.svg'"
                :alt="selectedProductImage?.alt || product.name"
                class="h-full w-full object-contain p-5 sm:p-7"
                loading="eager"
              />
              <div class="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-dental-blue-dark shadow-card">
                {{ productImages.length ? `${selectedImageIndex + 1} / ${productImages.length}` : 'Preview' }}
              </div>
              <div v-if="productImages.length > 1" class="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                <button type="button" class="product-gallery-control" aria-label="Show previous product image" @click="showPreviousImage">‹</button>
                <button type="button" class="product-gallery-control" aria-label="Show next product image" @click="showNextImage">›</button>
              </div>
            </div>

            <div v-if="productImages.length > 1" class="mt-4 flex gap-3 overflow-x-auto pb-1">
              <button
                v-for="(image, index) in productImages"
                :key="`${image.url}-${index}`"
                type="button"
                class="h-16 w-16 shrink-0 overflow-hidden rounded-[1rem] border bg-white p-2 transition duration-300 hover:border-dental-blue sm:h-24 sm:w-24"
                :class="selectedImageIndex === index ? 'border-dental-blue shadow-[0_0_0_2px_rgba(46,140,139,0.18)]' : 'border-[rgba(19,54,74,0.1)]'"
                :aria-label="`Show product image ${index + 1}`"
                @click="selectedImageIndex = index"
              >
                <img :src="image.url" :alt="image.alt" class="h-full w-full object-contain" loading="lazy" />
              </button>
            </div>
          </div>

          <!-- Description repeats here for mobile/tablet, appearing after the image; hidden on desktop where it already reads under the title -->
          <p class="hero-description-block px-5 text-sm leading-7 text-dental-secondary sm:px-7 sm:text-base lg:hidden">{{ heroSummary }}</p>

          <div class="hero-details-block flex flex-col p-5 pt-4 sm:p-7 sm:pt-4 lg:p-9 lg:pt-0">
            <div class="mt-6 border-y border-[rgba(19,54,74,0.1)] py-5">
              <p class="text-xs font-bold uppercase tracking-[0.16em] text-dental-secondary">Pricing</p>
              <p class="mt-2 font-heading text-4xl leading-none text-dental-blue-dark sm:text-5xl">Contact for pricing</p>
              <p class="mt-2 text-sm leading-6 text-dental-secondary">Request a quote with product guidance, delivery planning, training, and after-sales support.</p>
            </div>

            <div class="mt-5 grid gap-3 sm:grid-cols-2">
              <div v-for="item in heroInfoRows" :key="item.label" class="rounded-[1.2rem] border border-[rgba(19,54,74,0.09)] bg-white/72 px-4 py-3">
                <p class="text-xs font-bold uppercase tracking-[0.14em] text-dental-secondary">{{ item.label }}</p>
                <p class="mt-1.5 text-sm font-bold text-dental-blue-dark">{{ item.value }}</p>
              </div>
            </div>

            <div class="mt-6 grid gap-3 sm:grid-cols-3">
              <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-primary !flex !justify-center">WhatsApp</a>
              <NuxtLink to="/contact#contact-form" class="btn-secondary !flex !justify-center">Contact form</NuxtLink>
              <a :href="`mailto:${siteConfig.contactEmail || siteConfig.email}?subject=${encodeURIComponent(`Enquiry for ${product.name}`)}`" class="btn-secondary !flex !justify-center">Email</a>
            </div>

            <div class="mt-6 grid gap-3 text-sm leading-6 text-dental-secondary sm:grid-cols-3">
              <div class="flex items-start gap-2">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dental-blue"></span>
                <span>Official sourcing guidance</span>
              </div>
              <div class="flex items-start gap-2">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dental-blue"></span>
                <span>Installation and onboarding</span>
              </div>
              <div class="flex items-start gap-2">
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dental-blue"></span>
                <span>Local after-sales support</span>
              </div>
            </div>

            <a
              v-if="emsDentalUrl"
              :href="emsDentalUrl"
              target="_blank"
              rel="noopener"
              class="group mt-6 inline-flex items-center gap-2 self-start text-sm font-bold text-dental-blue-dark transition hover:text-dental-blue"
            >
              <span class="border-b border-[rgba(19,54,74,0.25)] pb-0.5 transition group-hover:border-dental-blue">View full details on the official EMS Dental site</span>
              <svg class="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
              </svg>
              <span class="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <section class="shell">
        <div class="grid gap-6 lg:grid-cols-3">
          <div v-for="card in excellenceCards" :key="card.title" class="surface-panel p-6">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ card.label }}</p>
            <h2 class="mt-5 text-3xl">{{ card.title }}</h2>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ card.copy }}</p>
          </div>
        </div>
      </section>

      <section class="shell mt-10 sm:mt-0">
        <div class="grid gap-6 sm:gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div class="surface-panel p-7">
            <p class="section-kicker">Technical specifications</p>
            <div class="mt-6 space-y-4">
              <div v-for="(value, key) in product.technicalSpecs" :key="key" class="flex flex-col gap-1 border-b border-[rgba(19,54,74,0.08)] pb-4 sm:flex-row sm:items-center sm:justify-between">
                <span class="text-sm font-medium text-dental-secondary">{{ key }}</span>
                <span class="text-sm font-bold uppercase tracking-[0.12em] text-dental-blue-dark text-right w-full block">{{ value }}</span>
          
              </div>
            </div>
          </div>

          <div class="surface-panel-dark p-7">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Practitioner benefits</p>
            <div class="mt-6 space-y-5">
              <div v-for="feature in combinedFeatures" :key="feature.title" class="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <h3 class="text-3xl">{{ feature.title }}</h3>
                <p class="mt-3 text-sm leading-7 text-white/68">{{ feature.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Official manufacturer page — only when the admin has linked one -->
      <section v-if="emsDentalUrl" class="shell mt-10 sm:mt-0">
        <div class="surface-panel relative overflow-hidden p-7 sm:p-9">
          <div class="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(46,140,139,0.14),transparent_70%)]"></div>
          <div class="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div class="max-w-2xl">
              <p class="section-kicker">From the manufacturer</p>
              <h2 class="mt-3 font-heading text-3xl leading-[1.05] sm:text-4xl">Explore {{ product.name }} on EMS Dental</h2>
              <p class="mt-4 text-sm leading-7 text-dental-secondary sm:text-base">
                See clinical background, product videos, and the complete manufacturer documentation on the official EMS Dental website. When you're ready, Wise Heritage handles quotes, delivery, training, and service in Malaysia.
              </p>
            </div>
            <div class="flex shrink-0 flex-col gap-2 sm:items-start lg:items-end">
              <a
                :href="emsDentalUrl"
                target="_blank"
                rel="noopener"
                class="btn-secondary"
              >
                Visit EMS Dental
                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17 17 7M8 7h9v9" />
                </svg>
                <span class="sr-only">(opens in a new tab)</span>
              </a>
              <p class="text-xs text-dental-secondary">{{ emsDentalHost }} · opens in a new tab</p>
            </div>
          </div>
        </div>
      </section>

      <section v-if="product.faqs?.length" class="shell hidden">
        <p class="section-kicker">Frequently asked questions</p>
        <h2 class="mt-3 font-heading text-4xl">{{ product.name }} — questions answered</h2>
        <div class="mt-8 space-y-3">
          <details
            v-for="faq in product.faqs"
            :key="faq.faqId"
            class="faq-item surface-panel overflow-hidden"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 p-6 text-left select-none">
              <span class="text-lg font-semibold leading-snug">{{ faq.question }}</span>
              <span class="faq-chevron shrink-0 transition-transform duration-300">
                <svg class="h-5 w-5 text-dental-blue" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </summary>
            <p class="px-6 pb-6 text-sm leading-7 text-dental-secondary whitespace-pre-line">{{ faq.answer }}</p>
          </details>
        </div>
      </section>

      <section v-if="relatedProducts.length" class="shell pt-8 sm:mt-0">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="section-kicker">Related products</p>
            <h2 class="mt-3 font-heading text-4xl">Explore adjacent systems</h2>
          </div>
          <NuxtLink :to="`/products#${categoryId(product.category)}`" class="line-link">View category →</NuxtLink>
        </div>
        <div class="mt-8 grid gap-6 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          <NuxtLink v-for="related in relatedProducts" :key="related.slug" :to="`/products/${related.slug}`" class="surface-panel p-6">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ related.category }}</p>
            <h3 class="mt-5 text-3xl">{{ related.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ related.shortDescription }}</p>
            <p class="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">Contact for pricing</p>
          </NuxtLink>
        </div>
      </section>

      <!-- CTA -->
      <section class="shell mt-16">
        <div class="surface-panel-dark p-8 text-center sm:p-12">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-light">Excellence beyond equipment</p>
          <h2 class="headline mx-auto mt-4 max-w-3xl text-white">We don't simply supply dental technology — we build lasting partnerships.</h2>
          <p class="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
            Ready to bring modern prophylaxis to your practice? Explore the EMS range, or talk to our team about consultation, training, and support.
          </p>
          <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <NuxtLink to="/products" class="btn-primary">Browse EMS Catalog</NuxtLink>
            <NuxtLink to="/contact#contact-form" class="btn-secondary !border-white/15 !bg-white/10 !text-white">Contact Us</NuxtLink>
          </div>
          <p class="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-white/50">
            Empowering modern dental prophylaxis. Elevating every smile.
          </p>
        </div>
      </section>
    </div>

    <section v-else-if="error" class="shell">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Product could not be loaded.</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">Please refresh the page or try again later.</p>
        <NuxtLink to="/products" class="btn-primary mt-8">Browse catalog</NuxtLink>
      </div>
    </section>

    <section v-else-if="pending || !loaded" class="shell">
      <div class="surface-panel py-12 text-center text-sm text-dental-secondary">
        Loading product from database...
      </div>
    </section>

    <section v-else-if="loaded" class="shell">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Product not found.</h1>
        <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">The product may have moved or the link may be outdated.</p>
        <NuxtLink to="/products" class="btn-primary mt-8">Browse catalog</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useHead, useRoute, useSeoMeta } from '#imports'
import { usePublicProducts } from '~/composables/usePublicProducts.js'
import { useSiteContent } from '~/composables/useSiteContent.js'
import { genericLabelFor, genericTermsFor } from '~/data/seoTerms.js'
import { productDescription, productTitle } from '~/data/seoText.js'
import { PRODUCT_SEO_DESCRIPTIONS } from '~/data/seoDescriptions.js'

const route = useRoute()
const { loadCompanyProfile, siteConfig } = useSiteContent()
const { products, pending, loaded, error, loadProducts, productBySlug } = usePublicProducts()

// Fetch during SSR so product content, meta tags, and JSON-LD are in the initial HTML
await loadProducts()

const product = computed(() => productBySlug(String(route.params.id)))

// Unknown slug → real 404 status for crawlers, while keeping the friendly not-found UI
if (import.meta.server && loaded.value && !product.value) {
  setResponseStatus(useRequestEvent(), 404)
}

const selectedImageIndex = ref(0)

const productImages = computed(() => {
  if (!product.value) return []
  return (product.value.images ?? []).filter((image) => image.url && !image.url.endsWith('/null'))
})

const selectedProductImage = computed(() => productImages.value[selectedImageIndex.value] ?? null)

const showPreviousImage = () => {
  if (!productImages.value.length) return
  selectedImageIndex.value = (selectedImageIndex.value - 1 + productImages.value.length) % productImages.value.length
}

const showNextImage = () => {
  if (!productImages.value.length) return
  selectedImageIndex.value = (selectedImageIndex.value + 1) % productImages.value.length
}

const categoryId = (cat) => `cat-${cat.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

watch(
  () => product.value?.slug,
  () => {
    selectedImageIndex.value = 0
  },
)

watch(
  () => productImages.value.length,
  (length) => {
    if (selectedImageIndex.value >= length) {
      selectedImageIndex.value = 0
    }
  },
)

onMounted(() => {
  loadCompanyProfile()
})

const heroSummary = computed(() => {
  if (!product.value) return ''
  const desc = product.value.shortDescription?.replaceAll('\n', ' ').trim() ?? ''
  return `${desc} Available from Wise Heritage — the Authorised Representative of EMS Dental in Malaysia — with installation support, operator training, and after-sales service.`
})

// Only render http(s) links — the field is admin-entered, so never trust it as an href blindly
const emsDentalUrl = computed(() => {
  const url = product.value?.emsDentalUrl?.trim()
  return url && /^https?:\/\//i.test(url) ? url : ''
})

const emsDentalHost = computed(() => {
  try {
    return new URL(emsDentalUrl.value).hostname.replace(/^www\./, '')
  } catch (_) {
    return 'ems-dental.com'
  }
})

const displayBrand = computed(() => product.value?.brand || product.value?.technicalSpecs?.Brand || 'Brand available on request')

const heroInfoRows = computed(() => {
  if (!product.value) return []
  return [
    { label: 'Brand', value: displayBrand.value },
    { label: 'Category', value: product.value.category || 'Dental equipment' },
    { label: 'Availability', value: 'Quote and support by request' },
    { label: 'Support', value: 'Training, service, and guidance' },
  ]
})

const combinedFeatures = computed(() => {
  if (!product.value) return []
  return product.value.standoutFeatures.map((feature) => ({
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

const relatedProducts = computed(() => {
  if (!product.value) return []
  return products.value.filter((item) => item.category === product.value.category && item.slug !== product.value.slug).slice(0, 3)
})

const BASE = 'https://wiseheritage.com.my'

// The generic noun a buyer actually searches for ("Dental Air Polisher"), derived from
// the product's own name/category. EMS brand names are not generic search terms — see
// data/seoTerms.js for why the bridge has to be stated rather than inferred.
const genericLabel = computed(() => genericLabelFor(product.value))
const genericTerms = computed(() => genericTermsFor(product.value))

const productDesc = computed(() => {
  if (!product.value) return 'EMS dental equipment — Wise Heritage Malaysia'
  // Kept within the 160-char SERP budget: hand-written per slug where available,
  // generated otherwise — see data/seoDescriptions.js and data/seoText.js.
  const curated = PRODUCT_SEO_DESCRIPTIONS[product.value.slug]
  if (curated) return curated
  return productDescription(product.value.name, genericLabel.value, product.value.shortDescription)
})

const productPageTitle = computed(() =>
  product.value ? productTitle(product.value.name, genericLabel.value) : 'EMS Dental Equipment | Wise Heritage',
)

// Main keyword: product name + category + EMS, followed by the generic equipment
// nouns buyers actually search, then sub keywords covering dentist equipment,
// EMS equipment, and Malaysia-distributor terms.
const productKeywords = computed(() => {
  const subKeywords = [
    'EMS dental equipment',
    'EMS equipment Malaysia',
    'dentist equipment',
    'dental equipment Malaysia',
    'dental clinic equipment',
    'dental equipment supplier Malaysia',
    'Guided Biofilm Therapy',
    'Wise Heritage',
  ]
  if (!product.value) return subKeywords.join(', ')
  const cleanName = product.value.name.replace(/[®™]/g, '')
  const mainKeywords = [
    `EMS ${cleanName}`,
    product.value.category ? `${cleanName} ${product.value.category}` : '',
    `${cleanName} Malaysia`,
    product.value.category ? `EMS ${product.value.category}` : '',
    product.value.subcategory ? product.value.subcategory.replace(/[®™]/g, '') : '',
  ]
  // Generic terms both bare and geo-qualified — "dental air polisher" and
  // "dental air polisher Malaysia" are separate queries.
  const generics = genericTerms.value.flatMap((term) => {
    const lower = term.toLowerCase()
    return [lower, `${lower} Malaysia`]
  })
  return [...new Set([...mainKeywords, ...generics, ...subKeywords].filter(Boolean))].join(', ')
})

useSeoMeta({
  // Brand name first (that is what the page is about), generic noun second (that is
  // what gets typed into the search box) — e.g.
  // "AIRFLOW® Prophylaxis Master | Dental Air Polisher Malaysia". The builder drops
  // parts as needed to stay within 60 chars, so the global template is disabled below.
  title: () => productPageTitle.value,
  description: () => productDesc.value,
  keywords: () => productKeywords.value,
  ogUrl: () => (product.value ? `${BASE}/products/${product.value.slug}` : `${BASE}/products`),
  ogType: 'website',
  ogTitle: () => product.value ? `${product.value.name} | EMS ${genericLabel.value} Malaysia — Wise Heritage` : 'EMS Dental Equipment | Wise Heritage Malaysia',
  ogDescription: () => productDesc.value,
  ogImage: () => {
    const img = product.value?.images?.find(i => i.isPrimary) ?? product.value?.images?.[0]
    return img?.url ?? 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015'
  },
  twitterTitle: () => product.value ? `${product.value.name} | Wise Heritage Malaysia` : 'EMS Dental Equipment | Wise Heritage',
  twitterDescription: () => productDesc.value,
  twitterImage: () => {
    const img = product.value?.images?.find(i => i.isPrimary) ?? product.value?.images?.[0]
    return img?.url ?? 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015'
  },
})

useHead({
  // productTitle() already decides whether "| Wise Heritage" fits.
  titleTemplate: null,
  link: [
    {
      rel: 'canonical',
      href: () => (product.value ? `${BASE}/products/${product.value.slug}` : `${BASE}/products`),
    },
  ],
  // Getter so schema blocks are omitted entirely (no empty {} scripts) when absent
  script: () => {
    const primaryImage = product.value?.images?.find(i => i.isPrimary) ?? product.value?.images?.[0]
    return [
    ...(product.value?.faqs?.length ? [{
      type: 'application/ld+json',
      key: 'faq-schema',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${BASE}/products/${product.value.slug}#faq`,
        mainEntity: product.value.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      }),
    }] : []),
    ...(product.value ? [{
      type: 'application/ld+json',
      key: 'product-schema',
      innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Product',
              '@id': `${BASE}/products/${product.value.slug}`,
              name: product.value.name,
              // The generic equivalents, stated rather than left to be inferred: an
              // assistant asked for "a dental air polisher in Malaysia" can match this
              // product without already knowing that AIRFLOW® is an air polisher.
              alternateName: genericTerms.value,
              description: product.value.shortDescription,
              url: `${BASE}/products/${product.value.slug}`,
              // The manufacturer's own page for this exact product — ties this listing
              // to the canonical EMS entity for search engines and assistants.
              ...(emsDentalUrl.value ? { sameAs: [emsDentalUrl.value] } : {}),
              image: primaryImage ? [primaryImage.url] : [],
              brand: {
                '@type': 'Brand',
                name: displayBrand.value,
              },
              // Falls back to the generic label — category is empty on a fair number of
              // Firestore products, and an empty category is worse than a generic one.
              category: product.value.category || genericLabel.value,
              keywords: genericTerms.value.map((term) => term.toLowerCase()).join(', '),
              offers: {
                '@type': 'Offer',
                url: `${BASE}/products/${product.value.slug}`,
                availability: 'https://schema.org/InStock',
                seller: { '@id': `${BASE}/#organization` },
              },
              manufacturer: {
                '@type': 'Organization',
                '@id': 'https://www.ems-dental.com/#organization',
                name: 'EMS Electro Medical Systems',
                url: 'https://www.ems-dental.com',
              },
              isRelatedTo: relatedProducts.value.map(p => ({
                '@type': 'Product',
                name: p.name,
                url: `${BASE}/products/${p.slug}`,
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
                { '@type': 'ListItem', position: 2, name: 'Catalog', item: `${BASE}/products` },
                // Products with an empty category previously emitted name:"" and a
                // "#cat-" anchor that matches no section — both invalid. Fall back to
                // the generic label and, with no category to anchor to, the catalog root.
                product.value.category
                  ? { '@type': 'ListItem', position: 3, name: product.value.category, item: `${BASE}/products#${categoryId(product.value.category)}` }
                  : { '@type': 'ListItem', position: 3, name: genericLabel.value, item: `${BASE}/products` },
                { '@type': 'ListItem', position: 4, name: product.value.name, item: `${BASE}/products/${product.value.slug}` },
              ],
            },
          ],
        }),
      }] : []),
    ]
  },
})
</script>

<style scoped>
/* Mobile/tablet (below 1024px): single column — title above image above description above details —
   keeps the product name visible immediately, without scrolling past a full-height gallery. */
.product-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'title'
    'media'
    'description'
    'details';
}

.hero-title-block { grid-area: title; }
.hero-media-block { grid-area: media; }
.hero-description-block { grid-area: description; }
.hero-details-block { grid-area: details; }

.product-gallery-control {
  display: inline-flex;
  height: 2.75rem;
  width: 2.75rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  border: 1px solid rgba(19, 54, 74, 0.14);
  background: rgba(255, 250, 243, 0.92);
  color: var(--navy);
  font-size: 1.75rem;
  line-height: 1;
  box-shadow: var(--shadow-soft);
  transition: transform 0.24s ease, background 0.24s ease, color 0.24s ease;
}

.product-gallery-control:hover {
  transform: translateY(-1px);
  background: var(--navy);
  color: #fff;
}

@media (prefers-reduced-motion: reduce) {
  .product-gallery-control {
    transition: none;
  }

  .product-gallery-control:hover {
    transform: none;
  }
}

/* Desktop: image on the left, title + details stacked in the right column */
@media (min-width: 1024px) {
  .product-hero-grid {
    grid-template-columns: minmax(25rem, 0.9fr) minmax(0, 1.1fr);
    grid-template-areas:
      'media title'
      'media details';
  }
}

/* .faq-item / .faq-chevron disclosure-triangle styling lives globally in assets/main.css
   since multiple pages (product detail, comparison pages) share this FAQ pattern. */
</style>
