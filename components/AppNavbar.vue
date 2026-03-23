<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-dental-blue shadow-lg',
    ]"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3 group">
          <div class="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-200">
            <span class="text-dental-blue text-xl font-bold">D</span>
          </div>
          <div>
            <span class="text-white font-heading font-bold text-xl leading-none">DentaPro</span>
            <span class="block text-primary-200 text-xs font-medium">Malaysia</span>
          </div>
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-primary-100 hover:text-white font-medium transition-colors duration-200 relative
                   after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-white
                   after:transition-all after:duration-200 hover:after:w-full"
            :class="{ '!text-white after:!w-full': $route.path === link.to || ($route.path.startsWith(link.to) && link.to !== '/') }"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>

        <!-- CTA + Mobile Toggle -->
        <div class="flex items-center gap-3">
          <NuxtLink
            to="/contact"
            class="hidden md:inline-flex items-center gap-2 bg-white text-dental-blue font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-50 active:scale-95 transition-all duration-200 shadow-md text-sm"
          >
            Get a Quote
          </NuxtLink>
          <!-- Mobile hamburger -->
          <button
            @click="menuOpen = !menuOpen"
            class="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors duration-200"
            :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          >
            <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <Transition name="menu">
      <div v-if="menuOpen" class="md:hidden bg-dental-blue-dark border-t border-primary-700">
        <div class="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            @click="menuOpen = false"
            class="flex items-center gap-3 px-4 py-3 rounded-xl text-primary-100 hover:text-white hover:bg-white/10 font-medium transition-all duration-200"
            :class="{ '!text-white bg-white/10': $route.path === link.to }"
          >
            <span class="text-lg">{{ link.icon }}</span>
            {{ link.label }}
          </NuxtLink>
          <div class="border-t border-primary-700 mt-2 pt-3">
            <NuxtLink
              to="/contact"
              @click="menuOpen = false"
              class="flex items-center justify-center gap-2 bg-white text-dental-blue font-semibold px-5 py-3 rounded-xl hover:bg-primary-50 transition-all duration-200 text-sm"
            >
              Get a Free Quote
            </NuxtLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>
  <!-- Spacer so content doesn't go under fixed nav -->
  <div class="h-20"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)

const navLinks = [
  { to: '/',         label: 'Home',     icon: '🏠' },
  { to: '/about',    label: 'About',    icon: 'ℹ️' },
  { to: '/products', label: 'Products', icon: '🦷' },
  { to: '/services', label: 'Services', icon: '🔧' },
  { to: '/contact',  label: 'Contact',  icon: '📞' },
]

const handleScroll = () => {
  scrolled.value = window.scrollY > 40
}

onMounted(() => {
  scrolled.value = window.scrollY > 40
  window.addEventListener('scroll', handleScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.menu-enter-active,
.menu-leave-active {
  transition: opacity 0.2s ease, max-height 0.3s ease;
  max-height: 400px;
  overflow: hidden;
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
