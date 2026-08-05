<template>
  <div class="section-pad">
    <section class="shell">
      <div class="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div>
          <h1 class="headline mt-6 max-w-3xl">EMS dental equipment — installation, training &amp; after-sales support.</h1>
          <p class="section-copy mt-3">
            We support AIRFLOW® and PIEZON® system specification, deployment, team onboarding, service contracts, and maintenance planning so your EMS dental equipment continues to perform long after purchase.
          </p>
          <div class="mt-6 flex flex-col gap-3 sm:flex-row">
            <NuxtLink to="/contact#contact-form" class="btn-primary">Contact us</NuxtLink>
            <NuxtLink to="/products" class="btn-secondary">Browse EMS products</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="shell mt-12">
      <div class="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="service in services"
          :key="service.id"
          class="surface-panel p-7"
        >
          <h3 class="mt-3 text-3xl">
            {{ service.title }}
          </h3>
          <p class="mt-4 text-sm leading-7 text-dental-secondary">
            {{ service.description }}
          </p>
          <ul class="mt-6 space-y-3 text-sm text-dental-secondary">
            <li
              v-for="item in service.features"
              :key="item"
              class="flex items-start gap-3"
            >
              <span class="mt-2 h-1.5 w-1.5 rounded-full bg-dental-blue"></span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="shell mt-12">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p class="section-copy max-w-xl">Ready to explore the EMS equipment range we support, or need help choosing the right setup?</p>
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
          <NuxtLink to="/products" class="line-link shrink-0">Browse EMS products →</NuxtLink>
          <NuxtLink to="/contact#contact-form" class="line-link shrink-0">Contact us →</NuxtLink>
        </div>
      </div>
    </section>

    <section class="shell mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p class="section-kicker">Delivery flow</p>
        <h2 class="headline mt-4">
          A simple process clinics can actually follow.
        </h2>
      </div>
      <div class="grid gap-5 md:grid-cols-2">
        <div
          v-for="(step, index) in steps"
          :key="step.title"
          class="surface-panel p-6"
        >
          <p class="font-heading text-5xl text-dental-blue-dark/25">
            0{{ index + 1 }}
          </p>
          <h3 class="mt-3 text-3xl">{{ step.title }}</h3>
          <p class="mt-3 text-sm leading-7 text-dental-secondary">
            {{ step.copy }}
          </p>
        </div>
      </div>
    </section>

    <section class="shell mt-16">
      <div class="surface-panel-dark p-8 sm:p-10">
        <div class="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p
              class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]"
            >
              Coverage
            </p>
            <h2 class="mt-4 font-heading text-5xl">
              Supporting practices across Peninsular and East Malaysia.
            </h2>
            <NuxtLink to="/contact#contact-form" class="btn-primary mt-8">Plan service support</NuxtLink>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 sm:grid-cols-2">
            <div
              v-for="state in malaysiaStates"
              :key="state"
              class="rounded-[1.2rem] border border-white/10 px-4 py-3 text-sm text-white/76"
            >
              {{ state }}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useHead, useSeoMeta } from "#imports";
import { services } from "~/data/services.js";

const steps = [
  {
    title: "Brief",
    copy: "Tell us whether you are comparing systems, fitting out a new room, or solving a service problem.",
  },
  {
    title: "Recommend",
    copy: "We align products and support packages around workflow, budget, and delivery realities.",
  },
  {
    title: "Deploy",
    copy: "Equipment is scheduled, delivered, and handed over with team onboarding.",
  },
  {
    title: "Maintain",
    copy: "Maintenance intervals, priority support, and service documentation keep the room running cleanly.",
  },
];

const malaysiaStates = [
  "Selangor",
  "Kuala Lumpur",
  "Johor",
  "Penang",
  "Perak",
  "Sabah",
  "Sarawak",
  "Negeri Sembilan",
  "Melaka",
];

const BASE = 'https://wiseheritage.com.my'
const PAGE = `${BASE}/services`
const DESC = 'Full-service EMS dental equipment support in Malaysia — AIRFLOW® air polisher installation, PIEZON® ultrasonic scaler maintenance, Guided Biofilm Therapy operator training, and after-sales coordination from Wise Heritage.'

useSeoMeta({
  title: 'EMS Dental Equipment Services — Installation, Training & Support Malaysia',
  description: DESC,
  ogUrl: PAGE,
  ogType: 'website',
  ogTitle: 'EMS Dental Equipment Services | AIRFLOW® & PIEZON® Support — Wise Heritage Malaysia',
  ogDescription: DESC,
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: 'Dental Equipment Services | Wise Heritage Malaysia',
  twitterDescription: DESC,
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  link: [{ rel: 'canonical', href: PAGE }],
  script: [
    {
      type: 'application/ld+json',
      key: 'services-schema',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': services.map((service) => ({
          '@type': 'Service',
          '@id': `${PAGE}#service-${service.id}`,
          name: service.title,
          description: service.description,
          serviceType: service.title,
          provider: { '@id': `${BASE}/#organization` },
          areaServed: { '@type': 'Country', name: 'Malaysia' },
          url: PAGE,
        })),
      }),
    },
  ],
})
</script>
