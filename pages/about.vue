<template>
  <div class="section-pad">
    <!-- Intro -->
    <section class="shell">
      <p class="section-kicker">About us</p>
      <h1 class="headline mt-5 max-w-3xl">Malaysia's authorised EMS dental equipment distributor.</h1>
      <p class="section-copy mt-6 max-w-2xl">
        Wise Heritage Sdn Bhd is Malaysia's sole authorised importer and distributor for EMS dental equipment — AIRFLOW® air polishing systems, PIEZON® ultrasonic scalers, and Guided Biofilm Therapy accessories — supporting dental clinics nationwide with technical service and after-sales support.
      </p>
    </section>

    <!-- EMS partnership -->
    <section class="shell mt-16">
      <div class="surface-panel-dark p-8 sm:p-12">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-light">Exclusive partnership</p>
        <h2 class="headline mt-4 max-w-3xl text-white">
          The authorised representative for EMS Switzerland.
        </h2>
        <p class="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
          We are the exclusive Authorised Representative, Importer and distributor for EMS (Switzerland) —
          home of the Piezon® scaler and Air-Flow® polisher systems.
        </p>
      </div>
    </section>

    <!-- Mission -->
    <section class="shell mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p class="section-kicker">Mission &amp; values</p>
        <p class="mt-4 text-sm leading-7 text-dental-secondary">
          We share the mission and values of our principal, EMS Electro Medical Systems SA.
        </p>
      </div>
      <div>
        <p class="font-heading text-3xl leading-snug sm:text-4xl lg:text-5xl">
          “Happy and healthy patients, successful clinicians and passionate partners.”
        </p>
      </div>
    </section>

    <!-- Values grid -->
    <section class="shell mt-12">
      <div class="grid gap-6 md:grid-cols-2">
        <div class="surface-panel p-8">
          <h3 class="text-3xl">Least invasive outcomes</h3>
          <p class="mt-3 text-sm leading-7 text-dental-secondary">
            We deliver innovative and clinically proven treatment outcomes in the least invasive way.
          </p>
        </div>
        <div class="surface-panel p-8">
          <h3 class="text-3xl">Knowledge &amp; skills</h3>
          <p class="mt-3 text-sm leading-7 text-dental-secondary">
            We are committed to fostering knowledge and skills by training and educating healthcare
            professionals, partners and employees.
          </p>
        </div>
      </div>
    </section>

    <!-- Guided Biofilm Therapy -->
    <section class="shell mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p class="section-kicker">Guided Biofilm Therapy</p>
        <h2 class="headline mt-4">The leaders in dental prevention &amp; prophylaxis.</h2>
        <p class="section-copy mt-6 max-w-xl">
          Our principal EMS are the game changers and inventors of the GBT protocol — setting the standard for
          modern, comfortable, evidence-based prophylaxis.
        </p>
      </div>
      <div class="grid gap-4 sm:grid-cols-2">
        <div v-for="innovation in innovations" :key="innovation.name" class="surface-panel p-6">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">{{ innovation.tag }}</p>
          <h3 class="mt-3 text-2xl">{{ innovation.name }}</h3>
          <p class="mt-2 text-sm leading-7 text-dental-secondary">{{ innovation.copy }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="shell mt-16">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 class="headline max-w-xl">Bring guided biofilm therapy to your clinic.</h2>
        <div class="flex flex-col items-end gap-3">
          <NuxtLink to="/products" class="line-link">Browse EMS products →</NuxtLink>
          <NuxtLink to="/contact" class="line-link">Talk to our team →</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useSeoMeta } from '#imports'
import { useSiteContent } from '~/composables/useSiteContent.js'

const { loadCompanyProfile } = useSiteContent()

const innovations = [
  { tag: 'Protocol', name: 'GBT Protocol', copy: 'A systematic, patient-friendly approach to professional biofilm management.' },
  { tag: 'System', name: 'Airflow® Prophylaxis Master', copy: 'The flagship device powering guided biofilm therapy treatments.' },
  { tag: 'Instrument', name: 'PS Instrument', copy: 'High-precision instrumentation for gentle, accurate sub- and supragingival care.' },
  { tag: 'Powder', name: 'PLUS Powder', copy: 'Innovative low-abrasive powder designed for comfortable, effective cleaning.' },
]

onMounted(() => {
  loadCompanyProfile()
})

const BASE = 'https://wiseheritage.com.my'
const PAGE = `${BASE}/about`
const DESC = 'Wise Heritage Sdn Bhd is Malaysia\'s sole authorised EMS dental equipment distributor — supplying AIRFLOW® air polishing systems, PIEZON® ultrasonic scalers, GBT prophylaxis powders, and teeth cleaning equipment to dental clinics across Malaysia.'

useSeoMeta({
  title: 'About — Authorised EMS Dental Equipment Distributor Malaysia',
  description: DESC,
  ogUrl: PAGE,
  ogType: 'website',
  ogTitle: 'About Wise Heritage | Authorised EMS AIRFLOW® & PIEZON® Distributor Malaysia',
  ogDescription: DESC,
  ogImage: `${BASE}/og-image.png`,
  twitterTitle: 'About Wise Heritage | EMS Dental Equipment Distributor Malaysia',
  twitterDescription: DESC,
  twitterImage: `${BASE}/og-image.png`,
})

useHead({
  link: [{ rel: 'canonical', href: PAGE }],
})
</script>
