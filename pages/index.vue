<template>
  <div class="bg-[#f4f7fb] text-dental-text">
    <section
      ref="heroSection"
      class="relative -mt-20 overflow-hidden bg-white pt-20"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
    >
      <div class="absolute inset-0 z-0 overflow-hidden">
        <img
          ref="heroBg"
          src="~/assets/main.webp"
          alt="Hero Background"
          class="h-full w-full object-cover object-center will-change-transform blur-sm sm:blur-none"
          :style="bgStyle"
        />
      </div>
      <div class="absolute inset-0 z-0 bg-white/70 sm:bg-white/30"></div>
      <div class="absolute inset-0 z-0 hidden sm:block bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.9),_rgba(255,255,255,0.4)_70%,_transparent_75%,_rgba(212,225,236,0.3)_100%)]"></div>
      <div class="absolute inset-y-0 right-0 z-0 hidden w-full bg-[linear-gradient(180deg,rgba(241,245,249,0.4),rgba(220,230,238,0.6))] lg:block"></div>

      <div class="relative z-10 mx-auto grid min-h-[calc(100vh)] max-w-7xl gap-14 px-4 pb-28 pt-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:pt-20">
        <div class="flex max-w-2xl flex-col justify-center">
          <span class="mt-4 mb-7 inline-flex w-fit items-center rounded-full border border-[#bfd7ea] bg-[#edf6fd] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-dental-blue-dark shadow-[0_4px_14px_rgba(0,0,0,0.05)]">
            Official EMS Dental Distributor
          </span>
          <h1 class="max-w-xl text-5xl font-semibold leading-[0.96] tracking-[-0.04em] text-[#111827] sm:text-6xl lg:text-[4.6rem]">
            Equipping the Future of
            <span class="font-heading italic text-dental-blue-dark"> Dentistry</span>
          </h1>
          <p class="mt-6 max-w-lg text-lg leading-8 text-dental-secondary">
            Precision-engineered equipment curated for modern dental excellence. As an official EMS Dental distributor in Malaysia, we connect clinics with proven prophylaxis technology, training, and dependable after-sales support.
          </p>
          <div class="mt-10 flex flex-wrap gap-4">
            <NuxtLink to="/products" class="inline-flex items-center gap-2 rounded-xl bg-dental-blue-dark px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_35px_rgba(0,83,138,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#00446f]">
              Explore Products
              <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-4-4 4 4-4 4" />
              </svg>
            </NuxtLink>
            <NuxtLink to="/services" class="inline-flex items-center rounded-xl border border-[#d5dee8] bg-white/80 px-6 py-3.5 text-sm font-semibold text-[#334155] shadow-sm backdrop-blur-sm transition duration-200 hover:border-[#b4c5d6] hover:bg-white">
              Technical Specs
            </NuxtLink>
          </div>
        </div>
      </div>

      <div class="absolute bottom-0 left-0 right-0 z-10 w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" class="h-16 w-full">
          <path d="M0 80H1440V40C1200 0 960 80 720 40C480 0 240 80 0 40V80Z" fill="white"/>
        </svg>
      </div>
    </section>

    <section class="bg-white py-10">
      <div class="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div class="max-w-xs">
          <p class="text-xl font-semibold tracking-[-0.03em] text-[#111827]">Trusted by 500+ Practices</p>
          <p class="mt-2 text-sm leading-6 text-dental-secondary">Leading clinics across the continent rely on our curated inventory.</p>
        </div>
        <div class="grid flex-1 grid-cols-2 gap-x-8 gap-y-4 text-sm font-medium uppercase tracking-[0.22em] text-[#7b8794] sm:grid-cols-5 sm:text-base overflow-auto ">
          <span v-for="brand in trustedBrands" :key="brand" class="text-center">{{ brand }}</span>
        </div>
      </div>
    </section>

    <section class="bg-[#eef3f8] py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-12 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 class="text-3xl font-semibold tracking-[-0.04em] text-[#111827] sm:text-4xl">Our Product</h2>
            <p class="mt-4 max-w-xl text-base leading-7 text-dental-secondary">
              Every piece of equipment in our catalog is rigorously tested for precision, durability, and ergonomic excellence.
            </p>
          </div>
          <NuxtLink to="/products" class="inline-flex items-center gap-2 text-sm font-semibold text-dental-blue-dark transition hover:text-[#003b61]">
            View Full Product Listing
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-4-4 4 4-4 4" />
            </svg>
          </NuxtLink>
        </div>

        <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <NuxtLink
            :to="`/products/${featuredCollection.primary.id}`"
            class="group relative overflow-hidden rounded-[1.9rem] bg-[linear-gradient(145deg,#9f968a_0%,#e9e1d7_46%,#f8fafc_100%)] p-6 text-white shadow-[0_28px_70px_rgba(100,116,139,0.2)]"
          >
            <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,23,42,0.08),rgba(15,23,42,0.52))]"></div>
            <div class="absolute bottom-0 left-0 right-0 flex items-end justify-center gap-3 px-8">
              <div v-for="chair in 3" :key="chair" class="relative h-56 w-24 rounded-t-[1.25rem] rounded-b-md bg-[linear-gradient(180deg,#d2b48c_0%,#8f6a40_100%)] shadow-[0_12px_32px_rgba(68,64,60,0.28)]">
                <div class="absolute left-2 right-2 top-4 h-16 rounded-md border border-[#ebd9bb]/60 bg-[linear-gradient(180deg,#efdcb5_0%,#d7b07a_100%)]"></div>
                <div class="absolute bottom-0 left-5 h-20 w-1 rounded-full bg-[#6d4f2f]"></div>
                <div class="absolute bottom-0 right-5 h-20 w-1 rounded-full bg-[#6d4f2f]"></div>
              </div>
            </div>
            <div class="relative flex h-full min-h-[25rem] flex-col justify-end">
              <span class="inline-flex w-fit rounded-full bg-[#7b4a1d] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#fff7ed]">
                Core Infrastructure
              </span>
              <h3 class="mt-4 text-3xl font-semibold tracking-[-0.03em]">{{ featuredCollection.primary.name }}</h3>
              <p class="mt-3 max-w-sm text-sm leading-6 text-white/78">{{ featuredCollection.primary.description }}</p>
              <div class="mt-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 transition duration-200 group-hover:translate-x-1 group-hover:bg-white/20">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-4-4 4 4-4 4" />
                </svg>
              </div>
            </div>
          </NuxtLink>

          <div class="grid gap-4 sm:grid-cols-2">
            <NuxtLink
              :to="`/products/${featuredCollection.imaging.id}`"
              class="group relative overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_center,_#3bd8df_0%,_#167fa8_42%,_#0f3b7c_100%)] p-6 text-white shadow-[0_24px_55px_rgba(15,59,124,0.28)] sm:col-span-2"
            >
              <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.2),_transparent_55%)]"></div>
              <div class="relative">
                <p class="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Discover Imaging</p>
                <h3 class="mt-16 text-2xl font-semibold tracking-[-0.03em]">{{ featuredCollection.imaging.name }}</h3>
                <p class="mt-2 max-w-sm text-sm leading-6 text-white/75">{{ featuredCollection.imaging.description }}</p>
              </div>
            </NuxtLink>

            <NuxtLink
              :to="`/products/${featuredCollection.sterilization.id}`"
              class="rounded-[1.5rem] bg-white p-5 shadow-[0_18px_45px_rgba(148,163,184,0.16)] transition duration-200 hover:-translate-y-1"
            >
              <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eef5ff] text-dental-blue-dark">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 3v6m6-6v6M8 9h8m-9 4h10l-1 7H8l-1-7Z" />
                </svg>
              </div>
              <h3 class="mt-8 text-xl font-semibold tracking-[-0.02em] text-[#111827]">{{ featuredCollection.sterilization.name }}</h3>
              <p class="mt-2 text-sm leading-6 text-dental-secondary">{{ featuredCollection.sterilization.description }}</p>
            </NuxtLink>

            <NuxtLink
              :to="`/products/${featuredCollection.handpieces.id}`"
              class="rounded-[1.5rem] bg-dental-blue-dark p-5 text-white shadow-[0_24px_50px_rgba(0,83,138,0.24)] transition duration-200 hover:-translate-y-1"
            >
              <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 7 7 14m0 0 2 2m-2-2-2-2m9-5 3 3m-1 7-3-3m-8 5 5-5" />
                </svg>
              </div>
              <h3 class="mt-8 text-xl font-semibold tracking-[-0.02em]">{{ featuredCollection.handpieces.name }}</h3>
              <p class="mt-2 text-sm leading-6 text-white/78">{{ featuredCollection.handpieces.description }}</p>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-white py-16">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
        <div v-for="service in servicePillars" :key="service.title" class="rounded-[1.5rem] bg-[#f8fbfd] p-6">
          <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e8f1fb] text-dental-blue-dark">
            <component :is="service.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-5 text-lg font-semibold text-[#111827]">{{ service.title }}</h3>
          <p class="mt-3 text-sm leading-6 text-dental-secondary">{{ service.copy }}</p>
        </div>
      </div>
    </section>

    <section class="bg-[linear-gradient(180deg,#eef4f8_0%,#e8f0f5_100%)] py-20">
      <div class="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-white shadow-[0_35px_80px_rgba(15,23,42,0.12)] lg:grid-cols-[0.95fr_1.05fr]">
        <div class="bg-dental-blue-dark px-8 py-12 text-white sm:px-10 lg:px-12">
          <p class="text-sm font-semibold uppercase tracking-[0.24em] text-white/60">Request Consultation</p>
          <h2 class="mt-4 max-w-sm text-4xl font-semibold leading-tight tracking-[-0.04em]">Ready to Upgrade Your Clinic?</h2>
          <p class="mt-5 max-w-md text-base leading-7 text-white/78">
            Speak with a curation specialist to build a custom equipment package tailored to your practice size and clinical goals.
          </p>

          <div class="mt-10 space-y-5">
            <div class="flex items-start gap-3">
              <div class="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 0 1 2-2h2.28a2 2 0 0 1 1.97 1.658l.478 2.87a2 2 0 0 1-.576 1.77l-1.516 1.516a16 16 0 0 0 6.364 6.364l1.516-1.516a2 2 0 0 1 1.77-.576l2.87.478A2 2 0 0 1 21 16.72V19a2 2 0 0 1-2 2h-1C9.716 21 3 14.284 3 6V5Z" />
                </svg>
              </div>
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Phone Support</p>
                <a href="tel:+60312345678" class="mt-1 block text-lg font-semibold text-white">+603 1234 5678</a>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="mt-1 flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16v12H4z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="m4 7 8 6 8-6" />
                </svg>
              </div>
              <div>
                <p class="text-xs font-semibold uppercase tracking-[0.2em] text-white/55">Email Inquiries</p>
                <a href="mailto:info@dentapro.com.my" class="mt-1 block text-lg font-semibold text-white">info@dentapro.com.my</a>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-[#f8fafc] px-8 py-10 sm:px-10 lg:px-12">
          <form class="grid gap-4 sm:grid-cols-2">
            <label class="block">
              <span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748b]">Full Name</span>
              <input type="text" placeholder="John Doe" class="w-full rounded-xl border border-[#dbe4ec] bg-white px-4 py-3 text-sm text-dental-text outline-none transition focus:border-dental-blue-dark focus:ring-2 focus:ring-dental-blue-dark/10" />
            </label>
            <label class="block">
              <span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748b]">Practice Name</span>
              <input type="text" placeholder="Advanced Smiles" class="w-full rounded-xl border border-[#dbe4ec] bg-white px-4 py-3 text-sm text-dental-text outline-none transition focus:border-dental-blue-dark focus:ring-2 focus:ring-dental-blue-dark/10" />
            </label>
            <label class="block sm:col-span-2">
              <span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748b]">Email Address</span>
              <input type="email" placeholder="john@example.com" class="w-full rounded-xl border border-[#dbe4ec] bg-white px-4 py-3 text-sm text-dental-text outline-none transition focus:border-dental-blue-dark focus:ring-2 focus:ring-dental-blue-dark/10" />
            </label>
            <label class="block sm:col-span-2">
              <span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748b]">Equipment Interest</span>
              <select class="w-full rounded-xl border border-[#dbe4ec] bg-white px-4 py-3 text-sm text-dental-text outline-none transition focus:border-dental-blue-dark focus:ring-2 focus:ring-dental-blue-dark/10">
                <option>Select Category</option>
                <option v-for="option in inquiryOptions" :key="option">{{ option }}</option>
              </select>
            </label>
            <label class="block sm:col-span-2">
              <span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.18em] text-[#64748b]">Message</span>
              <textarea rows="5" placeholder="How can we help you?" class="w-full rounded-xl border border-[#dbe4ec] bg-white px-4 py-3 text-sm text-dental-text outline-none transition focus:border-dental-blue-dark focus:ring-2 focus:ring-dental-blue-dark/10"></textarea>
            </label>
            <div class="sm:col-span-2">
              <NuxtLink to="/contact" class="inline-flex w-full items-center justify-center rounded-xl bg-dental-blue-dark px-6 py-3.5 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(0,83,138,0.16)] transition duration-200 hover:bg-[#00446f]">
                Request Professional Quote
              </NuxtLink>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { products } from '~/data/products.js'

// --- Hero background effects ---
const heroSection = ref(null)
const heroBg = ref(null)

// Hover zoom
const isHovered = ref(false)

// Scroll parallax
const scrollY = ref(0)
function onScroll() {
  if (!heroSection.value) return
  const rect = heroSection.value.getBoundingClientRect()
  if (rect.bottom > 0 && rect.top < window.innerHeight) {
    scrollY.value = -rect.top * 0.3
  }
}

const bgStyle = computed(() => ({
  transform: `translateY(${scrollY.value}px) scale(${isHovered.value ? 1.12 : 1.0})`,
  transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
}))

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const heroHighlights = [
  {
    eyebrow: 'Curated Systems',
    title: 'Practice-ready technology',
    copy: 'From imaging suites to chairside delivery, every recommendation is mapped to workflow, throughput, and patient comfort.',
  },
  {
    eyebrow: 'Support Included',
    title: 'Installation to aftercare',
    copy: 'Authorized deployment, technical calibration, and responsive service keep your operatory running without interruption.',
  },
]

const trustedBrands = ['EMS', 'NSK', 'W&H', 'PLANMECA', 'VATECH']

const featuredCollection = {
  primary: {
    ...products.find((product) => product.category === 'Dental Chairs'),
    description: 'Unified comfort meeting clinical precision in seating solutions.',
  },
  imaging: {
    ...products.find((product) => product.category === 'X-Ray & Imaging'),
    name: 'Imaging Systems',
    description: 'Ultra HD digital radiography and 3D scanning.',
  },
  sterilization: {
    ...products.find((product) => product.category === 'Sterilization'),
    name: 'Sterilization',
    description: 'A-class evacuation systems for absolute clinical safety.',
  },
  handpieces: {
    ...products.find((product) => product.category === 'Handpieces'),
    name: 'Handpieces',
    description: 'High-speed precision turbine instruments.',
  },
}

const inquiryOptions = [
  'Dental Chairs',
  'Imaging Systems',
  'Sterilization',
  'Handpieces',
  'Complete Clinic Setup',
]

const ShieldIcon = {
  template: `
    <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 3 5 6v5c0 5 3.5 8.5 7 10 3.5-1.5 7-5 7-10V6l-7-3Z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="m9.5 12 1.7 1.7L14.8 10" />
    </svg>
  `,
}

const SupportIcon = {
  template: `
    <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 13a8 8 0 1 1 16 0" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M4 13v3a2 2 0 0 0 2 2h1v-5H6a2 2 0 0 0-2 2Zm16 0v3a2 2 0 0 1-2 2h-1v-5h1a2 2 0 0 1 2 2Z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 20v1" />
    </svg>
  `,
}

const DeliveryIcon = {
  template: `
    <svg fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M3 7h11v8H3zM14 10h3l4 3v2h-7z" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M7 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm10 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
    </svg>
  `,
}

const servicePillars = [
  {
    title: 'Official EMS Dental Distributor',
    copy: 'Trusted by clinics across Malaysia for EMS prophylaxis solutions, Guided Biofilm Therapy workflows, product guidance, and local after-sales support.',
    icon: ShieldIcon,
  },
  {
    title: 'Technical Support',
    copy: '24/7 technical concierge and on-site maintenance teams ready to keep your practice running smoothly.',
    icon: SupportIcon,
  },
  {
    title: 'Rapid Deployment',
    copy: 'Strategic warehousing ensures essential components and equipment reach your clinic within 48 hours.',
    icon: DeliveryIcon,
  },
]
</script>
