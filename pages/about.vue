<template>
  <div class="section-pad">
    <!-- Who is Wise Heritage -->
    <section class="shell grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <div>
        <p class="section-kicker">Who is Wise Heritage</p>
        <h1 class="headline mt-5">Advancing modern dental prophylaxis with Swiss precision.</h1>
        <p class="mt-6 max-w-2xl text-lg font-semibold leading-8 text-dental-blue-dark">
          Empowering dental practices through innovation, expertise, and trusted support.
        </p>
        <p class="section-copy mt-4 max-w-2xl">
          Wise Heritage Sdn Bhd is Malaysia's sole authorised importer and distributor for EMS dental equipment — world-class Swiss-made prophylaxis solutions including AIRFLOW® air polishing systems, PIEZON® ultrasonic scalers, and Guided Biofilm Therapy accessories.
        </p>
        <p class="section-copy mt-4 max-w-2xl">
          We provide more than advanced technology. Every practice we work with receives complete implementation support — from consultation and installation to clinical training, technical service, and an ongoing partnership that lasts well beyond delivery.
        </p>
      </div>

      <div class="surface-panel p-8">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">Wise Heritage at a glance</p>
        <ul class="mt-6 space-y-5">
          <li v-for="fact in glanceFacts" :key="fact.title" class="border-b border-[rgba(19,54,74,0.1)] pb-5 last:border-b-0 last:pb-0">
            <p class="text-xl font-heading leading-tight">{{ fact.title }}</p>
            <p class="mt-1.5 text-sm leading-6 text-dental-secondary">{{ fact.copy }}</p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Exclusive EMS partnership -->
    <section class="shell mt-16">
      <div class="surface-panel-dark p-8 sm:p-12">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue-light">Exclusive partnership</p>
        <h2 class="headline mt-4 max-w-3xl text-white">
          The authorised representative for EMS Switzerland.
        </h2>
        <p class="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
          We are the exclusive Authorised Representative, Importer and Distributor for EMS (Switzerland) — the inventors of Guided Biofilm Therapy and home of the AIRFLOW® and PIEZON® systems.
        </p>
        <div class="mt-8 grid gap-4 sm:grid-cols-3">
          <div v-for="line in partnershipLines" :key="line.tag" class="rounded-[1.5rem] border border-white/10 bg-white/6 p-5">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">{{ line.tag }}</p>
            <p class="mt-3 text-sm leading-6 text-white/70">{{ line.copy }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="shell mt-16">
      <div class="grid gap-6 lg:grid-cols-2">
        <div class="surface-panel p-8 sm:p-10">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">Our mission</p>
          <p class="mt-5 font-heading text-3xl leading-snug sm:text-4xl">
            To bridge Swiss innovation with local expertise — giving every practice the equipment, training, and support to elevate preventive care.
          </p>
        </div>
        <div class="surface-panel p-8 sm:p-10">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue">Our vision</p>
          <p class="mt-5 font-heading text-3xl leading-snug sm:text-4xl">
            Every dental practice in Malaysia delivering a higher standard of preventive dentistry — with confidence, for every smile.
          </p>
        </div>
      </div>
    </section>

    <!-- Why choose Wise Heritage -->
    <section class="shell mt-16">
      <p class="section-kicker">Why choose Wise Heritage</p>
      <h2 class="headline mt-4 max-w-2xl">Everything a practice needs to adopt modern prophylaxis.</h2>
      <div class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div v-for="reason in whyChoose" :key="reason.title" class="surface-panel p-8">
          <h3 class="text-2xl">{{ reason.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ reason.copy }}</p>
        </div>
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
</template>

<script setup>
import { onMounted } from 'vue'
import { useSeoMeta } from '#imports'
import { useSiteContent } from '~/composables/useSiteContent.js'

const { loadCompanyProfile } = useSiteContent()

const glanceFacts = [
  { title: 'Sole authorised EMS distributor', copy: 'The exclusive importer and distributor for EMS Switzerland in Malaysia.' },
  { title: 'Swiss-made prophylaxis systems', copy: 'AIRFLOW®, PIEZON®, and Guided Biofilm Therapy equipment and consumables.' },
  { title: 'Complete implementation support', copy: 'Consultation, installation, clinical training, and after-sales service.' },
  { title: 'Nationwide experience', copy: 'Supporting clinics, specialists, institutions, and group practices across Malaysia.' },
]

const partnershipLines = [
  { tag: 'AIRFLOW®', copy: 'Air polishing systems for gentle, efficient biofilm and stain removal.' },
  { tag: 'PIEZON®', copy: 'Ultrasonic scaling technology with Swiss precision and patient comfort.' },
  { tag: 'GBT', copy: 'Guided Biofilm Therapy — the modern, evidence-based prophylaxis protocol.' },
]

const whyChoose = [
  { title: 'Premium Swiss-made EMS solutions', copy: 'Original EMS equipment, instruments, and consumables — sourced directly as Malaysia\'s authorised distributor.' },
  { title: 'Expert clinical & technical support', copy: 'Specification guidance, installation planning, and responsive technical service from a team that knows the systems inside out.' },
  { title: 'Guided Biofilm Therapy implementation', copy: 'Hands-on help adopting the GBT protocol so your team applies it confidently from the first appointment.' },
  { title: 'Comprehensive training & education', copy: 'Structured clinical training for dentists, hygienists, and assistants — at handover and as your team grows.' },
  { title: 'Reliable after-sales service', copy: 'Preventive maintenance, genuine parts, and priority servicing that keep your equipment performing like day one.' },
  { title: 'A long-term partner for practice growth', copy: 'An ongoing relationship focused on your practice\'s clinical outcomes, efficiency, and patient experience.' },
]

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
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: 'About Wise Heritage | EMS Dental Equipment Distributor Malaysia',
  twitterDescription: DESC,
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  link: [{ rel: 'canonical', href: PAGE }],
})
</script>
