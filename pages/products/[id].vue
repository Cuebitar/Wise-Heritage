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
                  <p class="mt-4 font-heading text-4xl">{{ product.technicalSpecs.Brand }}</p>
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
                <p class="mt-2 text-sm leading-6 text-dental-secondary">Installation planning, training, and service contract options.</p>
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
          <NuxtLink v-for="related in relatedProducts" :key="related.slug" :to="`/products/${related.slug}`" class="surface-panel p-6">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ related.category }}</p>
            <h3 class="mt-5 text-3xl">{{ related.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ related.shortDescription }}</p>
            <p class="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">Contact for pricing</p>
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
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useHead, useRoute, useSeoMeta } from '#imports'
import { products } from '~/data/products'
import { useSiteContent } from '~/composables/useSiteContent.js'

const route = useRoute()
const { loadCompanyProfile, siteConfig } = useSiteContent()
const product = computed(() => products.find((item) => item.slug === route.params.id))
const selectedImageIndex = ref(0)
const isCarouselPaused = ref(false)
let carouselTimer

const productImages = computed(() => {
  if (!product.value) return []
  return product.value.images.filter((image) => image.url && !image.url.endsWith('/null'))
})

const activeProductImage = computed(() => productImages.value[selectedImageIndex.value] || productImages.value[0])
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
  return `${product.value.shortDescription} Built for clinics that want cleaner workflow, stronger patient confidence, and dependable daily performance.`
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

const faqItems = computed(() => {
  if (!product.value) return []
  return [
    {
      question: `Why consider ${product.value.name}?`,
      answer: `It combines ${product.value.standoutFeatures[0].toLowerCase()} with a support-friendly configuration, making it appealing for clinics that need both performance and operational confidence.`,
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
  return products.filter((item) => item.category === product.value.category && item.slug !== product.value.slug).slice(0, 3)
})

useSeoMeta({
  title: () => (product.value ? product.value.name : 'Product'),
  description: () => (product.value ? `${product.value.name} by ${product.value.technicalSpecs.Brand}. Technical specifications, benefits, downloads, FAQs, and enquiry access.` : 'Dental equipment product detail'),
})

useHead({
  link: [
    {
      rel: 'canonical',
      href: () => (product.value ? `${siteConfig.value.domain}/products/${product.value.slug}` : `${siteConfig.value.domain}/products`),
    },
  ],
})
</script>
