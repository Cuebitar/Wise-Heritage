<template>
  <div class="section-pad">
    <section class="shell grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
      <div>
        <span class="eyebrow-light">Contact</span>
        <h1 class="headline mt-6 max-w-2xl">Open the fastest route to a quote, service request, or product recommendation.</h1>
        <p class="section-copy mt-6 max-w-xl">
          Use WhatsApp when speed matters, email when you have documents to share, or the enquiry form when you want us to triage the request properly.
        </p>

        <div class="mt-8 space-y-4">
          <a v-for="channel in contactChannels" :key="channel.label" :href="channel.href" target="_blank" rel="noopener" class="surface-panel block p-5">
            <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ channel.label }}</p>
            <p class="mt-3 text-2xl font-semibold">{{ channel.value }}</p>
            <p class="mt-2 text-sm leading-7 text-dental-secondary">{{ channel.note }}</p>
          </a>
        </div>

        <div class="surface-panel-dark mt-6 p-6">
          <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9fe0d1]">Office</p>
          <p class="mt-4 text-lg leading-8 text-white/76">{{ siteConfig.addressLines.join(', ') }}</p>
          <p class="mt-4 text-sm leading-7 text-white/58">{{ siteConfig.businessHours.join(' • ') }}</p>
        </div>
      </div>

      <div class="surface-panel p-6 sm:p-8">
        <h2 class="font-heading text-4xl">Enquiry form</h2>
        <Transition name="fade" mode="out-in">
          <div v-if="submitted" key="success" class="py-16 text-center">
            <p class="text-[10px] font-bold uppercase tracking-[0.3em] text-dental-blue">Sent</p>
            <h3 class="mt-4 font-heading text-4xl">Your message is on its way.</h3>
            <p class="mx-auto mt-4 max-w-md text-sm leading-7 text-dental-secondary">We’ll route it to the right sales or service team and follow up within one business day.</p>
            <button type="button" class="btn-primary mt-8" @click="submitted = false">Send another enquiry</button>
          </div>

          <form v-else key="form" class="mt-8 space-y-5" @submit.prevent="submitForm">
            <div class="grid gap-5 sm:grid-cols-2">
              <input v-model="form.name" type="text" required placeholder="Full name" class="input-field" />
              <input v-model="form.email" type="email" required placeholder="Email address" class="input-field" />
            </div>
            <div class="grid gap-5 sm:grid-cols-2">
              <input v-model="form.phone" type="tel" placeholder="Phone / WhatsApp" class="input-field" />
              <input v-model="form.clinic" type="text" placeholder="Clinic / Company" class="input-field" />
            </div>
            <select v-model="form.subject" required class="input-field">
              <option value="" disabled>Select enquiry type</option>
              <option>Product enquiry</option>
              <option>Request a quotation</option>
              <option>Equipment service / repair</option>
              <option>Clinic fit-out planning</option>
              <option>Training and support</option>
            </select>
            <textarea v-model="form.message" required rows="6" class="input-field resize-none" placeholder="Tell us what you are considering, the products involved, or the issue you need resolved."></textarea>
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
    </section>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'
import { useSeoMeta } from '#imports'
import { contactChannels, siteConfig } from '~/data/site.js'

const { $db } = useNuxtApp()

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

useSeoMeta({
  title: 'Contact',
  description: 'Contact Wise Heritage by WhatsApp, email, or enquiry form for dental equipment quotes, support, and product guidance.',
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
