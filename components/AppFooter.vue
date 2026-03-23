<template>
  <footer class="bg-dental-blue-dark text-white">
    <!-- Main Footer -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Brand Column -->
        <div class="lg:col-span-1">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span class="text-dental-blue text-xl font-bold">D</span>
            </div>
            <div>
              <span class="font-heading font-bold text-xl leading-none">DentaPro</span>
              <span class="block text-primary-300 text-xs font-medium">Malaysia</span>
            </div>
          </div>
          <p class="text-primary-200 text-sm leading-relaxed mb-6">
            Malaysia's most trusted supplier of professional dental equipment since 2003. MDA registered, ISO 9001:2015 certified.
          </p>
          <!-- Certifications -->
          <div class="flex flex-wrap gap-2">
            <span class="badge bg-white/10 text-primary-200 text-xs px-3 py-1 rounded-full">MDA Registered</span>
            <span class="badge bg-white/10 text-primary-200 text-xs px-3 py-1 rounded-full">ISO 9001:2015</span>
            <span class="badge bg-white/10 text-primary-200 text-xs px-3 py-1 rounded-full">MOH Compliant</span>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="font-heading font-semibold text-lg mb-5">Quick Links</h3>
          <ul class="space-y-3">
            <li v-for="link in quickLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="text-primary-200 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2"
              >
                <span class="w-1.5 h-1.5 bg-dental-sky rounded-full flex-shrink-0"></span>
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Product Categories -->
        <div>
          <h3 class="font-heading font-semibold text-lg mb-5">Categories</h3>
          <ul class="space-y-3">
            <li v-for="cat in productCategories" :key="cat">
              <NuxtLink
                to="/products"
                class="text-primary-200 hover:text-white text-sm transition-colors duration-200 flex items-center gap-2"
              >
                <span class="w-1.5 h-1.5 bg-dental-sky rounded-full flex-shrink-0"></span>
                {{ cat }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="font-heading font-semibold text-lg mb-5">Contact Us</h3>
          <ul class="space-y-4">
            <li class="flex items-start gap-3">
              <span class="text-dental-sky mt-0.5">📍</span>
              <span class="text-primary-200 text-sm leading-relaxed">
                No. 12, Jalan Teknologi 3/4,<br>
                Taman Sains Selangor,<br>
                40150 Shah Alam, Selangor
              </span>
            </li>
            <li class="flex items-center gap-3">
              <span class="text-dental-sky">📞</span>
              <a href="tel:+60312345678" class="text-primary-200 hover:text-white text-sm transition-colors">+603 1234 5678</a>
            </li>
            <li class="flex items-center gap-3">
              <span class="text-dental-sky">📱</span>
              <a href="tel:+60123456789" class="text-primary-200 hover:text-white text-sm transition-colors">+6012 345 6789</a>
            </li>
            <li class="flex items-center gap-3">
              <span class="text-dental-sky">📧</span>
              <a href="mailto:info@dentapro.com.my" class="text-primary-200 hover:text-white text-sm transition-colors">info@dentapro.com.my</a>
            </li>
            <li class="flex items-start gap-3">
              <span class="text-dental-sky mt-0.5">🕒</span>
              <span class="text-primary-200 text-sm leading-relaxed">
                Mon–Fri: 9:00am – 6:00pm<br>
                Sat: 9:00am – 1:00pm
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-primary-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p class="text-primary-300 text-sm text-center sm:text-left">
          © {{ new Date().getFullYear() }} DentaPro Malaysia Sdn. Bhd. (1234567-X). All rights reserved.
        </p>
        <div class="flex items-center gap-4">
          <NuxtLink to="/" class="text-primary-300 hover:text-white text-sm transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/" class="text-primary-300 hover:text-white text-sm transition-colors">Terms of Service</NuxtLink>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
const quickLinks = [
  { to: '/',         label: 'Home' },
  { to: '/about',    label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/contact',  label: 'Contact Us' },
]

const productCategories = [
  'Dental Chairs',
  'Dental Units',
  'X-Ray & Imaging',
  'Sterilization',
  'Handpieces',
  'Compressors',
]
</script>
