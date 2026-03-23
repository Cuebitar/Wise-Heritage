<template>
  <div>
    <!-- Page Hero -->
    <section class="bg-hero-gradient py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span class="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-medium px-4 py-2 rounded-full mb-6 border border-white/20">About Us</span>
        <h1 class="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
          20 Years of Dental<br><span class="text-dental-sky">Excellence</span>
        </h1>
        <p class="text-primary-100 text-xl max-w-2xl mx-auto">
          From a small dental supply shop in Shah Alam to Malaysia's most trusted dental equipment company — here's our story.
        </p>
      </div>
    </section>

    <!-- Story -->
    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span class="badge-blue mb-4 inline-block">Our Story</span>
            <h2 class="section-title mb-6">Built on Trust,<br>Driven by Innovation</h2>
            <p class="text-dental-secondary leading-relaxed mb-5">
              DentaPro Malaysia was founded in 2003 by Dr. Samuel Tan, a former practicing dentist who identified a critical gap in the Malaysian market: dental clinics deserved better access to high-quality, certified equipment with proper after-sales support.
            </p>
            <p class="text-dental-secondary leading-relaxed mb-5">
              Starting with just 3 staff and a 500 sq ft warehouse in Shah Alam, we have grown into a 150-person company serving over 500 dental practices across all 13 states and 3 federal territories of Malaysia.
            </p>
            <p class="text-dental-secondary leading-relaxed">
              Today, DentaPro is an authorized distributor for more than 20 global dental equipment brands, and operates a state-of-the-art service center equipped to handle all brands of dental equipment.
            </p>
          </div>
          <div class="grid grid-cols-2 gap-6">
            <div v-for="stat in companyStats" :key="stat.label" class="card p-6 text-center">
              <div class="text-3xl mb-2">{{ stat.icon }}</div>
              <div class="font-heading text-3xl font-bold text-dental-blue mb-1">{{ stat.value }}</div>
              <div class="text-dental-secondary text-sm">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-20 bg-dental-gray-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-8">
          <div class="card p-8 border-l-4 border-dental-blue">
            <div class="text-4xl mb-4">🎯</div>
            <h3 class="font-heading text-2xl font-bold text-dental-blue-dark mb-4">Our Mission</h3>
            <p class="text-dental-secondary leading-relaxed">
              To empower Malaysian dental professionals with world-class equipment, reliable support, and continuing education — so they can deliver the highest standard of patient care.
            </p>
          </div>
          <div class="card p-8 border-l-4 border-dental-sky">
            <div class="text-4xl mb-4">🔭</div>
            <h3 class="font-heading text-2xl font-bold text-dental-blue-dark mb-4">Our Vision</h3>
            <p class="text-dental-secondary leading-relaxed">
              To be the most trusted dental equipment partner in Southeast Asia, setting the benchmark for quality, service, and innovation in the dental industry.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Milestones Timeline -->
    <section class="py-20 bg-white">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-14">
          <span class="badge-blue mb-3 inline-block">History</span>
          <h2 class="section-title">Our Milestones</h2>
        </div>
        <div class="relative">
          <div class="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 -translate-x-1/2"></div>
          <div v-for="(milestone, i) in milestones" :key="milestone.year"
            :class="['relative flex items-start gap-6 mb-10', i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse']"
          >
            <div :class="['flex-1', i % 2 === 0 ? 'md:text-right' : 'md:text-left', 'text-left pl-16 md:pl-0']">
              <div class="card p-5 inline-block text-left md:max-w-xs">
                <span class="badge-blue text-xs mb-2 inline-block">{{ milestone.year }}</span>
                <h4 class="font-semibold text-dental-text mb-1">{{ milestone.title }}</h4>
                <p class="text-dental-secondary text-sm">{{ milestone.desc }}</p>
              </div>
            </div>
            <div class="absolute left-8 md:static md:flex-shrink-0 w-8 h-8 bg-dental-blue rounded-full border-4 border-white shadow-md flex items-center justify-center -translate-x-4 md:translate-x-0 z-10">
              <span class="text-white text-sm">{{ milestone.icon }}</span>
            </div>
            <div class="hidden md:block flex-1"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="py-20 bg-dental-gray-light">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <span class="badge-blue mb-3 inline-block">Our Team</span>
          <h2 class="section-title mb-4">Meet Our Leadership</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="member in team" :key="member.name" class="card p-6 text-center hover:-translate-y-1 transition-all duration-300">
            <div class="w-20 h-20 mx-auto bg-hero-gradient rounded-full flex items-center justify-center text-2xl font-bold text-white mb-4 shadow-btn">
              {{ member.avatar }}
            </div>
            <h3 class="font-semibold text-dental-text">{{ member.name }}</h3>
            <p class="text-dental-blue text-xs font-medium mt-1">{{ member.role }}</p>
            <p class="text-dental-secondary text-xs mt-2 leading-relaxed">{{ member.bio }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10">
          <h2 class="section-title">Certifications & Memberships</h2>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div v-for="cert in certifications" :key="cert.name" class="card p-6 text-center hover:-translate-y-1 transition-all duration-300">
            <div class="text-4xl mb-3">{{ cert.icon }}</div>
            <div class="font-bold text-dental-blue text-sm">{{ cert.name }}</div>
            <div class="text-dental-secondary text-xs mt-1">{{ cert.desc }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const companyStats = [
  { icon: '📅', value: '2003', label: 'Founded' },
  { icon: '👥', value: '150+', label: 'Team Members' },
  { icon: '🏥', value: '500+', label: 'Clinic Partners' },
  { icon: '📦', value: '1,000+', label: 'Products' },
]

const milestones = [
  { year: '2003', icon: '🏪', title: 'Company Founded', desc: 'DentaPro established in Shah Alam, Selangor with 3 staff and a small warehouse.' },
  { year: '2007', icon: '🤝', title: 'First International Partnership', desc: 'Became authorized distributor for NSK Japan and W&H Austria in Malaysia.' },
  { year: '2010', icon: '🏗️', title: 'New Headquarters', desc: 'Moved to our 20,000 sq ft headquarters and service center in Shah Alam.' },
  { year: '2013', icon: '🏅', title: 'ISO 9001 Certified', desc: 'Achieved ISO 9001:2008 certification for quality management systems.' },
  { year: '2016', icon: '🌏', title: 'East Malaysia Expansion', desc: 'Opened service offices in Kota Kinabalu and Kuching to serve East Malaysia.' },
  { year: '2020', icon: '💻', title: 'Digital Transformation', desc: 'Launched online ordering portal and virtual showroom during the pandemic.' },
  { year: '2023', icon: '🎉', title: '20th Anniversary', desc: 'Celebrated 20 years of service with over 500 clinic partners across Malaysia.' },
]

const team = [
  { avatar: 'ST', name: 'Dr. Samuel Tan', role: 'Founder & CEO', bio: 'Former practicing dentist with vision to elevate dental equipment standards in Malaysia.' },
  { avatar: 'LM', name: 'Lee Mei Ying', role: 'Chief Operating Officer', bio: '15 years of experience in medical device distribution and operations management.' },
  { avatar: 'AH', name: 'Ahmad Hafizi', role: 'Head of Technical Services', bio: 'Master-certified dental equipment technician, leads our 30-strong service team.' },
  { avatar: 'PK', name: 'Priya Krishnan', role: 'Director of Sales', bio: 'Built DentaPro\'s nationwide sales network covering all 13 states of Malaysia.' },
]

const certifications = [
  { icon: '🏛️', name: 'MDA Registered', desc: 'Medical Device Authority Malaysia' },
  { icon: '📋', name: 'ISO 9001:2015', desc: 'Quality Management System' },
  { icon: '🏥', name: 'MOH Compliant', desc: 'Ministry of Health Malaysia' },
  { icon: '🌟', name: 'ADA Member', desc: 'Asian Dental Association' },
]
</script>
