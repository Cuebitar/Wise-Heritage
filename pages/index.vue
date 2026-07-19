<template>
  <div ref="pageRoot" class="pb-10 sm:pb-12 lg:pb-14">
    <section class="shell pt-6 lg:pt-8">
      <div ref="heroPanel" class="surface-panel-dark hero-panel relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8 lg:min-h-[calc(100svh-8.5rem)] lg:px-10 lg:py-8">
        <div class="hero-ambient absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(159,224,209,0.16),transparent_22%),radial-gradient(circle_at_85%_18%,rgba(207,166,109,0.18),transparent_22%)]"></div>
        <div class="hero-grid relative items-start lg:h-full lg:items-stretch">
          <div class="flex h-full flex-col justify-between">
            <div>
              <span class="eyebrow stagger-in text-xs sm:text-sm">Sole distributor for EMS Dental in Malaysia</span>
              <h1 class="mt-4 max-w-3xl font-heading text-4xl leading-[1.02] tracking-[-0.04em] text-balance text-shadow-soft stagger-in animate-delay-100 sm:text-5xl">
                Malaysia's dedicated EMS Dental clinic product distributor — precision prophylaxis and operatory systems.
              </h1>
              <p class="mt-4 max-w-xl text-base leading-7 text-white/74 stagger-in animate-delay-200">
                Wise Heritage curates EMS-led prophylaxis systems and technical support so practices can move from shortlist to deployment with clarity.
              </p>
              <div class="mt-5 flex flex-col gap-3 sm:flex-row stagger-in animate-delay-300">
                <NuxtLink to="/products" class="btn-primary">Explore Catalog</NuxtLink>
                <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-secondary !text-white !border-white/15 !bg-white/10">Ask on WhatsApp</a>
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
                  <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">EMS AIRFLOW</p>
                  <p class="mt-2 text-sm text-white/60">A guided prophylaxis system designed for efficient biofilm management, stain removal, and a more comfortable hygiene workflow.</p>
                </div>
              </div>

              <div class="hero-video-frame mt-4 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[rgba(7,21,31,0.9)] lg:mt-3">
                <video
                  :src="heroVideo"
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
                <h2 class="mt-3 font-heading text-[1.5rem] leading-[1.02]">AIRFLOW platforms and scaler systems.</h2>
              </div>

              <div class="mobile-parallax scroll-reveal rounded-[1.6rem] border border-white/10 bg-white/6 p-4" data-reveal-delay="0.08" data-depth="20">
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#cfa66d]">Coverage</p>
                <h2 class="mt-3 font-heading text-[1.5rem] leading-[1.02]">Supporting clinics across Peninsular and East Malaysia.</h2>
              </div>

              <div class="mobile-parallax scroll-reveal rounded-[1.6rem] border border-white/10 bg-white/6 p-4" data-reveal-delay="0.16" data-depth="24">
                <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">After-sales</p>
                <h2 class="mt-3 font-heading text-[1.5rem] leading-[1.02]">24-hour priority technical response for servicing.</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="pt-10 sm:pt-12 lg:pt-14">
      <div class="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div class="mobile-parallax scroll-reveal" data-reveal-delay="0" data-depth="12">
          <p class="section-kicker">Why practices start here</p>
          <h2 class="mt-4 max-w-xl font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">A quieter, more premium route from shortlist to clinical launch.</h2>
        </div>
        <div class="editorial-grid">
          <div v-for="(reason, index) in reasons" :key="reason.title" class="surface-panel mobile-parallax scroll-reveal p-6" :data-reveal-delay="0.08 * (index + 1)" :data-depth="14 + (index * 4)">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ reason.label }}</p>
            <h3 class="mt-5 font-heading text-3xl leading-[1.05]">{{ reason.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ reason.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <section v-if="featuredHero" class="pt-10 sm:pt-12 lg:pt-14">
      <div class="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <NuxtLink
          :to="`/products/${featuredHero.slug}`"
          class="surface-panel-dark mobile-parallax scroll-reveal group relative overflow-hidden p-8 sm:p-10"
          data-reveal-delay="0"
          data-depth="18"
        >
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Featured system</p>
          <h2 class="mt-4 max-w-lg font-heading text-5xl leading-[0.94]">{{ featuredHero.name }}</h2>
          <p class="mt-4 max-w-md text-sm leading-7 text-white/70">{{ featuredHero.shortDescription }}</p>
          <div class="mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-white/80">
            View product
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition duration-300 group-hover:translate-x-1">→</span>
          </div>
        </NuxtLink>

        <div class="grid gap-6 sm:grid-cols-2">
          <NuxtLink
            v-for="(item, index) in featureGrid"
            :key="item.slug"
            :to="`/products/${item.slug}`"
            class="surface-panel mobile-parallax scroll-reveal group p-6 transition duration-300 hover:-translate-y-1"
            :data-reveal-delay="0.08 * (index + 1)"
            :data-depth="14 + (index * 3)"
          >
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ item.category }}</p>
            <h3 class="mt-6 text-3xl">{{ item.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ item.shortDescription }}</p>
            <p class="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">Contact for pricing</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="pt-10 sm:pt-12 lg:pt-14">
      <div class="shell">
        <div class="mb-8 max-w-2xl mobile-parallax scroll-reveal" data-reveal-delay="0" data-depth="12">
          <p class="section-kicker">Our values</p>
          <h2 class="mt-3 font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">What our customers, employees, partners and suppliers deserve.</h2>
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
import { blogPosts } from '~/data/blog'
import { usePublicProducts } from '~/composables/usePublicProducts.js'
import { useSiteContent } from '~/composables/useSiteContent.js'

const { contactChannels, loadCompanyProfile, primaryStats, siteConfig } = useSiteContent()
const { products, loadProducts } = usePublicProducts()

// Fetch during SSR so the featured product section is in the initial HTML
await loadProducts()

const featuredHero = computed(() => products.value.find((product) => product.technicalSpecs.Brand === 'EMS') ?? products.value[0] ?? null)
const featureGrid = computed(() => products.value.filter((product) => product.slug !== featuredHero.value?.slug).slice(0, 3))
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
    label: 'Partnership',
    title: 'Support for the life of the system',
    copy: 'Preventive maintenance, priority technical response, and upgrade guidance keep equipment performing well long after the initial handover.',
  },
  {
    label: 'Coverage',
    title: 'End-to-end from specification to service',
    copy: 'We handle sourcing, delivery logistics, and after-sales coordination so practices have one reliable contact at every stage.',
  },
  {
    label: 'Showcase',
    title: 'Real clinics using EMS, visible online',
    copy: 'Browse our website and social channels to see practices already running EMS equipment — documented installations, practitioner recommendations, and real patient environments that build confidence before you commit.',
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
  return blogPosts.slice(0, 3)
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

  revealNodes.forEach((node) => revealObserver?.observe(node))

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

const HOME_DESC = 'Wise Heritage is Malaysia\'s authorised EMS dental equipment distributor — AIRFLOW® air polishing systems, PIEZON® ultrasonic scalers, Guided Biofilm Therapy (GBT) teeth cleaning equipment, and prophylaxis accessories for dental clinics nationwide.'

useSeoMeta({
  title: 'EMS Dental Equipment Distributor Malaysia — AIRFLOW® & PIEZON®',
  description: () => siteConfig.value.description || HOME_DESC,
  ogTitle: 'Wise Heritage | EMS Dental Equipment Distributor Malaysia — AIRFLOW® & PIEZON®',
  ogDescription: () => siteConfig.value.description || HOME_DESC,
  ogUrl: BASE,
  ogType: 'website',
  ogImage: `${BASE}/og-image.png`,
  twitterTitle: 'Wise Heritage | Authorised EMS Dental Equipment Distributor Malaysia',
  twitterDescription: () => siteConfig.value.description || HOME_DESC,
  twitterImage: `${BASE}/og-image.png`,
})

useHead({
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
