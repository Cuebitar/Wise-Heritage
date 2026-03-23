<template>
  <div>
    <!-- Hero -->
    <section class="bg-hero-gradient py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">What We Offer</span>
        <h1 class="font-heading text-5xl md:text-6xl font-bold text-white mb-4">
          Comprehensive<br><span class="text-dental-sky">Dental Services</span>
        </h1>
        <p class="text-primary-100 text-xl max-w-2xl mx-auto">
          Beyond supplying equipment — we support your entire clinic journey from setup to long-term maintenance.
        </p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-20 bg-dental-gray-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(service, i) in services"
            :key="service.id"
            class="card p-8 hover:-translate-y-2 transition-all duration-300 group"
          >
            <div class="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300">
              {{ service.icon }}
            </div>
            <h3 class="font-heading text-xl font-bold text-dental-blue-dark mb-3">{{ service.title }}</h3>
            <p class="text-dental-secondary text-sm leading-relaxed mb-5">{{ service.description }}</p>
            <ul class="space-y-2">
              <li v-for="f in service.features" :key="f" class="flex items-center gap-2 text-xs text-dental-secondary">
                <svg class="w-4 h-4 text-dental-blue flex-shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
                {{ f }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Service Process -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <span class="badge-blue mb-3 inline-block">How It Works</span>
          <h2 class="section-title">Our Service Process</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <!-- Connector line (desktop) -->
          <div class="hidden lg:block absolute top-10 left-[calc(12.5%+16px)] right-[calc(12.5%+16px)] h-0.5 bg-primary-200 z-0"></div>
          <div v-for="(step, i) in processSteps" :key="i" class="relative z-10 text-center">
            <div class="w-20 h-20 mx-auto bg-hero-gradient rounded-full flex items-center justify-center text-2xl shadow-btn mb-4">
              {{ step.icon }}
            </div>
            <div class="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-white border-2 border-dental-blue rounded-full flex items-center justify-center text-dental-blue text-xs font-bold">
              {{ i + 1 }}
            </div>
            <h4 class="font-semibold text-dental-text mb-2">{{ step.title }}</h4>
            <p class="text-dental-secondary text-xs">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Service Areas -->
    <section class="py-20 bg-hero-gradient">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="font-heading text-4xl font-bold text-white mb-4">We Serve All of Malaysia</h2>
          <p class="text-primary-100 text-lg">Our service network covers all 13 states and 3 federal territories.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div v-for="state in malaysiaStates" :key="state" class="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-center text-white text-sm font-medium hover:bg-white/20 transition-colors duration-200">
            {{ state }}
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="section-title mb-4">Need a Service Quote?</h2>
        <p class="section-sub mb-8">Get in touch and our service team will respond within 24 hours.</p>
        <div class="flex flex-wrap gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">Contact Us</NuxtLink>
          <a href="tel:+60312345678" class="btn-outline">📞 Call +603 1234 5678</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { services } from '~/data/services.js'

const processSteps = [
  { icon: '📞', title: 'Contact Us', desc: 'Call, WhatsApp, or fill in our online enquiry form.' },
  { icon: '📋', title: 'Assessment', desc: 'Our team assesses your needs and provides recommendations.' },
  { icon: '📄', title: 'Quotation', desc: 'Receive a detailed, transparent quote with no hidden costs.' },
  { icon: '✅', title: 'Delivery & Setup', desc: 'Equipment delivered, installed, and commissioned by our technicians.' },
]

const malaysiaStates = [
  'Selangor', 'Kuala Lumpur', 'Putrajaya', 'Johor', 'Perak',
  'Penang', 'Kelantan', 'Terengganu', 'Pahang', 'Negeri Sembilan',
  'Melaka', 'Kedah', 'Perlis', 'Sabah', 'Sarawak', 'Labuan',
]
</script>
