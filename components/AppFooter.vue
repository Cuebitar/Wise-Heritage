<template>
  <footer class="border-t border-[#dde5ed] bg-[#edf3f8] text-[#334155]">
    <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <span class="block font-heading text-2xl italic leading-none text-dental-blue-dark">DentaPro</span>
          <p class="mt-5 max-w-xs text-sm leading-6 text-[#607286]">
            Precision engineered excellence in dental distribution. Curating the tools for tomorrow’s smile.
          </p>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.2em] text-[#526273]">Quick Links</h3>
          <div class="mt-5 space-y-3 text-sm">
            <NuxtLink v-for="link in quickLinks" :key="link.to" :to="link.to" class="block transition hover:text-dental-blue-dark">
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.2em] text-[#526273]">Connect</h3>
          <div class="mt-5 space-y-3 text-sm">
            <a href="mailto:info@dentapro.com.my" class="block transition hover:text-dental-blue-dark">Contact Us</a>
            <NuxtLink to="/contact" class="block transition hover:text-dental-blue-dark">Newsletter Signup</NuxtLink>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener" class="block transition hover:text-dental-blue-dark">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener" class="block transition hover:text-dental-blue-dark">Twitter</a>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.2em] text-[#526273]">Certifications</h3>
          <div class="mt-5 flex flex-wrap gap-2">
            <span v-for="badge in certifications" :key="badge" class="rounded-full border border-[#cfd9e2] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#607286]">
              {{ badge }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="border-t border-[#d8e1e9]">
      <div class="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-[#708195] sm:px-6 lg:px-8">
        © {{ new Date().getFullYear() }} DentaPro Malaysia. Precision Engineered Excellence.
      </div>
    </div>
  </footer>
</template>

<script setup>
const quickLinks = [
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

const certifications = ['ISO 9001', 'ADA Member', 'MDA Verified']
</script>
