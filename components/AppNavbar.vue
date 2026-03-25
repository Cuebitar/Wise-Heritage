<template>
  <header
    class="fixed left-0 right-0 top-0 z-40 transition-all duration-300"
    :class="'border-b border-[#dce5ed]/80 bg-white/95 backdrop-blur'"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex h-20 items-center justify-between gap-6">
        <NuxtLink to="/" class="flex items-center gap-3">
          <div>
            <span class="block font-heading text-2xl italic leading-none transition-colors duration-300" :class="'text-dental-blue-dark'">Wise Heritage</span>
            <span class="mt-1 block text-[11px] font-medium uppercase tracking-[0.28em] transition-colors duration-300" :class="'text-[#7c8ea1]'">Clinical Systems</span>
          </div>
        </NuxtLink>

        <nav class="hidden items-center gap-8 md:flex">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="relative pb-1 text-sm font-medium transition hover:text-dental-blue-dark"
            :class="[
              route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to))
                ? 'text-dental-blue-dark after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-dental-blue-dark'
                : 'text-[#536579]'
            ]"
          >
            {{ link.label }}
          </NuxtLink>

        </nav>

        <div class="flex items-center gap-3">
          <!-- <button
            type="button"
            class="hidden h-10 w-10 items-center justify-center rounded-full border border-[#dde6ee] text-[#536579] transition hover:border-[#c2d3e0] hover:text-dental-blue-dark md:inline-flex"
            aria-label="Search"
          >
            <svg class="h-4 w-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path stroke-linecap="round" stroke-linejoin="round" d="m20 20-3.5-3.5" />
            </svg>
          </button> -->

          <NuxtLink
            to="/contact"
            class="hidden rounded-xl bg-dental-blue-dark px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(0,83,138,0.16)] transition hover:bg-[#00446f] md:inline-flex"
          >
            Get a Quote
          </NuxtLink>

          <button
            type="button"
            @click="menuOpen = !menuOpen"
            class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#dde6ee] text-dental-blue-dark transition hover:bg-[#f6f9fc] md:hidden"
            :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          >
            <svg v-if="!menuOpen" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <svg v-else class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <Transition name="menu">
      <div v-if="menuOpen" class="border-t border-[#e4ebf1] bg-white md:hidden">
        <div class="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            @click="menuOpen = false"
            class="rounded-xl px-4 py-3 text-sm font-medium text-[#536579] transition hover:bg-[#f6f9fc] hover:text-dental-blue-dark"
            :class="{ 'bg-[#f1f6fb] text-dental-blue-dark': route.path === link.to || (link.to !== '/' && route.path.startsWith(link.to)) }"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="/contact"
            @click="menuOpen = false"
            class="mt-2 inline-flex justify-center rounded-xl bg-dental-blue-dark px-5 py-3 text-sm font-semibold text-white"
          >
            Get a Quote
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </header>
  <!-- Spacer to push page content below the fixed navbar on all pages except the homepage (which uses -mt-20 on its hero section) -->
  <div v-if="route.path !== '/'" class="h-20"></div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
</script>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
