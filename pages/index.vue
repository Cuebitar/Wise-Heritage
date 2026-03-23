<template>
  <div>
    <!-- Hero Section -->
    <section class="relative min-h-[92vh] flex items-center bg-hero-gradient overflow-hidden">
      <!-- Background decorative circles -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full"></div>
        <div class="absolute top-1/2 -right-16 w-64 h-64 bg-white/5 rounded-full"></div>
        <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full"></div>
        <div class="absolute top-20 left-1/3 w-32 h-32 bg-dental-sky/20 rounded-full animate-pulse-slow"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Text -->
          <div class="animate-fade-up">
            <div class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 backdrop-blur-sm border border-white/20">
              <span class="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              Malaysia's #1 Dental Equipment Supplier
            </div>
            <h1 class="font-heading text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Equipping the
              <span class="block text-dental-sky">Future of Dentistry</span>
            </h1>
            <p class="text-primary-100 text-xl leading-relaxed mb-10 max-w-lg">
              Premium dental equipment, supplies, and services trusted by over 500 dental practices across Malaysia since 2003. MDA registered. ISO 9001:2015 certified.
            </p>
            <div class="flex flex-wrap gap-4">
              <NuxtLink to="/products" class="btn-white shadow-lg">
                <span>Browse Products</span>
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </NuxtLink>
              <NuxtLink to="/contact" class="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-dental-blue active:scale-95 transition-all duration-200">
                Get a Free Quote
              </NuxtLink>
            </div>
          </div>

          <!-- Hero Cards Grid -->
          <div class="hidden lg:grid grid-cols-2 gap-4 animate-fade-up animate-delay-200">
            <div v-for="(card, i) in heroCards" :key="i"
              :class="['card p-6 flex flex-col items-center text-center']"
            >
              <div class="text-4xl mb-3">{{ card.icon }}</div>
              <h3 class="font-heading font-bold text-dental-blue text-lg leading-tight mb-1">{{ card.title }}</h3>
              <p class="text-dental-secondary text-sm">{{ card.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Wave divider -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" class="w-full h-16">
          <path d="M0 80H1440V40C1200 0 960 80 720 40C480 0 240 80 0 40V80Z" fill="white"/>
        </svg>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="py-10 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="stat in stats" :key="stat.label" class="text-center">
            <div class="font-heading text-4xl font-bold text-dental-blue mb-1">{{ stat.value }}</div>
            <div class="text-dental-secondary text-sm font-medium">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Product Categories -->
    <section class="py-20 bg-dental-gray-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <span class="badge-blue mb-3 inline-block">Our Range</span>
          <h2 class="section-title mb-4">Complete Dental Equipment Solutions</h2>
          <p class="section-sub max-w-2xl mx-auto">Everything your dental practice needs — from treatment chairs to imaging systems — all under one roof.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <NuxtLink
            v-for="cat in featuredCategories"
            :key="cat.name"
            to="/products"
            class="card p-6 flex flex-col items-center text-center gap-4 group cursor-pointer hover:-translate-y-1 transition-all duration-300"
          >
            <div class="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
              {{ cat.icon }}
            </div>
            <div>
              <h3 class="font-semibold text-dental-text group-hover:text-dental-blue transition-colors duration-200 text-sm font-medium">{{ cat.name }}</h3>
              <p class="text-dental-secondary text-xs mt-1">{{ cat.count }}+ items</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span class="badge-blue mb-3 inline-block">Featured</span>
            <h2 class="section-title">Top Products</h2>
          </div>
          <NuxtLink to="/products" class="btn-outline text-sm">
            View All Products
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </NuxtLink>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <NuxtLink
            v-for="product in featuredProducts"
            :key="product.id"
            :to="`/products/${product.id}`"
            class="card overflow-hidden group hover:-translate-y-1 transition-all duration-300"
          >
            <div class="bg-gradient-to-br from-primary-50 to-primary-100 h-44 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-500">
              {{ product.image }}
            </div>
            <div class="p-5">
              <div class="flex items-center justify-between mb-2">
                <span v-if="product.badge" :class="['badge', product.badgeColor === 'blue' ? 'badge-blue' : 'badge-sky']">{{ product.badge }}</span>
                <span v-else class="badge badge-blue opacity-0">_</span>
                <span class="text-xs text-dental-secondary">{{ product.brand }}</span>
              </div>
              <h3 class="font-semibold text-dental-text text-sm leading-tight mb-1 group-hover:text-dental-blue transition-colors">{{ product.name }}</h3>
              <p class="text-xs text-dental-secondary mb-3">{{ product.category }}</p>
              <p class="text-dental-blue font-bold text-sm">{{ product.price }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-20 bg-hero-gradient">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-4 border border-white/20">Why DentaPro</span>
          <h2 class="font-heading text-4xl font-bold text-white mb-4">Why Choose Us?</h2>
          <p class="text-primary-100 text-lg max-w-2xl mx-auto">We combine expertise, quality, and service to help Malaysian dental practices thrive.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="reason in whyUs" :key="reason.title"
            class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"
          >
            <div class="text-3xl mb-4">{{ reason.icon }}</div>
            <h3 class="font-heading font-bold text-white text-xl mb-2">{{ reason.title }}</h3>
            <p class="text-primary-100 text-sm leading-relaxed">{{ reason.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="py-20 bg-dental-gray-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <span class="badge-blue mb-3 inline-block">Testimonials</span>
          <h2 class="section-title mb-4">Trusted by Malaysian Dentists</h2>
          <p class="section-sub max-w-xl mx-auto">What our customers say about DentaPro equipment and services.</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div v-for="t in testimonials" :key="t.id" class="card p-6">
            <div class="flex gap-1 mb-4">
              <svg v-for="s in 5" :key="s" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <p class="text-dental-secondary text-sm leading-relaxed mb-5 italic">"{{ t.text }}"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-dental-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {{ t.avatar }}
              </div>
              <div>
                <div class="font-semibold text-dental-text text-sm">{{ t.name }}</div>
                <div class="text-dental-secondary text-xs">{{ t.clinic }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-hero-gradient rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          <div class="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div class="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div class="relative z-10">
            <h2 class="font-heading text-4xl md:text-5xl font-bold text-white mb-4">Ready to Upgrade<br>Your Practice?</h2>
            <p class="text-primary-100 text-lg mb-8 max-w-xl mx-auto">
              Get a personalised quote for your clinic. Our experts will help you choose the right equipment within your budget.
            </p>
            <div class="flex flex-wrap gap-4 justify-center">
              <NuxtLink to="/contact" class="btn-white">
                Get a Free Quote
              </NuxtLink>
              <a href="https://wa.me/60123456789" target="_blank" class="inline-flex items-center gap-2 border-2 border-white text-white font-semibold px-6 py-3 rounded-xl hover:bg-white hover:text-dental-blue active:scale-95 transition-all duration-200">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { products } from '~/data/products.js'
import { testimonials } from '~/data/testimonials.js'

const heroCards = [
  { icon: '🦷', title: 'Dental Chairs', desc: 'Ergonomic & motorized' },
  { icon: '🔭', title: 'CBCT Imaging', desc: '3D cone beam CT' },
  { icon: '🧪', title: 'Sterilization', desc: 'Class B autoclaves' },
  { icon: '🔧', title: 'Handpieces', desc: 'High & low speed' },
]

const stats = [
  { value: '20+', label: 'Years of Experience' },
  { value: '500+', label: 'Satisfied Clinics' },
  { value: '1,000+', label: 'Products Available' },
  { value: '13', label: 'States Covered' },
]

const featuredCategories = [
  { icon: '🦷', name: 'Dental Chairs',    count: 15 },
  { icon: '⚙️', name: 'Dental Units',     count: 12 },
  { icon: '🔭', name: 'X-Ray & Imaging',  count: 20 },
  { icon: '🧪', name: 'Sterilization',    count: 18 },
  { icon: '🔧', name: 'Handpieces',       count: 35 },
  { icon: '💎', name: 'Scalers',          count: 14 },
  { icon: '💨', name: 'Compressors',      count: 10 },
  { icon: '📷', name: 'Cameras',          count: 8  },
]

const featuredProducts = products.slice(0, 4)

const whyUs = [
  { icon: '🏅', title: 'MDA Registered', desc: 'All products certified by Malaysia Medical Device Authority. We comply fully with medical device regulations.' },
  { icon: '🚚', title: 'Nationwide Delivery', desc: 'Fast, insured delivery to all 13 states and federal territories. White-glove installation service available.' },
  { icon: '🔧', title: 'After-Sales Support', desc: 'On-site maintenance, 24-hour emergency repair, and annual service contracts to keep your practice running.' },
  { icon: '💰', title: 'Competitive Pricing', desc: 'Direct importer pricing with flexible payment terms, hire-purchase, and leasing options available.' },
  { icon: '🤝', title: 'Trusted Brands', desc: 'Authorized dealer for KaVo, NSK, Sirona, Planmeca, W&H, EMS and more top dental equipment brands.' },
  { icon: '📚', title: 'Training Included', desc: 'Comprehensive operator training and CPD-accredited courses for every product we supply.' },
]
</script>
