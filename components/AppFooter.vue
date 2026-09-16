<template>
  <!-- ================================================================
       APP FOOTER
       Four-column layout: brand blurb, navigation, contact details,
       and a fast-enquiry CTA card. Uses a deep navy background.

       Key contrast fix: the "Fast Enquiry" card previously used the
       light surface-panel class inside the dark footer, causing text
       to be nearly invisible. It now uses a dark transparent panel
       (bg-white/[0.07]) so all text reads clearly at high contrast.
       ================================================================ -->
  <footer class="mt-16 border-t border-[rgba(19,54,74,0.12)] bg-[rgba(10,33,49,0.98)] text-white">
    <div class="shell py-14">
      <div class="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">

        <!-- Licences & registrations column -->
        <div>
          <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Licences &amp; Registrations</p>
          <dl class="mt-5 space-y-4 text-sm">
            <div>
              <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">Co. Registration No.</dt>
              <dd class="mt-0.5 text-white/80">199601031557</dd>
            </div>
            <div>
              <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">MOF Registration No.</dt>
              <dd class="mt-0.5 text-white/80">357-00051429</dd>
            </div>
            <div>
              <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">MDA Establishment Licence</dt>
              <dd class="mt-0.5 text-white/80">MDA-4285-WDP123</dd>
            </div>
            <div>
              <dt class="text-xs font-semibold uppercase tracking-[0.12em] text-white/40">GDPMD Certified — BSI</dt>
              <dd class="mt-0.5 text-white/80">FS608578</dd>
            </div>
          </dl>
        </div>

        <!-- Navigation links column -->
        <div>
          <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-white/70">Navigate</h3>
          <div class="mt-5 space-y-3 text-sm text-white/80">
            <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="block transition hover:text-[#9fe0d1]">
              {{ link.label }}
            </NuxtLink>
          </div>
        </div>

        <!-- Contact details column -->
        <div>
          <h3 class="text-sm font-bold uppercase tracking-[0.18em] text-white/70">Contact</h3>
          <div class="mt-5 space-y-3 text-sm text-white/80">
            <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="block transition hover:text-[#9fe0d1]">Contact us on WhatsApp</a>
            <a :href="`mailto:${siteConfig.contactEmail || siteConfig.email}`" class="block transition hover:text-[#9fe0d1]">{{ siteConfig.contactEmail || siteConfig.email }}</a>
            <a :href="`tel:${String(siteConfig.phone ?? '').replace(/[^\d+]/g, '')}`" class="block transition hover:text-[#9fe0d1]">{{ siteConfig.phone }}</a>
            <!-- Address at slightly lower opacity as secondary info -->
            <a
              href="https://www.google.com/maps/search/?api=1&query=Wise+Heritage+Sdn+Bhd&query_place_id=0x31cc4d05b675df65:0x1dfa22a4a5fad83f"
              target="_blank"
              rel="noopener"
              class="block pt-2 leading-6 text-white/65 transition hover:text-[#9fe0d1]"
              >{{ siteConfig.addressLines.join(', ') }}</a
            >
          </div>
        </div>

        <!-- Fast Enquiry CTA card
             CONTRAST FIX: uses a dark transparent bg-white/[0.07] panel
             instead of the light surface-panel class which was causing
             white text to appear nearly invisible on the grayish overlay. -->
        <div class="rounded-[2rem] border border-white/12 bg-white/[0.07] backdrop-blur">
          <div class="p-6">
            <p class="text-sm font-bold uppercase tracking-[0.18em] text-[#9fe0d1]">Fast enquiry</p>
            <!-- Text at /85 opacity for strong readability on dark background -->
            <p class="mt-4 text-sm leading-7 text-white/85">Send us your clinic list, product shortlist, or service issue and we'll route it to the right team.</p>
            <div class="mt-6 space-y-3">
              <a :href="siteConfig.whatsappLink" target="_blank" rel="noopener" class="btn-primary !flex !w-full !justify-center !px-4 !py-3">Open WhatsApp</a>
              <!-- Secondary button with explicit white text for dark footer context -->
              <NuxtLink to="/contact#contact-form" class="btn-secondary !flex !w-full !justify-center !px-4 !py-3 !text-white !border-white/20 !bg-white/10">Use contact form</NuxtLink>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Copyright bar -->
    <div class="border-t border-white/10">
      <!-- Bottom-right is kept clear of the floating WhatsApp button (fixed, 56px at
           right-5/bottom-7 in app.vue): padded to the side when this row is horizontal,
           and below it once the row stacks. -->
      <div class="shell flex flex-col gap-2 py-5 pb-24 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between sm:pb-5">
        <p class="flex items-center gap-2.5">
          <img src="/brand-logo.svg" alt="Wise Heritage logo" class="h-8 w-8 shrink-0" width="32" height="32" />
          <span>© {{ new Date().getFullYear() }} {{ siteConfig.legalName }}. All rights reserved.</span>
        </p>
        <p class="flex items-center gap-4 sm:pr-20">
          <span>Authorised Representative of EMS Dental in Malaysia.</span>
          <NuxtLink to="/privacy-policy" class="underline underline-offset-2 transition hover:text-[#9fe0d1]">Privacy Policy</NuxtLink>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
/**
 * AppFooter.vue
 * ─────────────────────────────────────────────────────────────────────────────
 * Site-wide footer component rendered at the bottom of every page via app.vue.
 *
 * Sections:
 *  1. Brand blurb   — company positioning and EMS partner label
 *  2. Navigation    — quick links mirroring the top navbar
 *  3. Contact       — WhatsApp, email, phone, and address
 *  4. Fast enquiry  — dual CTA: WhatsApp + contact form
 *
 * Design note: All columns sit inside a deep navy footer (bg-[rgba(10,33,49,0.98)]).
 * The fast-enquiry card intentionally avoids the light surface-panel class and
 * uses bg-white/[0.07] so white text remains clearly readable.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { useSiteContent } from '~/composables/useSiteContent.js'

const { siteConfig } = useSiteContent()

/** Footer navigation links — mirrors the top navbar set. */
const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Catalog' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]
</script>
