<template>
  <div ref="pageRoot" class="pb-10 sm:pb-12 lg:pb-14">
    <section class="shell pt-6 lg:pt-6">
      <!-- No viewport-based min-height: it forced the panel to ~100svh while the content
           is only ~600-700px tall, leaving up to 700px of dead space on large displays.
           (The old `lg:h-full` on .hero-grid never stretched anything either — a
           percentage height cannot resolve against a parent that only has min-height.) -->
      <div ref="heroPanel" class="surface-panel-dark hero-panel relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-8">
        <div class="hero-ambient absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(159,224,209,0.16),transparent_22%),radial-gradient(circle_at_85%_18%,rgba(207,166,109,0.18),transparent_22%)]"></div>
        <div class="hero-grid relative items-start lg:items-stretch">
          <div class="flex h-full flex-col justify-between">
            <div>
              <!-- Kept to a single line at every width. The full 50-character claim cannot
                   fit on a ~320px screen at a legible size, so phones get a shortened
                   variant and the complete wording appears from `sm` up. -->
              <span class="eyebrow stagger-in whitespace-nowrap px-2.5 text-[0.5625rem] tracking-[0.09em] sm:px-4 sm:text-xs sm:tracking-[0.14em] lg:text-[0.625rem] lg:tracking-[0.1em] xl:text-xs xl:tracking-[0.14em]">
                <span class="sm:hidden">Authorised EMS Representative in Malaysia</span>
                <span class="hidden sm:inline">Authorised Representative of EMS Dental in Malaysia</span>
              </span>
              <h1 class="mt-4 max-w-3xl font-heading text-4xl leading-[1.02] tracking-[-0.04em] text-balance text-shadow-soft stagger-in animate-delay-100 sm:text-5xl">
                Advanced Dental Prophylaxis Solutions for Malaysian Dental Professionals
              </h1>
              <p class="mt-4 max-w-xl text-base leading-7 text-white/74 stagger-in animate-delay-200">
                Wise Heritage brings EMS AIRFLOW®, PIEZON® and Guided Biofilm Therapy (GBT) prophylaxis systems to dental practices in Malaysia.
                <br>
                <br>
                Trusted by clinics, specialists, and institutions nationwide, we make modern preventive workflows easy to adopt: smoother appointments, more comfortable patients, better long-term outcomes.
              </p>
              <!-- Tighter type than the default button scale so all three fit one row from
                   `sm` up; `flex-wrap` is the safety valve rather than letting labels wrap. -->
              <div class="mt-5 flex flex-col gap-3 stagger-in animate-delay-300 sm:flex-row sm:flex-wrap sm:items-center lg:gap-2 xl:gap-3">
                <NuxtLink to="/products" class="btn-primary btn-hero group">
                  Explore Catalog
                  <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </NuxtLink>
                <NuxtLink to="/contact#contact-form" class="btn-secondary btn-hero !border-white/15 !bg-white/10 !text-white">Contact us</NuxtLink>
                <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-secondary btn-hero btn-whatsapp">
                  <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884" />
                  </svg>
                  WhatsApp
                </a>
              </div>
            </div>

            <div class="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3 grid-cols-1">
              <div v-for="(stat, index) in primaryStats" :key="stat.label" class="mobile-parallax stagger-in animate-delay-400 rounded-[1.4rem] border border-white/10 bg-white/6 px-4 py-3" :data-depth="10 + (index * 2)">
                <p class="text-2xl font-heading leading-none">{{ stat.value }}</p>
                <p class="mt-1 text-base leading-5 text-white/68">{{ stat.label }}</p>
              </div>
            </div>
          </div>

          <div class="hero-media-stack grid gap-4 lg:grid-rows-[minmax(0,1fr)_auto]">
            <div class="hero-media-shell rounded-[2rem] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4 backdrop-blur sm:p-5 lg:p-4">
              <div class="flex items-center justify-between gap-4 border-b border-white/10 pb-4 lg:pb-3">
                <div>
                  <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">EMS AIRFLOW®</p>
                  <p class="mt-2 text-sm text-white/60">A Swiss-made dental air polisher built for efficient biofilm management, stain removal, and a more comfortable hygiene workflow.</p>
                </div>
              </div>

              <div class="hero-video-frame mt-4 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[rgba(7,21,31,0.9)] lg:mt-3">
                <video
                  :src="heroVideo"
                  :poster="heroPoster"
                  class="hero-video aspect-[16/10] w-full object-cover lg:aspect-[16/8.6]"
                  autoplay
                  muted
                  loop
                  playsinline
                />
              </div>
            </div>

            <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3 grid-cols-1">
              <div class="mobile-parallax scroll-reveal rounded-[1.6rem] border border-white/10 bg-white/6 p-4" data-reveal-delay="0" data-depth="16">
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">EMS focus</p>
                <h2 class="mt-3 font-heading text-[1.25rem] leading-[1.02]">Expert in EMS AIRFLOW® air polishers, PIEZON® ultrasonic scalers and Guided Biofilm Therapy (GBT).</h2>
              </div>

              <div class="mobile-parallax scroll-reveal rounded-[1.6rem] border border-white/10 bg-white/6 p-4" data-reveal-delay="0.08" data-depth="20">
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#cfa66d]">Coverage</p>
                <h2 class="mt-3 font-heading text-[1.25rem] leading-[1.02]">Supporting clinics across Peninsular and East Malaysia.</h2>
              </div>

              <div class="mobile-parallax scroll-reveal rounded-[1.6rem] border border-white/10 bg-white/6 p-4" data-reveal-delay="0.16" data-depth="24">
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">After-sales</p>
                <h2 class="mt-3 font-heading text-[1.25rem] leading-[1.02]">Dedicated after-sales support during working days</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="pt-8 sm:pt-10 lg:pt-6">
      <div class="shell">
        <div class="mobile-parallax scroll-reveal max-w-2xl" data-reveal-delay="0" data-depth="12">
          <p class="section-kicker">Why practices start here</p>
          <h2 class="mt-4 font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">Six reasons clinics choose Wise Heritage</h2>
          <p class="mt-4 text-base leading-7 text-dental-secondary">
            From the equipment itself to the people behind it — everything a practice needs to adopt modern prophylaxis with confidence.
          </p>
        </div>
        <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div v-for="(reason, index) in reasons" :key="reason.title" class="surface-panel mobile-parallax scroll-reveal p-6" :data-reveal-delay="0.08 * (index + 1)" :data-depth="14 + (index * 4)">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ reason.label }}</p>
            <h3 class="mt-5 font-heading text-3xl leading-[1.05]">{{ reason.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ reason.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <section v-if="centerProduct" class="pt-10 sm:pt-12 lg:pt-14">
      <div class="shell">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <div class="max-w-2xl">
            <p class="section-kicker">Featured systems</p>
            <h2 class="mt-4 font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">Explore the EMS range</h2>
          </div>
          <NuxtLink to="/products" class="line-link">Browse full catalog →</NuxtLink>
        </div>
      </div>

      <!-- Full-bleed carousel: spans the whole viewport width, not capped by the shell -->
      <div class="relative mt-8 w-full px-4 sm:px-6 lg:px-10">
        <div class="grid items-center gap-4 sm:gap-5" :class="carouselProducts.length >= 5 ? 'md:grid-cols-3 lg:grid-cols-5' : 'md:grid-cols-3'">
          <!-- Left previews (outer shows on lg only) — promote to featured on click -->
          <button
            v-for="slot in leftSlots"
            :key="`left-${slot.offset}-${slot.product.slug}`"
            type="button"
            class="surface-panel group flex-col self-center p-4 text-left opacity-75 transition duration-300 hover:-translate-y-1 hover:opacity-100"
            :class="slot.visibility"
            :aria-label="`Feature ${slot.product.name}`"
            @click="rotateFeatured(slot.offset)"
          >
            <div class="aspect-[4/3] w-full overflow-hidden rounded-[1.2rem] bg-white">
              <img :src="productImage(slot.product)" :alt="slot.product.name" class="h-full w-full object-contain" loading="lazy" />
            </div>
            <p class="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-dental-blue">{{ slot.product.category }}</p>
            <h3 class="mt-1.5 text-lg leading-snug">{{ slot.product.name }}</h3>
          </button>

          <!-- Featured (center) card — slightly enlarged, links to the product -->
          <NuxtLink
            :key="centerProduct.slug"
            :to="`/products/${centerProduct.slug}`"
            class="surface-panel group relative z-10 flex flex-col p-5 shadow-card-hover transition duration-300 lg:scale-105"
          >
            <div class="aspect-[4/3] w-full overflow-hidden rounded-[1.4rem] bg-white">
              <img :src="productImage(centerProduct)" :alt="centerProduct.name" class="h-full w-full object-contain transition duration-500 group-hover:scale-105" />
            </div>
            <p class="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-dental-blue">{{ centerProduct.category }}</p>
            <h3 class="mt-2 font-heading text-2xl leading-tight">{{ centerProduct.name }}</h3>
            <div class="mt-4 flex items-center justify-between">
              <p class="text-xs font-bold uppercase tracking-[0.16em] text-dental-blue-dark">Contact for pricing</p>
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(19,54,74,0.16)] text-dental-blue-dark transition duration-300 group-hover:translate-x-1">→</span>
            </div>
          </NuxtLink>

          <!-- Right previews (outer shows on lg only) — promote to featured on click -->
          <button
            v-for="slot in rightSlots"
            :key="`right-${slot.offset}-${slot.product.slug}`"
            type="button"
            class="surface-panel group flex-col self-center p-4 text-left opacity-75 transition duration-300 hover:-translate-y-1 hover:opacity-100"
            :class="slot.visibility"
            :aria-label="`Feature ${slot.product.name}`"
            @click="rotateFeatured(slot.offset)"
          >
            <div class="aspect-[4/3] w-full overflow-hidden rounded-[1.2rem] bg-white">
              <img :src="productImage(slot.product)" :alt="slot.product.name" class="h-full w-full object-contain" loading="lazy" />
            </div>
            <p class="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-dental-blue">{{ slot.product.category }}</p>
            <h3 class="mt-1.5 text-lg leading-snug">{{ slot.product.name }}</h3>
          </button>
        </div>

        <!-- Prev / next controls -->
        <template v-if="hasSideProducts">
          <button
            type="button"
            class="absolute left-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(19,54,74,0.16)] bg-white/90 text-2xl text-dental-blue-dark shadow-card backdrop-blur transition duration-300 hover:bg-dental-blue-dark hover:text-white sm:left-2"
            aria-label="Show previous featured product"
            @click="rotateFeatured(-1)"
          >‹</button>
          <button
            type="button"
            class="absolute right-1 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(19,54,74,0.16)] bg-white/90 text-2xl text-dental-blue-dark shadow-card backdrop-blur transition duration-300 hover:bg-dental-blue-dark hover:text-white sm:right-2"
            aria-label="Show next featured product"
            @click="rotateFeatured(1)"
          >›</button>
        </template>
      </div>
    </section>

    <section class="pt-10 sm:pt-12 lg:pt-14">
      <div class="shell">
        <div class="mb-8 max-w-2xl mobile-parallax scroll-reveal" data-reveal-delay="0" data-depth="12">
          <p class="section-kicker">Our values</p>
          <h2 class="mt-3 font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">What our customers, employees, partners and suppliers deserve</h2>
        </div>

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="(value, index) in companyValues" :key="value.name" class="surface-panel mobile-parallax scroll-reveal p-7" :data-reveal-delay="0.06 * (index + 1)" :data-depth="14 + (index * 3)">
            <p class="font-heading text-4xl leading-none text-dental-blue">{{ String(index + 1).padStart(2, '0') }}</p>
            <h3 class="mt-5 text-3xl">{{ value.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ value.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pt-10 sm:pt-12 lg:pt-14">
      <div class="shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div class="surface-panel-dark mobile-parallax scroll-reveal p-8 sm:p-10" data-reveal-delay="0" data-depth="18">
          <p class="section-kicker !text-[#9fe0d1]">Contact pathways</p>
          <h2 class="mt-4 font-heading text-4xl leading-[0.96] tracking-[-0.04em]">Easy access to the team behind the quote, the delivery, and the service call.</h2>
          <div class="mt-8 space-y-4">
            <a v-for="channel in contactChannels" :key="channel.label" :href="channel.href" target="_blank" rel="noopener" class="block rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition duration-300 hover:bg-white/10">
              <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">{{ channel.label }}</p>
              <p class="mt-3 text-xl font-semibold">{{ channel.value }}</p>
              <p class="mt-2 text-sm leading-6 text-white/58">{{ channel.note }}</p>
            </a>
          </div>
          <NuxtLink to="/contact#contact-form" class="btn-primary mt-6 !flex !w-full !justify-center">Use contact form</NuxtLink>
        </div>

        <div class="grid gap-6">
          <div class="surface-panel p-8">
            <p class="section-kicker">Blog</p>
            <h2 class="mt-3 font-heading text-4xl">Clinical notes, fit-out thinking, and equipment guidance for practice owners.</h2>
            <div class="mt-8 grid gap-4">
              <NuxtLink v-for="(post, index) in FilteredblogPosts" :key="post.slug" :to="`/blog/${post.slug}`" class="mobile-parallax scroll-reveal rounded-[1.5rem] border border-[rgba(19,54,74,0.1)] p-5 transition duration-300 hover:bg-white/70" :data-reveal-delay="0.08 * index" :data-depth="12 + (index * 3)">
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ post.tags[0] }}</p>
                <h3 class="mt-3 text-2xl">{{ post.title }}</h3>
                <p class="mt-2 text-sm leading-7 text-dental-secondary">{{ post.summary }}</p>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useSeoMeta } from '#imports'
import heroVideo from '~/assets/main_video.mp4'
import heroPoster from '~/assets/main.webp'
import { useBlogsStore } from '~/stores/blogs'
import { usePublicProducts } from '~/composables/usePublicProducts.js'
import { sortCategories, sortProducts } from '~/composables/useCatalogOrder.js'
import { useSiteContent } from '~/composables/useSiteContent.js'
import { useProductsStore } from '~/stores/products'

const { contactChannels, loadCompanyProfile, primaryStats, siteConfig } = useSiteContent()
const { products, loadProducts } = usePublicProducts()
const productsStore = useProductsStore()
const blogsStore = useBlogsStore()
blogsStore.fetchList()

// Fetch during SSR so the featured product section is in the initial HTML
await Promise.all([loadProducts(), productsStore.fetchCatalogOrder()])

// Same category → product arrangement as /products, so "Explore the EMS range"
// scrolls through the catalog in the order set in the admin dashboard.
const orderedProducts = computed(() => {
  const map = new Map()
  for (const product of products.value) {
    if (!map.has(product.category)) map.set(product.category, [])
    map.get(product.category).push(product)
  }
  return sortCategories([...map.keys()], productsStore.categoryOrder)
    .flatMap((category) => sortProducts(map.get(category), productsStore.productOrder[category] ?? []))
})

// Featured carousel — flagship EMS product first, arrows rotate the centered card
const carouselProducts = computed(() => {
  const list = orderedProducts.value
  const heroIndex = list.findIndex((product) => product.technicalSpecs?.Brand === 'EMS')
  return heroIndex > 0 ? [...list.slice(heroIndex), ...list.slice(0, heroIndex)] : list
})
const featuredIndex = ref(0)
const wrapIndex = (index) => (index + carouselProducts.value.length) % carouselProducts.value.length
const centerProduct = computed(() => carouselProducts.value[wrapIndex(featuredIndex.value)] ?? null)
const productAt = (offset) => carouselProducts.value[wrapIndex(featuredIndex.value + offset)]
const hasSideProducts = computed(() => carouselProducts.value.length >= 3)
// ±1 previews show from md up; ±2 only on lg screens (5-up layout).
// Slots are rendered in natural DOM order around the center card.
const makeSlot = (offset, visibility) => ({ offset, visibility, product: productAt(offset) })
const leftSlots = computed(() => {
  const count = carouselProducts.value.length
  const slots = []
  if (count >= 5) slots.push(makeSlot(-2, 'hidden lg:flex'))
  if (count >= 3) slots.push(makeSlot(-1, 'hidden md:flex'))
  return slots
})
const rightSlots = computed(() => {
  const count = carouselProducts.value.length
  const slots = []
  if (count >= 3) slots.push(makeSlot(1, 'hidden md:flex'))
  if (count >= 5) slots.push(makeSlot(2, 'hidden lg:flex'))
  return slots
})
const rotateFeatured = (offset) => { featuredIndex.value = wrapIndex(featuredIndex.value + offset) }
const productImage = (product) => {
  const image = product?.images?.find((i) => i.isPrimary && i.url && !i.url.endsWith('/null'))
    ?? product?.images?.find((i) => i.url && !i.url.endsWith('/null'))
  return image?.url ?? '/logo.svg'
}
const pageRoot = ref(null)
const heroPanel = ref(null)

let revealObserver
let scrollFrame = 0
let parallaxNodes = []

const setHeroProgress = () => {
  if (!process.client || !heroPanel.value) return

  const rect = heroPanel.value.getBoundingClientRect()
  const viewportHeight = window.innerHeight || 1
  const travel = Math.max(Math.min((viewportHeight - rect.top) / (viewportHeight + rect.height), 1), 0)
  const offset = Math.round((travel - 0.5) * 28)

  heroPanel.value.style.setProperty('--hero-shift', `${offset}px`)
  heroPanel.value.style.setProperty('--hero-glow', `${travel.toFixed(3)}`)
}

const setMobileParallax = () => {
  if (!process.client || !parallaxNodes.length) return

  const isMobile = window.innerWidth < 768

  parallaxNodes.forEach((node) => {
    if (!isMobile) {
      node.style.setProperty('--parallax-y', '0px')
      return
    }

    const rect = node.getBoundingClientRect()
    const viewportHeight = window.innerHeight || 1
    const elementCenter = rect.top + (rect.height / 2)
    const distanceFromCenter = (viewportHeight * 0.58) - elementCenter
    const progress = distanceFromCenter / viewportHeight
    const depth = Number(node.dataset.depth ?? 16)
    const yShift = Math.max(Math.min(progress * depth, depth), -depth)

    node.style.setProperty('--parallax-y', `${yShift.toFixed(2)}px`)
  })
}

const onScroll = () => {
  if (scrollFrame) return

  scrollFrame = window.requestAnimationFrame(() => {
    setHeroProgress()
    setMobileParallax()
    scrollFrame = 0
  })
}

const reasons = [
  {
    label: 'Swiss quality',
    title: 'Premium Swiss-made EMS solutions',
    copy: 'Original EMS equipment, instruments, and consumables — sourced directly as the Authorised Representative of EMS Dental in Malaysia.',
  },
  {
    label: 'Expertise',
    title: 'Expert clinical & technical support',
    copy: 'Specification guidance, installation planning, and responsive technical service from a team that knows the systems inside out.',
  },
  {
    label: 'GBT',
    title: 'Guided Biofilm Therapy implementation',
    copy: 'Hands-on help adopting the GBT protocol so your team applies it confidently from the very first appointment.',
  },
  {
    label: 'Training',
    title: 'Comprehensive training & education',
    copy: 'Structured clinical training for dentists, hygienists, and assistants — at handover and as your team grows.',
  },
  {
    label: 'Service',
    title: 'Reliable after-sales service',
    copy: 'Preventive maintenance, genuine parts, and priority servicing that keep your equipment performing like day one.',
  },
  {
    label: 'Partnership',
    title: 'A long-term partner for practice growth',
    copy: 'An ongoing relationship focused on your practice\'s clinical outcomes, efficiency, and patient experience.',
  },
];

const companyValues = [
  { name: 'Respect', copy: 'We treat every customer, colleague, and partner with dignity and fairness.' },
  { name: 'Excellence', copy: 'We hold our products and service to the highest clinical and professional standards.' },
  { name: 'Customer focus', copy: 'Every decision starts with what is best for the clinics and patients we serve.' },
  { name: 'Openness', copy: 'We communicate honestly and transparently in every relationship.' },
  { name: 'Passion', copy: 'We care deeply about dentistry and the outcomes that good equipment makes possible.' },
  { name: 'Sustainability', copy: 'We build lasting partnerships and responsible practices for the long term.' },
]

const FilteredblogPosts = computed(() => {
  return blogsStore.list.slice(0, 3)
})

onMounted(() => {
  loadCompanyProfile()
  if (!process.client || !pageRoot.value) return

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const revealNodes = pageRoot.value.querySelectorAll('.scroll-reveal')
  parallaxNodes = [...pageRoot.value.querySelectorAll('.mobile-parallax')]

  revealNodes.forEach((node) => {
    const element = node
    const delay = element.dataset.revealDelay ?? '0'
    element.style.setProperty('--reveal-delay', `${delay}s`)
  })

  if (prefersReducedMotion) {
    revealNodes.forEach((node) => node.classList.add('is-visible'))
    return
  }

  // Reveal on load anything within the first viewport-and-a-quarter, so the hero and
  // the section beneath it come in together and the next section is already painted
  // before it is scrolled to. The observer's 0.18 threshold would otherwise leave a
  // section sitting at opacity 0 until it is well inside the viewport.
  const REVEAL_LOOKAHEAD = 1.25
  const deferred = []

  revealNodes.forEach((node) => {
    if (node.getBoundingClientRect().top < window.innerHeight * REVEAL_LOOKAHEAD) {
      node.classList.add('is-visible')
    } else {
      deferred.push(node)
    }
  })

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver?.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.18,
      rootMargin: '0px 0px -8% 0px',
    },
  )

  deferred.forEach((node) => revealObserver?.observe(node))

  setHeroProgress()
  setMobileParallax()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onUnmounted(() => {
  revealObserver?.disconnect()
  if (process.client) {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (scrollFrame) {
      window.cancelAnimationFrame(scrollFrame)
    }
  }
})

const BASE = 'https://wiseheritage.com.my'

// Kept byte-identical to the opening hero paragraph so the same sentence appears
// whether Google uses the meta or pulls from the page. Sized by PIXEL width (~857px
// against a ~920px desktop budget), not character count — the all-caps product names
// are far wider per character than lowercase text.
const HOME_DESC = 'Wise Heritage brings EMS AIRFLOW®, PIEZON® and Guided Biofilm Therapy (GBT) prophylaxis systems to dental practices in Malaysia.'

// Full homepage title, used verbatim for <title>, og:title, and twitter:title.
// Leading with the legal name gives Google no reason to prepend the site name
// (it previously rendered as "Wise Heritage: EMS Dental Equipment Distributor Malaysia").
// Kept ≤ 60 chars so it is not truncated in results.
const HOME_TITLE = 'Wise Heritage: Authorised Representative of EMS Dental MY'

useSeoMeta({
  title: HOME_TITLE,
  description: HOME_DESC,
  ogTitle: HOME_TITLE,
  ogDescription: HOME_DESC,
  ogUrl: BASE,
  ogType: 'website',
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: HOME_TITLE,
  twitterDescription: HOME_DESC,
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  // The homepage supplies its own complete title, so opt out of the global
  // '%s | Wise Heritage' template in nuxt.config.ts rather than doubling the brand.
  titleTemplate: null,
  link: [{ rel: 'canonical', href: BASE }],
})
</script>

<style scoped>
.hero-panel {
  --hero-shift: 0px;
  --hero-glow: 0.5;
}

.hero-ambient {
  transform: translate3d(0, calc(var(--hero-shift) * -0.35), 0) scale(1.02);
  opacity: calc(0.78 + (var(--hero-glow) * 0.22));
  transition: transform 0.45s ease-out, opacity 0.45s ease-out;
  will-change: transform, opacity;
}

.hero-media-stack {
  transform: translate3d(0, calc(var(--hero-shift) * 0.55), 0);
  transition: transform 0.45s ease-out;
  will-change: transform;
}

.hero-media-shell {
  box-shadow: 0 24px 60px rgba(10, 33, 49, 0.14);
}

.hero-video-frame {
  transform: translate3d(0, calc(var(--hero-shift) * -0.2), 0);
  transition: transform 0.45s ease-out;
  will-change: transform;
}

.hero-video {
  transform: scale(1.045);
}

.scroll-reveal {
  opacity: 0;
  transform: translate3d(0, 26px, 0) scale(0.985);
  transition:
    opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0s),
    transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) var(--reveal-delay, 0s),
    box-shadow 0.35s ease;
  will-change: transform, opacity;
}

.scroll-reveal.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0) scale(1);
}

.mobile-parallax {
  --parallax-y: 0px;
}

@media (max-width: 1023px) {
  .hero-panel {
    overflow: clip;
  }

  .hero-media-stack {
    transform: translate3d(0, calc(var(--hero-shift) * 0.75), 0);
  }

  .hero-video-frame {
    transform: translate3d(0, calc(var(--hero-shift) * -0.3), 0);
  }
}

@media (max-width: 767px) {
  .mobile-parallax {
    transform: translate3d(0, var(--parallax-y), 0);
    transition:
      transform 0.42s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.35s ease,
      opacity 0.35s ease;
    will-change: transform;
  }

  .mobile-parallax.scroll-reveal {
    transform:
      translate3d(0, calc(var(--parallax-y) + 26px), 0)
      scale(0.985);
  }

  .mobile-parallax.scroll-reveal.is-visible {
    transform:
      translate3d(0, var(--parallax-y), 0)
      scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-ambient,
  .hero-media-stack,
  .hero-video-frame,
  .scroll-reveal,
  .mobile-parallax {
    opacity: 1;
    transform: none;
    transition: none;
  }
}
</style>
