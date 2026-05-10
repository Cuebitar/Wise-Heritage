<template>
  <div class="section-pad">
    <section class="shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      <div class="surface-panel-dark h-full p-8 sm:p-10 lg:p-12">
        <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Admin access</p>
        <h1 class="mt-4 font-heading text-5xl leading-[0.96]">Admin Login for Wise Heritage</h1>
        <p class="mt-5 max-w-lg text-sm leading-7 text-white/70">
          Use your admin credentials to manage the product catalog.
        </p>
      </div>
      <div class="surface-panel h-full w-full p-8 sm:p-10 lg:p-12">
        <h2 class="text-center font-heading text-5xl">Sign in</h2>

        <div v-if="errorMsg" class="mt-5 rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {{ errorMsg }}
        </div>

        <form class="mx-auto mt-10 w-full max-w-xl space-y-6" @submit.prevent="submit">
          <div>
            <label for="login-email" class="mb-2 block text-base font-medium text-dental-text">Email</label>
            <input
              id="login-email"
              v-model="email"
              type="email"
              required
              placeholder="admin@wiseheritage.com.my"
              class="input-field"
              autocomplete="email"
            />
          </div>
          <div>
            <label for="login-password" class="mb-2 block text-base font-medium text-dental-text">Password</label>
            <input
              id="login-password"
              v-model="password"
              type="password"
              required
              placeholder="Enter your password"
              class="input-field"
              autocomplete="current-password"
            />
          </div>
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

const { hasUpdatedPassword, login, user } = useAuth()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

// Already authenticated → skip straight to admin
if (import.meta.client && user.value) {
  await navigateTo(hasUpdatedPassword.value ? '/admin-product' : '/admin-password')
}

const submit = async () => {
  loading.value = true
  errorMsg.value = ''
  try {
    await login(email.value, password.value)
    await navigateTo(hasUpdatedPassword.value ? '/admin-product' : '/admin-password')
  } catch (err) {
    const code = err?.code ?? ''
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/invalid-login-credentials':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        errorMsg.value = 'Incorrect email or password.'
        break
      case 'auth/invalid-api-key':
      case 'auth/api-key-not-valid.-please-pass-a-valid-api-key.':
        errorMsg.value = 'Firebase is not configured correctly. Please update the app .env file with the real Firebase web app keys.'
        break
      case 'auth/app-not-authorized':
        errorMsg.value = 'This domain is not authorized in Firebase Authentication. Add your local or deployed domain in Firebase console.'
        break
      case 'auth/operation-not-allowed':
        errorMsg.value = 'Email/password sign-in is not enabled yet. Turn it on in Firebase Authentication settings.'
        break
      case 'auth/insufficient-permission':
        errorMsg.value = 'This account can sign in, but it is not marked as an admin yet.'
        break
      case 'auth/too-many-requests':
        errorMsg.value = 'Too many failed attempts. Please wait a moment before trying again.'
        break
      case 'auth/network-request-failed':
        errorMsg.value = 'Network error while contacting Firebase. Please check your internet connection and try again.'
        break
      default:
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
