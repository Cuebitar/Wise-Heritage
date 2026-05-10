<template>
  <section class="shell">
    <div class="surface-panel-dark overflow-hidden p-6 sm:p-8">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div class="max-w-3xl">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">{{ eyebrow }}</p>
          <h1 class="mt-4 font-heading text-4xl leading-[0.96] sm:text-5xl">{{ title }}</h1>
          <p v-if="description" class="mt-4 max-w-2xl text-sm leading-7 text-white/68">{{ description }}</p>

          <div v-if="hasUpdatedPassword" class="mt-6 flex flex-wrap gap-3">
            <NuxtLink
              v-for="link in links"
              :key="link.to"
              :to="link.to"
              class="rounded-full px-4 py-2 text-sm font-bold uppercase tracking-[0.16em] transition duration-300"
              :class="route.path === link.to ? 'bg-white text-dental-blue-dark' : 'border border-white/12 bg-white/8 text-white/80 hover:bg-white/14'"
            >
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <div class="min-w-0 rounded-[1.6rem] border border-white/10 bg-white/[0.07] p-5 lg:max-w-sm">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-white/60">Signed in</p>
          <p class="mt-3 truncate text-xl">{{ user?.displayName || user?.email || 'Admin user' }}</p>
          <p class="mt-1 truncate text-sm text-white/60">{{ user?.email }}</p>
          <p
            v-if="!hasUpdatedPassword"
            class="mt-4 inline-flex rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-[0.18em]"
            :class="hasUpdatedPassword ? 'border-emerald-300/40 bg-emerald-400/10 text-emerald-100' : 'border-amber-300/40 bg-amber-400/10 text-amber-100'"
          >
            Password change required
          </p>

          <div class="mt-5 flex gap-3">
            <NuxtLink to="/admin-password" class="btn-secondary !px-4 !py-2 !text-white !border-white/20 !bg-white/10">
              Change password
            </NuxtLink>
            <button type="button" class="btn-primary !px-4 !py-2" @click="logout">Sign out</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { useAuth } from '~/composables/useAuth.js'

defineProps({
  eyebrow: {
    type: String,
    default: 'Admin Account',
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
})

const route = useRoute()
const { user, hasUpdatedPassword, logout } = useAuth()

const links = [
  { to: '/admin-product', label: 'Dashboard' },
  { to: '/admin-profile', label: 'Profile' },
]
</script>
