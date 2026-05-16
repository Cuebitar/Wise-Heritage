<template>
  <div class="section-pad">
    <AdminAccountHeader
      eyebrow="Admin profile"
      title="Account settings and company profile."
      description="Manage the signed-in admin identity, keep the contact channels current, and update the company details that feed public-facing pages."
    />

    <section class="shell mt-10 grid gap-8 xl:grid-cols-[0.88fr_1.12fr]">
      <div class="space-y-8">
        <div class="surface-panel p-6 sm:p-8">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p class="section-kicker">Authentication</p>
              <h2 class="mt-3 font-heading text-4xl">Admin Account</h2>
            </div>
          </div>

          <form class="mt-8 space-y-5" @submit.prevent="saveAccount">
            <div>
              <label for="display-name" class="mb-1.5 block text-sm font-medium text-dental-text">Display Name</label>
              <input
                id="display-name"
                v-model="accountForm.displayName"
                type="text"
                class="input-field"
                placeholder="Admin display name"
              />
            </div>

            <div>
              <label for="account-email" class="mb-1.5 block text-sm font-medium text-dental-text">Admin Email</label>
              <input
                id="account-email"
                v-model="accountForm.email"
                type="email"
                required
                autocomplete="email"
                class="input-field"
                placeholder="admin@wiseheritage.com.my"
              />
            </div>

            <div v-if="hasUpdateEmail">
              <label for="account-password" class="mb-1.5 block text-sm font-medium text-dental-text">Current password</label>
              <input
                id="account-password"
                v-model="accountForm.currentPassword"
                type="password"
                autocomplete="current-password"
                class="input-field"
                placeholder="Required only when changing the login email"
              />
              <p class="mt-2 text-sm text-dental-secondary">Firebase requires recent sign-in before an email update can be saved.</p>
            </div>

            <p v-if="accountError" class="rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ accountError }}</p>
            <p v-if="accountSuccess" class="rounded-[1rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{{ accountSuccess }}</p>

            <button type="submit" class="btn-primary" :disabled="savingAccount">
              {{ savingAccount ? 'Saving account...' : 'Save account details' }}
            </button>
          </form>
        </div>

        <div class="surface-panel-dark p-6 sm:p-8">
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Live status</p>
          <h2 class="mt-4 font-heading text-4xl leading-[0.96]">What this page controls.</h2>
          <div class="mt-6 space-y-4 text-sm leading-7 text-white/72">
            <p>The account form updates the signed-in Firebase Authentication user, including display name and login email.</p>
            <p>The company profile form writes to a single Firestore document used for the About page, Contact page, footer, floating WhatsApp CTA, and shared site metadata.</p>
            <p v-if="siteSettingsError" class="rounded-[1rem] border border-red-200/30 bg-red-400/10 px-4 py-3 text-red-100">
              {{ siteSettingsError }}
            </p>
          </div>
        </div>
      </div>

      <div class="surface-panel p-6 sm:p-8">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="section-kicker">Public company details</p>
            <h2 class="mt-3 font-heading text-4xl">About and contact content</h2>
          </div>
        </div>

        <form class="mt-8 space-y-6" @submit.prevent="saveCompany">
          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label for="brand" class="mb-1.5 block text-sm font-medium text-dental-text">Brand name</label>
              <input id="brand" v-model="companyForm.brand" type="text" class="input-field" />
            </div>
            <div>
              <label for="subbrand" class="mb-1.5 block text-sm font-medium text-dental-text">Subbrand</label>
              <input id="subbrand" v-model="companyForm.subbrand" type="text" class="input-field" />
            </div>
            <div>
              <label for="legal-name" class="mb-1.5 block text-sm font-medium text-dental-text">Legal name</label>
              <input id="legal-name" v-model="companyForm.legalName" type="text" class="input-field" />
            </div>
            <div>
              <label for="domain" class="mb-1.5 block text-sm font-medium text-dental-text">Domain</label>
              <input id="domain" v-model="companyForm.domain" type="url" class="input-field" placeholder="https://example.com" />
            </div>
          </div>

          <div>
            <label for="site-description" class="mb-1.5 block text-sm font-medium text-dental-text">Site description</label>
            <textarea id="site-description" v-model="companyForm.description" rows="4" class="input-field resize-none" />
          </div>

          <div>
            <label for="about-description" class="mb-1.5 block text-sm font-medium text-dental-text">About page introduction</label>
            <textarea id="about-description" v-model="companyForm.aboutDescription" rows="5" class="input-field resize-none" />
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label for="primary-email" class="mb-1.5 block text-sm font-medium text-dental-text">Primary email</label>
              <input id="primary-email" v-model="companyForm.email" type="email" class="input-field" />
            </div>
            <div>
              <label for="contact-email" class="mb-1.5 block text-sm font-medium text-dental-text">Public contact email</label>
              <input id="contact-email" v-model="companyForm.contactEmail" type="email" class="input-field" />
            </div>
            <div>
              <label for="phone" class="mb-1.5 block text-sm font-medium text-dental-text">Office line</label>
              <input id="phone" v-model="companyForm.phone" type="text" class="input-field" />
            </div>
            <div>
              <label for="mobile" class="mb-1.5 block text-sm font-medium text-dental-text">Contact number</label>
              <input id="mobile" v-model="companyForm.mobile" type="text" class="input-field" />
            </div>
            <div>
              <label for="whatsapp-number" class="mb-1.5 block text-sm font-medium text-dental-text">WhatsApp number</label>
              <input id="whatsapp-number" v-model="companyForm.whatsappNumber" type="text" class="input-field" placeholder="60123456789" />
            </div>
            <div>
              <label for="whatsapp-message" class="mb-1.5 block text-sm font-medium text-dental-text">WhatsApp prefill message</label>
              <input id="whatsapp-message" v-model="companyForm.whatsappPrefillMessage" type="text" class="input-field" />
            </div>
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label for="address-lines" class="mb-1.5 block text-sm font-medium text-dental-text">Address lines</label>
              <textarea
                id="address-lines"
                v-model="companyForm.addressLines"
                rows="5"
                class="input-field resize-none"
                placeholder="One line per row"
              />
            </div>
            <div>
              <label for="business-hours" class="mb-1.5 block text-sm font-medium text-dental-text">Business hours</label>
              <textarea
                id="business-hours"
                v-model="companyForm.businessHours"
                rows="5"
                class="input-field resize-none"
                placeholder="One line per row"
              />
            </div>
          </div>

          <div class="grid gap-5 md:grid-cols-2">
            <div>
              <label for="facebook" class="mb-1.5 block text-sm font-medium text-dental-text">Facebook URL</label>
              <input id="facebook" v-model="companyForm.socialLinks.facebook" type="url" class="input-field" />
            </div>
            <div>
              <label for="instagram" class="mb-1.5 block text-sm font-medium text-dental-text">Instagram URL</label>
              <input id="instagram" v-model="companyForm.socialLinks.instagram" type="url" class="input-field" />
            </div>
            <div>
              <label for="linkedin" class="mb-1.5 block text-sm font-medium text-dental-text">LinkedIn URL</label>
              <input id="linkedin" v-model="companyForm.socialLinks.linkedin" type="url" class="input-field" />
            </div>
            <div>
              <label for="youtube" class="mb-1.5 block text-sm font-medium text-dental-text">YouTube URL</label>
              <input id="youtube" v-model="companyForm.socialLinks.youtube" type="url" class="input-field" />
            </div>
          </div>

          <p v-if="companyError" class="rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ companyError }}</p>
          <p v-if="companySuccess" class="rounded-[1rem] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{{ companySuccess }}</p>

          <button type="submit" class="btn-primary" :disabled="savingCompany || siteSettingsLoading">
            {{ savingCompany ? 'Saving company details...' : 'Save company profile' }}
          </button>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref, computed } from 'vue'
import { useSeoMeta } from '#imports'
import { useAuth } from '~/composables/useAuth.js'
import { useSiteContent } from '~/composables/useSiteContent.js'

definePageMeta({ middleware: ['auth', 'password-update'] })

const { updateOwnEmail, updateOwnProfile, user } = useAuth()
const {
  loadCompanyProfile,
  saveCompanyProfile,
  siteConfig,
  siteSettingsError,
  siteSettingsLoading,
} = useSiteContent()

const savingAccount = ref(false)
const savingCompany = ref(false)
const accountError = ref('')
const accountSuccess = ref('')
const companyError = ref('')
const companySuccess = ref('')

const accountForm = reactive({
  displayName: '',
  email: '',
  currentPassword: '',
})

const companyForm = reactive({
  brand: '',
  subbrand: '',
  legalName: '',
  description: '',
  aboutDescription: '',
  domain: '',
  email: '',
  contactEmail: '',
  phone: '',
  mobile: '',
  whatsappNumber: '',
  whatsappPrefillMessage: '',
  addressLines: '',
  businessHours: '',
  socialLinks: {
    facebook: '',
    instagram: '',
    linkedin: '',
    youtube: '',
  },
})

const hasUpdateEmail = computed(() => {
  return user.value?.email !== accountForm.email
})

const fillForms = () => {
  accountForm.displayName = user.value?.displayName ?? ''
  accountForm.email = user.value?.email ?? ''
  accountForm.currentPassword = ''

  companyForm.brand = siteConfig.value.brand ?? ''
  companyForm.subbrand = siteConfig.value.subbrand ?? ''
  companyForm.legalName = siteConfig.value.legalName ?? ''
  companyForm.description = siteConfig.value.description ?? ''
  companyForm.aboutDescription = siteConfig.value.aboutDescription ?? ''
  companyForm.domain = siteConfig.value.domain ?? ''
  companyForm.email = siteConfig.value.email ?? ''
  companyForm.contactEmail = siteConfig.value.contactEmail ?? ''
  companyForm.phone = siteConfig.value.phone ?? ''
  companyForm.mobile = siteConfig.value.mobile ?? ''
  companyForm.whatsappNumber = siteConfig.value.whatsappNumber ?? ''
  companyForm.whatsappPrefillMessage = siteConfig.value.whatsappPrefillMessage ?? ''
  companyForm.addressLines = (siteConfig.value.addressLines ?? []).join('\n')
  companyForm.businessHours = (siteConfig.value.businessHours ?? []).join('\n')
  companyForm.socialLinks.facebook = siteConfig.value.socialLinks?.facebook ?? ''
  companyForm.socialLinks.instagram = siteConfig.value.socialLinks?.instagram ?? ''
  companyForm.socialLinks.linkedin = siteConfig.value.socialLinks?.linkedin ?? ''
  companyForm.socialLinks.youtube = siteConfig.value.socialLinks?.youtube ?? ''
}

const saveAccount = async () => {
  savingAccount.value = true
  accountError.value = ''
  accountSuccess.value = ''

  try {
    if (accountForm.displayName !== (user.value?.displayName ?? '')) {
      await updateOwnProfile({ displayName: accountForm.displayName })
    }

    if (accountForm.email !== (user.value?.email ?? '')) {
      if (!accountForm.currentPassword) {
        throw Object.assign(new Error('Current password required.'), { code: 'auth/requires-current-password' })
      }

      await updateOwnEmail(accountForm.email, accountForm.currentPassword)
    }

    accountForm.currentPassword = ''
    accountSuccess.value = 'Admin account details saved.'
  } catch (error) {
    switch (error?.code ?? '') {
      case 'auth/requires-current-password':
        accountError.value = 'Enter the current password before changing the login email.'
        break
      case 'auth/email-already-in-use':
        accountError.value = 'That email address is already being used by another Firebase user.'
        break
      case 'auth/invalid-email':
        accountError.value = 'The email address format is invalid.'
        break
      case 'auth/invalid-credential':
      case 'auth/invalid-login-credentials':
      case 'auth/wrong-password':
        accountError.value = 'The current password is incorrect.'
        break
      default:
        accountError.value = 'Failed to save admin account details.'
    }
  } finally {
    savingAccount.value = false
  }
}

const saveCompany = async () => {
  savingCompany.value = true
  companyError.value = ''
  companySuccess.value = ''

  try {
    await saveCompanyProfile({
      brand: companyForm.brand,
      subbrand: companyForm.subbrand,
      legalName: companyForm.legalName,
      description: companyForm.description,
      aboutDescription: companyForm.aboutDescription,
      domain: companyForm.domain,
      email: companyForm.email,
      contactEmail: companyForm.contactEmail,
      phone: companyForm.phone,
      mobile: companyForm.mobile,
      whatsappNumber: companyForm.whatsappNumber,
      whatsappPrefillMessage: companyForm.whatsappPrefillMessage,
      addressLines: companyForm.addressLines,
      businessHours: companyForm.businessHours,
      socialLinks: {
        facebook: companyForm.socialLinks.facebook,
        instagram: companyForm.socialLinks.instagram,
        linkedin: companyForm.socialLinks.linkedin,
        youtube: companyForm.socialLinks.youtube,
      },
    })

    companySuccess.value = 'Company profile saved and reflected across the site.'
    fillForms()
  } catch (error) {
    companyError.value = error?.message ?? 'Failed to save company profile.'
  } finally {
    savingCompany.value = false
  }
}

onMounted(async () => {
  await loadCompanyProfile()
  fillForms()
})

useSeoMeta({
  title: 'Admin Profile',
  description: 'Update the Wise Heritage admin account and public company profile.',
  robots: 'noindex, nofollow',
})
</script>
