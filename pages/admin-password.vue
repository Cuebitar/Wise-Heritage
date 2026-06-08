<template>
  <div class="section-pad">
    <AdminAccountHeader
      eyebrow="Password security"
      title="Update your admin password."
      description="Update the admin password to access the Wise Heritage dashboard."
    />

    <section class="shell mt-10">
      <div class="surface-panel mx-auto w-full max-w-xl p-6 sm:max-w-2xl sm:p-8">
        <div
          v-if="!hasUpdatedPassword"
          class="rounded-[1.2rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 text-center"
        >
          Change the password once to unlock the rest of the admin area.
        </div>

        <form class="mt-6 w-full space-y-5" @submit.prevent="submitPasswordChange">
          <div class="w-full">
            <label for="current-password" class="mb-1.5 block text-sm font-medium text-dental-text">Current password</label>
            <input
              id="current-password"
              v-model="form.currentPassword"
              type="password"
              required
              autocomplete="current-password"
              class="input-field"
              placeholder="Enter current password"
            />
          </div>

          <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-end">
            <div class="min-w-0">
              <label for="new-password" class="mb-1.5 block text-sm font-medium leading-snug text-dental-text">New password</label>
              <input
                id="new-password"
                v-model="form.newPassword"
                type="password"
                required
                minlength="8"
                autocomplete="new-password"
                class="input-field"
                placeholder="Use at least 8 characters"
              />
            </div>
            <div class="min-w-0">
              <label for="confirm-password" class="mb-1.5 block text-sm font-medium leading-snug text-dental-text">Confirm new password</label>
              <input
                id="confirm-password"
                v-model="form.confirmPassword"
                type="password"
                required
                minlength="8"
                autocomplete="new-password"
                class="input-field"
                placeholder="Repeat the new password"
              />
            </div>
          </div>

          <div class="rounded-[1.2rem] border border-[rgba(19,54,74,0.08)] bg-[rgba(19,54,74,0.03)] px-4 py-3 text-sm text-dental-secondary w-full text-center">
            Signed in as {{ user?.email }}.
          </div>

          <p v-if="errorMsg" class="rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 w-full text-center">{{ errorMsg }}</p>
          <p v-if="successMsg" class="rounded-[1rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 w-full text-center">{{ successMsg }}</p>

          <div class="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
            <button type="submit" class="btn-primary w-full" :disabled="saving">
              {{ saving ? 'Updating password...' : hasUpdatedPassword ? 'Save new password' : 'Unlock admin access' }}
            </button>
            <NuxtLink v-if="hasUpdatedPassword" to="/admin-profile" class="btn-secondary !justify-center">Back to profile</NuxtLink>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRoute, useSeoMeta } from '#imports'
import { useAuth } from '~/composables/useAuth.js'

definePageMeta({ middleware: 'auth' })

const route = useRoute()
const { hasUpdatedPassword, updateOwnPassword, user } = useAuth()

const saving = ref(false)
const errorMsg = ref('')
const successMsg = ref('')
const form = reactive({
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
})

const submitPasswordChange = async () => {
  errorMsg.value = ''
  successMsg.value = ''

  if (form.newPassword.length < 8) {
    errorMsg.value = 'Use a password with at least 8 characters.'
    return
  }

  if (form.newPassword !== form.confirmPassword) {
    errorMsg.value = 'The new password and confirmation do not match.'
    return
  }

  saving.value = true

  try {
    await updateOwnPassword(form.currentPassword, form.newPassword)
    Object.assign(form, { currentPassword: '', newPassword: '', confirmPassword: '' })
    successMsg.value = 'Password updated successfully.'

    const redirectTarget = typeof route.query.redirect === 'string' ? route.query.redirect : '/admin-product'
    await navigateTo(redirectTarget)
  } catch (error) {
    const code = error?.code ?? ''

    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/invalid-login-credentials':
      case 'auth/wrong-password':
        errorMsg.value = 'The current password is incorrect.'
        break
      case 'auth/weak-password':
        errorMsg.value = 'Firebase rejected the new password as too weak. Try a longer password with mixed character types.'
        break
      case 'auth/too-many-requests':
        errorMsg.value = 'Too many failed attempts. Wait a moment and try again.'
        break
      default:
        errorMsg.value = 'Password update failed. Please try again.'
    }
  } finally {
    saving.value = false
  }
}

useSeoMeta({
  title: 'Change Password',
  description: 'Update the admin password for the Wise Heritage dashboard.',
  robots: 'noindex, nofollow',
})
</script>
