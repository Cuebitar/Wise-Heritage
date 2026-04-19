<template>
  <div>
    <!-- ============================================================
         HERO SECTION
         Compact, above-the-fold layout — fits within one viewport.
         Uses surface-panel-dark for the dark glassmorphism card.
         ============================================================ -->
    <section class="shell pt-16">
      <div class="surface-panel-dark relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
        <!-- Ambient gradient overlays -->
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(159,224,209,0.16),transparent_22%),radial-gradient(circle_at_85%_18%,rgba(207,166,109,0.18),transparent_22%)]"></div>
        <div class="hero-grid relative items-start">
          <!-- Left column: headline + CTA + stats -->
          <div class="flex h-full flex-col justify-between">
            <div>
              <span class="eyebrow stagger-in">Sole distributor for EMS dental in Malaysia</span>
              <!-- Reduced text scale: text-4xl → text-5xl on desktop for viewport fit -->
              <h1 class="mt-4 max-w-3xl font-heading text-4xl leading-[0.92] tracking-[-0.04em] text-balance text-shadow-soft stagger-in animate-delay-100 sm:text-5xl">
                The dental equipment showroom built like a clinical magazine, not a template.
              </h1>
              <p class="mt-4 max-w-xl text-base leading-7 text-white/74 stagger-in animate-delay-200">
                Wise Heritage curates EMS-led prophylaxis systems, imaging, treatment units, and technical support so practices can move from shortlist to installation with clarity.
              </p>
              <div class="mt-5 flex flex-col gap-3 sm:flex-row stagger-in animate-delay-300">
                <NuxtLink to="/products" class="btn-primary">Explore Catalog</NuxtLink>
                <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-secondary !text-white !border-white/15 !bg-white/10">Ask on WhatsApp</a>
              </div>
            </div>

            <!-- Compact stat pills -->
            <div class="mt-6 grid gap-3 sm:grid-cols-3">
              <div v-for="stat in primaryStats" :key="stat.label" class="stagger-in animate-delay-400 rounded-[1.4rem] border border-white/10 bg-white/6 px-4 py-3">
                <p class="text-2xl font-heading leading-none">{{ stat.value }}</p>
                <p class="mt-1 text-xs leading-5 text-white/68">{{ stat.label }}</p>
              </div>
            </div>
          </div>

          <!-- Right column: media showcase with video + image placeholders -->
          <div class="grid gap-4 lg:grid-rows-[minmax(0,1fr)_auto]">
            <div class="rounded-[2rem] border border-white/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4 backdrop-blur sm:p-5">
              <div class="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9fe0d1]">Product motion showcase</p>
                  <p class="mt-2 text-sm text-white/60">Use the EMS product video as the primary visual anchor.</p>
                </div>
                <div class="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white/50">
                  Video
                </div>
              </div>

              <div class="mt-4 overflow-hidden rounded-[1.6rem] border border-white/10 bg-[rgba(7,21,31,0.9)]">
                <video
                  :src="heroVideo"
                  class="aspect-[16/10] w-full object-cover"
                  autoplay
                  muted
                  loop
                  playsinline
                />
              </div>
            </div>

            <div class="grid gap-4 sm:grid-cols-3">
              <div class="rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-[#9fe0d1]">EMS focus</p>
                <h2 class="mt-4 font-heading text-2xl leading-[1.02]">AIRFLOW platforms, scaler systems, and hygiene-room planning.</h2>
              </div>

              <div class="rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-[#cfa66d]">Coverage</p>
                <h2 class="mt-4 font-heading text-2xl leading-[1.02]">Supporting clinics across Peninsular and East Malaysia.</h2>
              </div>

              <div class="rounded-[1.6rem] border border-white/10 bg-white/6 p-5">
                <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-[#9fe0d1]">After-sales</p>
                <h2 class="mt-4 font-heading text-2xl leading-[1.02]">24-hour priority technical response for service-critical systems.</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         WHY US SECTION
         Three editorial reason cards in a responsive grid.
         ============================================================ -->
    <section class="section-pad">
      <div class="shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p class="section-kicker">Why practices start here</p>
          <!-- Upgraded heading: font-heading + larger size for more visual weight -->
          <h2 class="mt-4 max-w-xl font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">A quieter, more premium route from shortlist to clinical launch.</h2>
        </div>
        <div class="editorial-grid">
          <div v-for="reason in reasons" :key="reason.title" class="surface-panel p-6">
            <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ reason.label }}</p>
            <h3 class="mt-5 font-heading text-3xl leading-[1.05]">{{ reason.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ reason.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-pad">
      <div class="shell grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <NuxtLink
          :to="`/products/${featuredHero.id}`"
          class="surface-panel-dark group relative overflow-hidden p-8 sm:p-10"
        >
          <p class="text-[10px] font-bold uppercase tracking-[0.32em] text-[#9fe0d1]">Featured system</p>
          <h2 class="mt-4 max-w-lg font-heading text-5xl leading-[0.94]">{{ featuredHero.name }}</h2>
          <p class="mt-4 max-w-md text-sm leading-7 text-white/70">{{ featuredHero.description }}</p>
          <div class="mt-8 inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.18em] text-white/80">
            View product
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition duration-300 group-hover:translate-x-1">→</span>
          </div>
        </NuxtLink>

        <div class="grid gap-6 sm:grid-cols-2">
          <NuxtLink
            v-for="item in featureGrid"
            :key="item.id"
            :to="`/products/${item.id}`"
            class="surface-panel group p-6 transition duration-300 hover:-translate-y-1"
          >
            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-dental-blue">{{ item.category }}</p>
            <h3 class="mt-6 text-3xl">{{ item.name }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ item.description }}</p>
            <p class="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-dark">{{ item.price }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ============================================================
         SERVICES SECTION
         Three service pillar cards with a link to the services page.
         ============================================================ -->
    <section class="section-pad">
      <div class="shell">
        <div class="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p class="section-kicker">Service architecture</p>
            <!-- Prominent section heading -->
            <h2 class="mt-3 max-w-2xl font-heading text-5xl leading-[0.92] tracking-[-0.04em] sm:text-6xl">Specification, installation, and maintenance designed as one experience.</h2>
          </div>
          <NuxtLink to="/services" class="line-link">See service scope →</NuxtLink>
        </div>

        <div class="grid gap-6 lg:grid-cols-3">
          <div v-for="pillar in servicePillars" :key="pillar.title" class="surface-panel p-7">
            <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-dental-blue">{{ pillar.label }}</p>
            <h3 class="mt-5 text-3xl">{{ pillar.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-dental-secondary">{{ pillar.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         CONTACT + JOURNAL SECTION
         Side-by-side layout: contact channels and blog posts.
         ============================================================ -->
    <section class="section-pad">
      <div class="shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div class="surface-panel-dark p-8 sm:p-10">
          <p class="section-kicker !text-[#9fe0d1]">Contact pathways</p>
          <!-- Large display heading for strong visual hierarchy -->
          <h2 class="mt-4 font-heading text-5xl leading-[0.96] tracking-[-0.04em]">Easy access to the team behind the quote, the install, and the service call.</h2>
          <div class="mt-8 space-y-4">
            <a v-for="channel in contactChannels" :key="channel.label" :href="channel.href" target="_blank" rel="noopener" class="block rounded-[1.5rem] border border-white/10 bg-white/5 p-5 transition duration-300 hover:bg-white/10">
              <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-[#9fe0d1]">{{ channel.label }}</p>
              <p class="mt-3 text-xl font-semibold">{{ channel.value }}</p>
              <p class="mt-2 text-sm leading-6 text-white/58">{{ channel.note }}</p>
            </a>
          </div>
        </div>

        <div class="grid gap-6">
          <div class="surface-panel p-8">
            <p class="section-kicker">Journal</p>
            <h2 class="mt-3 font-heading text-4xl">Clinical notes, fit-out thinking, and equipment guidance for practice owners.</h2>
            <div class="mt-8 grid gap-4">
              <NuxtLink v-for="post in blogPosts" :key="post.id" :to="`/blog/${post.id}`" class="rounded-[1.5rem] border border-[rgba(19,54,74,0.1)] p-5 transition duration-300 hover:bg-white/70">
                <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ post.category }}</p>
                <h3 class="mt-3 text-2xl">{{ post.title }}</h3>
                <p class="mt-2 text-sm leading-7 text-dental-secondary">{{ post.excerpt }}</p>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
/**
 * pages/index.vue — Homepage
 * ─────────────────────────────────────────────────────────────────────────────
 * Main landing page for Wise Heritage. Composed of five sections:
 *
 *  1. Hero            — Compact above-the-fold panel with headline, CTA buttons,
 *                       and key statistics. Designed to fit within one viewport.
 *  2. Why practices   — Three editorial reason cards (editorial-grid layout)
 *  3. Featured products — Featured EMS product + 3-item product grid
 *  4. Services        — Three service pillar cards linking to /services
 *  5. Contact + Blog  — Split panel: contact channels (dark) + blog excerpts (light)
 *
 * Product selection logic:
 *  - featuredHero: first product where brand === 'EMS', fallback to products[0]
 *  - featureGrid: manually selected by index [2, 3, 1] for visual variety
 *
 * Data arrays:
 *  - reasons[]       — "Why us" copy (authority / conversion / credibility)
 *  - servicePillars[] — Plan / Launch / Maintain service pillars
 *
 * SEO: useSeoMeta sets the document title and og:title/description for the homepage.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { useSeoMeta } from '#imports'
import heroVideo from '~/assets/main_video.mp4'
import { blogPosts } from '~/data/blog.js'
import { products } from '~/data/products.js'
import { contactChannels, primaryStats, siteConfig } from '~/data/site.js'

const featuredHero = products.find((product) => product.brand === 'EMS') ?? products[0]
const featureGrid = [products[2], products[3], products[1]]

const reasons = [
  {
    label: 'Authority',
    title: 'EMS-led product storytelling',
    copy: 'The site foregrounds prophylaxis leadership instead of hiding it inside generic product cards.',
  },
  {
    label: 'Conversion',
    title: 'Contact surfaces everywhere',
    copy: 'WhatsApp, email, and formal enquiries are always one tap away for buyers comparing systems under time pressure.',
  },
  {
    label: 'Credibility',
    title: 'A calmer, more premium tone',
    copy: 'Editorial layouts, richer type, and disciplined color direction make the business feel more specialist and less like a template distributor.',
  },
]

const servicePillars = [
  {
    label: 'Plan',
    title: 'Clinic specification',
    copy: 'We review room flow, shortlist equipment, and align purchasing with the realities of installation and support.',
  },
  {
    label: 'Launch',
    title: 'Installation and training',
    copy: 'Technical handover includes deployment, calibration, team onboarding, and the practical details that make day one smoother.',
  },
  {
    label: 'Maintain',
    title: 'After-sales response',
    copy: 'Preventive maintenance and rapid troubleshooting reduce downtime when a room depends on one critical system.',
  },
]

useSeoMeta({
  title: 'Dental Equipment Distributor',
  description: siteConfig.description,
  ogTitle: 'Wise Heritage | Dental Equipment Distributor',
  ogDescription: siteConfig.description,
})
</script>
