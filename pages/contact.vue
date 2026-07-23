<template>
  <div class="section-pad">
    <section class="shell grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
      <div>
        <h1 class="headline mt-6 max-w-2xl">Contact Us for Clinic Product Enquiries and Support</h1>

        <div class="mt-8 space-y-4">
          <a v-for="channel in contactChannels" :key="channel.label" :href="channel.href" target="_blank" rel="noopener" class="surface-panel block p-5">
            <p class="text-sm font-bold uppercase tracking-[0.16em] text-dental-blue">{{ channel.label }}</p>
            <p class="mt-3 text-2xl font-semibold">{{ channel.value }}</p>
            <p class="mt-2 text-sm leading-7 text-dental-secondary">{{ channel.note }}</p>
          </a>
        </div>

        <div class="surface-panel-dark mt-6 p-6">
          <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#9fe0d1]">Office</p>
          <p class="mt-4 text-lg leading-8 text-white/76">{{ siteConfig.addressLines.join(', ') }}</p>
          <p class="mt-4 text-sm leading-7 text-white/58">{{ siteConfig.businessHours.join(' • ') }}</p>
        </div>
      </div>

      <div id="contact-form" class="surface-panel scroll-mt-[calc(var(--nav-offset)+1.5rem)] p-6 sm:p-8 lg:sticky lg:top-28 lg:self-start">
        <div>
          <h2 class="font-heading text-4xl">Enquiry form</h2>
          <Transition name="fade" mode="out-in">
            <div v-if="submitted" key="success" class="py-16 text-center">
              <p class="text-sm font-bold uppercase tracking-[0.16em] text-dental-blue">Sent</p>
              <h3 class="mt-4 font-heading text-4xl">Your message is on its way.</h3>
              <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">We’ll route it to the right sales or service team and follow up within few business days.</p>
              <button type="button" class="btn-primary mt-8" @click="submitted = false">Send another enquiry</button>
            </div>

            <form v-else key="form" class="mt-8 space-y-5" @submit.prevent="submitForm">
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="mb-1.5 block text-sm font-medium text-dental-text">Full name <span class="text-red-500">*</span></label>
                <input id="contact-name" v-model="form.name" type="text" required placeholder="Dr. Ahmad bin Yusof" class="input-field" />
              </div>
              <div>
                <label for="contact-email" class="mb-1.5 block text-sm font-medium text-dental-text">Email address <span class="text-red-500">*</span></label>
                <input id="contact-email" v-model="form.email" type="email" required placeholder="you@clinic.com.my" class="input-field" />
              </div>
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-phone" class="mb-1.5 block text-sm font-medium text-dental-text">Phone / WhatsApp</label>
                <input id="contact-phone" v-model="form.phone" type="tel" placeholder="+60 12 345 6789" class="input-field" />
              </div>
              <div>
                <label for="contact-clinic" class="mb-1.5 block text-sm font-medium text-dental-text">Clinic / Company</label>
                <input id="contact-clinic" v-model="form.clinic" type="text" placeholder="Klinik Pergigian..." class="input-field" />
              </div>
            </div>
            <div>
              <label for="contact-subject" class="mb-1.5 block text-sm font-medium text-dental-text">Enquiry type <span class="text-red-500">*</span></label>
              <select id="contact-subject" v-model="form.subject" required class="input-field">
                <option value="" disabled>Select enquiry type</option>
                <option>Product enquiry</option>
                <option>Request a quotation</option>
                <option>Equipment service / repair</option>
                <option>Clinic fit-out planning</option>
                <option>Training and support</option>
              </select>
            </div>
            <div>
              <label for="contact-message" class="mb-1.5 block text-sm font-medium text-dental-text">Message <span class="text-red-500">*</span></label>
              <textarea id="contact-message" v-model="form.message" required rows="6" class="input-field resize-none" placeholder="Tell us what you are considering, the products involved, or the issue you need resolved."></textarea>
            </div>
            <label class="flex items-start gap-3 text-sm leading-7 text-dental-secondary">
              <input v-model="form.consent" type="checkbox" required class="mt-1 h-4 w-4 accent-dental-blue" />
              <span>I consent to Wise Heritage contacting me about this enquiry.</span>
            </label>
            <p v-if="submitError" class="rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ submitError }}</p>
            <button type="submit" class="btn-primary w-full" :disabled="submitting">
              {{ submitting ? 'Sending...' : 'Send enquiry' }}
            </button>
            </form>
          </Transition>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'
import { useHead, useSeoMeta } from '#imports'
import { useSiteContent } from '~/composables/useSiteContent.js'

const { $db } = useNuxtApp()
const { contactChannels, loadCompanyProfile, siteConfig } = useSiteContent()

const submitted = ref(false)
const submitting = ref(false)
const submitError = ref('')
const form = reactive({
  name: '',
  email: '',
  phone: '',
  clinic: '',
  subject: '',
  message: '',
  consent: false,
})

const submitForm = async () => {
  submitting.value = true
  submitError.value = ''
  try {
    await addDoc(collection($db, 'enquiries'), {
      name: form.name,
      email: form.email,
      phone: form.phone,
      clinic: form.clinic,
      subject: form.subject,
      message: form.message,
      submittedAt: new Date().toISOString(),
    })
    submitted.value = true
    Object.assign(form, { name: '', email: '', phone: '', clinic: '', subject: '', message: '', consent: false })
  } catch {
    submitError.value = 'Failed to send your enquiry. Please try WhatsApp or email us directly.'
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  loadCompanyProfile()
})

const BASE = 'https://wiseheritage.com.my'
const PAGE = `${BASE}/contact`
const DESC = 'Contact Wise Heritage — Malaysia\'s authorised EMS dental equipment distributor — for AIRFLOW® air polisher pricing, PIEZON® ultrasonic scaler enquiries, GBT equipment quotes, and after-sales technical support.'

useSeoMeta({
  title: 'Contact — EMS AIRFLOW® & PIEZON® Dental Equipment Enquiries Malaysia',
  description: DESC,
  ogUrl: PAGE,
  ogType: 'website',
  ogTitle: 'Contact Wise Heritage | EMS Dental Equipment Enquiries Malaysia',
  ogDescription: DESC,
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: 'Contact Wise Heritage | EMS Dental Equipment Malaysia',
  twitterDescription: DESC,
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  link: [{ rel: 'canonical', href: PAGE }],
  script: [
    {
      type: 'application/ld+json',
      key: 'local-business',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://wiseheritage.com.my/#local-business',
        name: 'Wise Heritage Sdn Bhd',
        url: 'https://wiseheritage.com.my',
        telephone: '+60126419856',
        email: 'whdent3909@yahoo.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Lot 18, Jalan Astaka U8/82, Bukit Jelutong Business Centre',
          addressLocality: 'Shah Alam',
          addressRegion: 'Selangor',
          postalCode: '40150',
          addressCountry: 'MY',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 3.1085,
          longitude: 101.5342,
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '18:00',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Saturday'],
            opens: '09:00',
            closes: '13:00',
          },
        ],
        parentOrganization: { '@id': 'https://wiseheritage.com.my/#organization' },
      }),
    },
  ],
})
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.24s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
