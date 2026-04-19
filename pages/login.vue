<template>
  <div class="section-pad">
    <section class="shell grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
      <div class="surface-panel-dark p-8 sm:p-10">
        <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9fe0d1]">Admin access</p>
        <h1 class="mt-4 font-heading text-5xl leading-[0.96]">Catalog and enquiry management for the Wise Heritage team.</h1>
        <p class="mt-5 max-w-lg text-sm leading-7 text-white/70">
          Use your admin credentials to manage the product catalog and review incoming customer enquiries.
        </p>
      </div>

      <div class="surface-panel p-6 sm:p-8">
        <h2 class="font-heading text-4xl">Sign in</h2>

        <div v-if="errorMsg" class="mt-5 rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {{ errorMsg }}
        </div>

        <form class="mt-8 space-y-5" @submit.prevent="submit">
          <input
            v-model="email"
            type="email"
            required
            placeholder="Admin email"
            class="input-field"
            autocomplete="email"
          />
          <input
            v-model="password"
            type="password"
            required
            placeholder="Password"
            class="input-field"
            autocomplete="current-password"
          />
          <button type="submit" class="btn-primary w-full" :disabled="loading">
            {{ loading ? 'Signing in...' : 'Open admin dashboard' }}
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { navigateTo, useSeoMeta } from '#imports'
import { useAuth } from '~/composables/useAuth.js'

const { login, user } = useAuth()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

// Already authenticated → skip straight to admin
if (import.meta.client && user.value) {
  await navigateTo('/admin-product')
}

const submit = async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    await login(email.value, password.value)
    await navigateTo('/admin-product')
  } catch (err) {
    const code = err?.code ?? ''
    if (code === 'auth/invalid-credential' || code === 'auth/user-not-found' || code === 'auth/wrong-password') {
      errorMsg.value = 'Incorrect email or password.'
    } else if (code === 'auth/too-many-requests') {
      errorMsg.value = 'Too many failed attempts. Please wait a moment before trying again.'
    } else {
      errorMsg.value = 'Sign in failed. Please check your connection and try again.'
    }
  } finally {
    loading.value = false
  }
}

useSeoMeta({
  title: 'Admin Login',
  description: 'Admin access for Wise Heritage product management.',
  robots: 'noindex, nofollow',
})
</script>
