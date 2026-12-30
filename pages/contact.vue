<template>
  <div class="section-pad">
    <section class="shell flex flex-col gap-8 lg:grid lg:grid-cols-[0.88fr_1.12fr]">
      <div class="order-1 lg:col-start-1 lg:row-start-1">
        <h1 class="headline mt-6 max-w-2xl">Contact Us for Clinic Product Enquiries and Support</h1>

        <div class="mt-8 space-y-4">
          <a v-for="channel in contactChannels" :key="channel.label" :href="channel.href" target="_blank" rel="noopener" class="surface-panel block p-5">
            <p class="text-sm font-bold uppercase tracking-[0.16em] text-dental-blue">{{ channel.label }}</p>
            <p class="mt-3 text-2xl font-semibold">{{ channel.value }}</p>
            <p class="mt-2 text-sm leading-7 text-dental-secondary">{{ channel.note }}</p>
          </a>
        </div>
      </div>

      <div id="contact-form" class="surface-panel order-2 scroll-mt-[calc(var(--nav-offset)+1.5rem)] p-6 sm:p-8 lg:order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:sticky lg:top-28 lg:self-start">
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
              <span>I consent to Wise Heritage contacting me about this enquiry, in accordance with the <NuxtLink to="/privacy-policy" class="underline underline-offset-2">Privacy Policy</NuxtLink>.</span>
            </label>
            <p v-if="submitError" class="rounded-[1rem] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{{ submitError }}</p>
            <button type="submit" class="btn-primary w-full" :disabled="submitting">
              {{ submitting ? 'Sending...' : 'Send enquiry' }}
            </button>
            </form>
          </Transition>
        </div>
      </div>

      <div class="surface-panel-dark order-3 p-6 lg:order-3 lg:col-start-1 lg:row-start-2">
        <a
          href="https://www.google.com/maps/search/?api=1&query=Wise+Heritage+Sdn+Bhd&query_place_id=0x31cc4d05b675df65:0x1dfa22a4a5fad83f"
          target="_blank"
          rel="noopener"
          class="block"
        >
          <p class="text-sm font-bold uppercase tracking-[0.16em] text-[#9fe0d1]">Office</p>
          <p class="mt-4 text-lg leading-8 text-white/76">{{ siteConfig.addressLines.join(', ') }}</p>
          <p class="mt-4 text-sm leading-7 text-white/58">{{ siteConfig.businessHours.join(' • ') }}</p>
        </a>
        <div class="mt-5 aspect-[4/3] w-full overflow-hidden rounded-[1rem] sm:aspect-video">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1991.9599151243974!2d101.58885668662049!3d3.115910799374133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31cc4d05b675df65%3A0x1dfa22a4a5fad83f!2sWise%20Heritage%20Sdn%20Bhd!5e0!3m2!1sen!2smy!4v1785683978877!5m2!1sen!2smy"
            class="h-full w-full border-0"
            title="Wise Heritage office location"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useHead, useSeoMeta } from '#imports'
import { useSiteContent } from '~/composables/useSiteContent.js'
import { toE164 } from '~/data/site.js'

const { $ensureFirebase } = useNuxtApp()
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
    // Imported here rather than statically: NuxtLink prefetches this page's chunk from
    // every page that links to it, and a static import would drag Firestore along.
    const [{ db }, { addDoc, collection }] = await Promise.all([
      $ensureFirebase(),
      import('firebase/firestore'),
    ])
    await addDoc(collection(db, 'enquiries'), {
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
  // Warm up Firebase (and App Check's reCAPTCHA token) once the page is idle, so the
  // submit isn't waiting on the SDK download — without putting it on the render path.
  const warmUp = () => $ensureFirebase().catch(() => {})
  if ('requestIdleCallback' in window) window.requestIdleCallback(warmUp, { timeout: 4000 })
  else setTimeout(warmUp, 2000)
})

const BASE = 'https://wiseheritage.com.my'
const PAGE = `${BASE}/contact`
const DESC = 'Contact Wise Heritage in Malaysia for EMS AIRFLOW® and PIEZON® quotes, powder and consumable orders, and technical support.'

useSeoMeta({
  title: 'Contact — EMS Equipment Enquiries Malaysia',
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
  // Getter so the contact details here always match what the page renders — both
  // read the same siteConfig, which is loaded during SSR by plugins/companyProfile.js.
  script: () => [
    {
      type: 'application/ld+json',
      key: 'local-business',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://wiseheritage.com.my/#local-business',
        name: siteConfig.value.legalName,
        url: siteConfig.value.domain,
        telephone: toE164(siteConfig.value.phone),
        email: siteConfig.value.contactEmail || siteConfig.value.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: [siteConfig.value.address.streetAddress, siteConfig.value.address.neighbourhood]
            .filter(Boolean)
            .join(', '),
          addressLocality: siteConfig.value.address.addressLocality,
          addressRegion: siteConfig.value.address.addressRegion,
          postalCode: siteConfig.value.address.postalCode,
          addressCountry: siteConfig.value.address.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.value.geo.latitude,
          longitude: siteConfig.value.geo.longitude,
        },
        openingHoursSpecification: siteConfig.value.openingHours.map((slot) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: slot.days,
          opens: slot.opens,
          closes: slot.closes,
        })),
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
