<template>
  <div class="section-pad">
    <div v-if="product" class="space-y-5">
      <section class="shell">
        <nav class="flex flex-wrap items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary">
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
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">{{ product.subcategory || 'Clinical Series' }}</p>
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
                  <p class="mt-4 font-heading text-4xl">{{ displayBrand }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="surface-panel relative overflow-hidden p-8 sm:p-10">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">Direct enquiry</p>
            <h2 class="mt-5 font-heading text-5xl">Speak with our sales team when this product moves from interest to shortlist.</h2>
            <div class="mt-8 space-y-4">
              <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-primary !flex !w-full">Enquire on WhatsApp</a>
              <a :href="`mailto:${siteConfig.contactEmail || siteConfig.email}?subject=${encodeURIComponent(`Enquiry for ${product.name}`)}`" class="btn-secondary !flex !w-full">Send by email</a>
              <NuxtLink to="/contact" class="btn-secondary !flex !w-full">Use contact form</NuxtLink>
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

      <section v-if="productImages.length" class="shell">
        <div class="dashboard-carousel overflow-hidden">
          <div
            class="grid min-h-[34rem] gap-0 lg:grid-cols-[1.22fr_0.78fr]"
            @mouseenter="pauseCarousel"
            @mouseleave="resumeCarousel"
            @focusin="pauseCarousel"
            @focusout="resumeCarousel"
          >
            <figure class="dashboard-carousel-stage">
              <div class="dashboard-grid-glow"></div>
              <div class="dashboard-orb dashboard-orb-one"></div>
              <div class="dashboard-orb dashboard-orb-two"></div>

              <div class="dashboard-slide-row">
                <div
                  v-for="(image, index) in carouselShowcaseImages"
                  :key="`${image.url}-dashboard-slide-${index}-${selectedImageIndex}`"
                  class="dashboard-slide"
                  :class="[
                    index === 1 ? 'dashboard-slide-main' : 'dashboard-slide-side',
                    index === 0 ? 'dashboard-slide-left' : '',
                    index === 2 ? 'dashboard-slide-right' : '',
                  ]"
                >
                  <div class="dashboard-slide-shine"></div>
                  <div class="dashboard-slide-media">
                    <img :src="image.url" :alt="image.alt" class="dashboard-product-image" :loading="index === 1 ? 'eager' : 'lazy'" />
                  </div>
                </div>
              </div>

              <div v-if="productImages.length > 1" class="absolute inset-x-5 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between">
                <button type="button" class="carousel-control" aria-label="Show previous product image" @click="showPreviousImage">‹</button>
                <button type="button" class="carousel-control" aria-label="Show next product image" @click="showNextImage">›</button>
              </div>
            </figure>

            <div class="flex flex-col justify-between p-7 sm:p-9">
              <div>
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#8fe8ff]">{{ product.category }}</p>
                <h2 class="mt-4 font-heading text-5xl leading-[0.95] text-white">{{ product.name }}</h2>
                <p class="mt-4 text-sm leading-7 text-white/70">
                  {{ product.shortDescription }}
                </p>
              </div>

              <div class="mt-8">
                <div v-if="productImages.length > 1" class="mt-4 flex flex-wrap gap-2">
                  <button
                    v-for="(_, index) in productImages"
                    :key="`image-dot-${index}`"
                    type="button"
                    class="h-2.5 rounded-full transition-all duration-300"
                    :class="selectedImageIndex === index ? 'w-9 bg-[#8fe8ff] shadow-[0_0_18px_rgba(143,232,255,0.75)]' : 'w-2.5 hover:w-5 bg-white/70 hover:bg-white/45'"
                    :aria-label="`Show product image ${index + 1}`"
                    @click="selectedImageIndex = index"
                  />
                </div>
                <div class="mt-5 grid max-h-[18rem] grid-cols-3 gap-3 overflow-y-auto pr-1 sm:grid-cols-4 lg:grid-cols-3">
                  <button
                    v-for="(image, index) in productImages"
                    :key="`${image.url}-${index}`"
                    type="button"
                    class="group aspect-square overflow-hidden rounded-[1.15rem] border bg-white/8 p-2 transition duration-300 hover:border-[#8fe8ff]"
                    :class="selectedImageIndex === index ? 'border-[#8fe8ff] shadow-[0_0_30px_rgba(143,232,255,0.22)]' : 'border-white/10'"
                    @click="selectedImageIndex = index"
                  >
                    <img :src="image.url" :alt="image.alt" class="h-full w-full object-contain transition duration-300" loading="lazy" />
                  </button>
                </div>
              </div>
            </div>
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

      <section class="shell">
        <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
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
                <svg class="h-5 w-5 text-dental-blue" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </summary>
            <p class="px-6 pb-6 text-sm leading-7 text-dental-secondary whitespace-pre-line">{{ faq.answer }}</p>
          </details>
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
          <NuxtLink v-for="related in relatedProducts" :key="related.slug" :to="`/products/${related.slug}`" class="surface-panel p-6">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ related.category }}</p>
            <h3 class="mt-5 text-3xl">{{ related.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ related.shortDescription }}</p>
            <p class="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">Contact for pricing</p>
          </NuxtLink>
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
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useHead, useRoute, useSeoMeta } from '#imports'
import { usePublicProducts } from '~/composables/usePublicProducts.js'
import { useSiteContent } from '~/composables/useSiteContent.js'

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
const isCarouselPaused = ref(false)
let carouselTimer

const productImages = computed(() => {
  if (!product.value) return []
  return product.value.images.filter((image) => image.url && !image.url.endsWith('/null'))
})

const carouselShowcaseImages = computed(() => {
  if (!productImages.value.length) return []
  return [-1, 0, 1].map((offset) => {
    const imageIndex = (selectedImageIndex.value + offset + productImages.value.length) % productImages.value.length
    return productImages.value[imageIndex]
  })
})

const showPreviousImage = () => {
  if (!productImages.value.length) return
  selectedImageIndex.value = (selectedImageIndex.value - 1 + productImages.value.length) % productImages.value.length
}

const showNextImage = () => {
  if (!productImages.value.length) return
  selectedImageIndex.value = (selectedImageIndex.value + 1) % productImages.value.length
}

const startCarousel = () => {
  if (carouselTimer || productImages.value.length < 2) return
  carouselTimer = setInterval(() => {
    if (!isCarouselPaused.value) {
      showNextImage()
    }
  }, 4500)
}

const stopCarousel = () => {
  if (!carouselTimer) return
  clearInterval(carouselTimer)
  carouselTimer = undefined
}

const pauseCarousel = () => {
  isCarouselPaused.value = true
}

const resumeCarousel = () => {
  isCarouselPaused.value = false
}

watch(
  () => product.value?.slug,
  () => {
    selectedImageIndex.value = 0
    stopCarousel()
    startCarousel()
  },
)

watch(
  () => productImages.value.length,
  () => {
    stopCarousel()
    startCarousel()
  },
)

onMounted(() => {
  loadCompanyProfile()
  startCarousel()
})
onBeforeUnmount(stopCarousel)

const heroSummary = computed(() => {
  if (!product.value) return ''
  const desc = product.value.shortDescription?.replace(/\n/g, ' ').trim() ?? ''
  return `${desc} Available from Wise Heritage — Malaysia's authorised EMS dental equipment distributor — with installation support, operator training, and after-sales service.`
})

const displayBrand = computed(() => product.value?.brand || product.value?.technicalSpecs?.Brand || 'Brand available on request')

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

const productDesc = computed(() => {
  if (!product.value) return 'EMS dental equipment — Wise Heritage Malaysia'
  const short = product.value.shortDescription?.replace(/\n/g, ' ').trim() ?? ''
  const cat = product.value.category ? `${product.value.category} ` : ''
  return `${product.value.name} — EMS ${cat}dental equipment. ${short} Available from Wise Heritage, Malaysia's authorised EMS dental equipment distributor. Contact for pricing and support.`
})

// Main keyword: product name + category + EMS, followed by sub keywords
// covering dentist equipment, EMS equipment, and Malaysia-distributor terms.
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
  return [...new Set([...mainKeywords, ...subKeywords].filter(Boolean))].join(', ')
})

useSeoMeta({
  title: () => product.value ? `${product.value.name} | EMS Dental Equipment Malaysia` : 'EMS Dental Equipment | Wise Heritage',
  description: () => productDesc.value,
  keywords: () => productKeywords.value,
  ogUrl: () => (product.value ? `${BASE}/products/${product.value.slug}` : `${BASE}/products`),
  ogType: 'website',
  ogTitle: () => product.value ? `${product.value.name} | EMS ${product.value.category || 'Dental Equipment'} Malaysia — Wise Heritage` : 'EMS Dental Equipment | Wise Heritage Malaysia',
  ogDescription: () => productDesc.value,
  ogImage: () => {
    const img = product.value?.images?.find(i => i.isPrimary) ?? product.value?.images?.[0]
    return img?.url ?? `${BASE}/og-image.png`
  },
  twitterTitle: () => product.value ? `${product.value.name} | Wise Heritage Malaysia` : 'EMS Dental Equipment | Wise Heritage',
  twitterDescription: () => productDesc.value,
  twitterImage: () => {
    const img = product.value?.images?.find(i => i.isPrimary) ?? product.value?.images?.[0]
    return img?.url ?? `${BASE}/og-image.png`
  },
})

useHead({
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
              description: product.value.shortDescription,
              url: `${BASE}/products/${product.value.slug}`,
              image: primaryImage ? [primaryImage.url] : [],
              brand: {
                '@type': 'Brand',
                name: displayBrand.value,
              },
              category: product.value.category,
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
                { '@type': 'ListItem', position: 3, name: product.value.category, item: `${BASE}/products?category=${encodeURIComponent(product.value.category)}` },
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
/* Remove native browser disclosure triangle */
.faq-item summary::-webkit-details-marker { display: none; }
.faq-item summary::marker { display: none; }

/* Rotate chevron when FAQ is open */
.faq-item[open] .faq-chevron { transform: rotate(180deg); }
</style>
