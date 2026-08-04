<template>
  <header class="fixed left-0 right-0 top-0 z-50">
    <div class="shell pt-6 sm:pt-4">
      <div
        class="overflow-hidden border px-4 py-3 transition-all duration-300 sm:px-6 rounded-[2rem] bg-[rgba(255,250,243,0.7)] text-dental-text border-[rgba(19,54,74,0.12)] backdrop-blur-xl"
      >
        <div class="flex items-center justify-between gap-4">
          <NuxtLink to="/" class="flex min-w-0 items-center gap-3">
            <img
              src="/favicon.svg"
              alt="Wise Heritage logo"
              class="h-11 w-11 shrink-0"
              width="44"
              height="44"
            />
            <div class="min-w-0">
              <span class="block truncate font-heading leading-none text-2xl"
                >{{ siteConfig.brand }}</span
              >
              <span class="block truncate text-sm font-bold uppercase tracking-[0.18em] opacity-70">{{ siteConfig.subbrand }}</span>
            </div>
          </NuxtLink>

          <nav class="hidden items-center gap-6 lg:flex">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="text-sm font-bold uppercase tracking-[0.18em] transition duration-300"
              :class="
                isActive(link.to)
                  ? 'text-dental-blue-dark'
                  : 'opacity-75 hover:opacity-100'
              "
            >
              {{ link.label }}
            </NuxtLink>
          </nav>

          <div class="hidden items-center gap-3 lg:flex">
            <a
              :href="siteConfig.whatsappLink"
              target="_blank"
              rel="noopener"
              class="btn-secondary !px-5 !py-2.5"
              >WhatsApp</a
            >
            <NuxtLink to="/contact#contact-form" class="btn-primary !px-5 !py-2.5"
              >Enquire</NuxtLink
            >
          </div>

          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-current/15 lg:hidden"
            @click="menuOpen = !menuOpen"
            :aria-label="menuOpen ? 'Close navigation' : 'Open navigation'"
            :aria-expanded="menuOpen"
            aria-controls="mobile-nav-panel"
          >
            <svg
              v-if="!menuOpen"
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            </svg>
            <svg
              v-else
              class="h-5 w-5"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <Transition name="menu">
          <div
            v-if="menuOpen"
            id="mobile-nav-panel"
            class="mt-4 max-h-[calc(100vh-7rem)] space-y-2 overflow-y-auto border-t border-current/10 pt-4 lg:hidden"
          >
            <NuxtLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="block rounded-[1.2rem] px-4 py-3 text-sm font-bold uppercase tracking-[0.16em]"
              :class="
                isActive(link.to)
                  ? 'bg-[rgba(19,54,74,0.08)] text-dental-blue-dark'
                  : 'hover:bg-[rgba(19,54,74,0.06)]'
              "
              @click="menuOpen = false"
            >
              {{ link.label }}
            </NuxtLink>
            <div class="grid grid-cols-2 gap-3 pt-2">
              <a
                :href="siteConfig.whatsappLink"
                target="_blank"
                rel="noopener"
                class="btn-secondary !px-4 !py-3 text-center"
                >WhatsApp</a
              >
              <NuxtLink
                to="/contact#contact-form"
                class="btn-primary !px-4 !py-3 text-center"
                @click="menuOpen = false"
                >Enquire</NuxtLink
              >
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </header>
</template>

<script setup>
/**
 * AppNavbar.vue
 * ─────────────────────────────────────────────────────────────────────────────
 * Sticky top navigation bar rendered via app.vue on every page.
 *
 * Behaviour:
 *  - Always renders with a light frosted-glass appearance.
 *  - Active route detection: the active link is highlighted in dark navy.
 *    `isActive()` matches exact paths for '/' and prefix matches for all other routes.
 *  - Mobile menu: toggled via `menuOpen` ref; collapses automatically when
 *    a nav link is tapped or the user navigates away.
 *
 * Key classes:
 *  .btn-primary  — Teal gradient CTA button (Enquire)
 *  .btn-secondary — Frosted glass secondary button (WhatsApp)
 *
 * Dependencies:
 *  - ~/data/site.js  — siteConfig.whatsappLink used for the WhatsApp CTA
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { onUnmounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useSiteContent } from "~/composables/useSiteContent.js";

const route = useRoute();
const menuOpen = ref(false);
const { siteConfig } = useSiteContent()

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Catalog" },
  { to: "/services", label: "Service" },
  { to: "/blog", label: "Blog" },
  { to: "/contact#contact-form", label: "Contact" },
];

const isActive = (target) =>
  route.path === target.split("#")[0] || (target !== "/" && route.path.startsWith(target.split("#")[0]));

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false;
  },
);

watch(menuOpen, (isOpen) => {
  if (process.client) {
    document.body.classList.toggle("menu-open", isOpen);
  }
});

onUnmounted(() => {
  if (process.client) {
    document.body.classList.remove("menu-open");
  }
});
</script>

<style scoped>
:global(body.menu-open) {
  overflow: hidden;
  touch-action: none;
}

.menu-enter-active,
.menu-leave-active {
  transition:
    opacity 0.24s ease,
    transform 0.24s ease;
}

.menu-enter-from,
.menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
