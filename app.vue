<template>
  <div class="relative flex min-h-screen flex-col overflow-x-clip">
    <div class="pointer-events-none fixed inset-0 -z-10">
      <div class="absolute left-[-12%] top-10 h-72 w-72 rounded-full bg-[rgba(159,224,209,0.2)] blur-3xl"></div>
      <div class="absolute bottom-10 right-[-6%] h-80 w-80 rounded-full bg-[rgba(207,166,109,0.14)] blur-3xl"></div>
    </div>

    <AppNavbar v-if="!hidePublicChrome" />

    <main :class="['flex-1', hidePublicChrome ? 'pt-0' : 'pt-[var(--nav-offset)]']">
      <ScrollMotionScope>
        <NuxtPage />
      </ScrollMotionScope>
    </main>

    <AppFooter v-if="!hidePublicChrome" />

    <a
      v-if="!hidePublicChrome"
      :href="siteConfig.whatsappLink"
      target="_blank"
      rel="noopener"
      class="fixed bottom-7 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full text-white shadow-[0_20px_40px_rgba(31,168,102,0.35)] transition duration-300 hover:-translate-y-1 sm:bottom-5 sm:right-5"
      style="background: linear-gradient(135deg, #198752, #128752)"
      title="Enquire on WhatsApp"
      aria-label="Enquire on WhatsApp"
    >
      <svg class="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useHead, useRoute } from '#imports'
import { useSiteContent } from '~/composables/useSiteContent.js'
import { siteConfig as siteDefaults, toE164 } from '~/data/site.js'
import { SITE_GENERIC_TERMS } from '~/data/seoTerms.js'

const { siteConfig, loadCompanyProfile } = useSiteContent()
const route = useRoute()

const hidePublicChrome = computed(() => route.path.startsWith('/admin'))

onMounted(() => {
  loadCompanyProfile()
})

useHead({
  bodyAttrs: {
    class: 'text-dental-text',
  },
  meta: [
    // SEO copy is intentionally NOT admin-editable — it comes from data/site.js so
    // the description crawlers see is reviewed in code, not changed from the admin
    // panel. Individual pages override this via their own useSeoMeta().
    { name: 'description', content: siteDefaults.description },
    { property: 'og:site_name', content: () => siteConfig.value.brand },
  ],
  // Getter, so the graph re-renders whenever the company profile changes. The profile
  // is loaded during SSR by plugins/companyProfile.js, so crawlers receive the same
  // contact details that the page displays — they can no longer drift apart.
  script: () => [
    {
      type: 'application/ld+json',
      key: 'global-schema',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['Organization', 'LocalBusiness'],
            '@id': 'https://wiseheritage.com.my/#organization',
            name: siteConfig.value.legalName,
            legalName: siteConfig.value.legalName,
            url: siteConfig.value.domain,
            foundingDate: '1996',
            logo: {
              '@type': 'ImageObject',
              // Served from our own domain rather than a Firebase Storage download URL: the
              // bucket was the dev project and the token-bearing link is not a stable
              // canonical asset for search engines.
              url: `${siteConfig.value.domain}/logo-schema.png`,
              width: 512,
              height: 512,
            },
            image: `${siteConfig.value.domain}/logo-schema.png`,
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
            hasMap: 'https://www.google.com/maps/search/?api=1&query=Wise+Heritage+Sdn+Bhd&query_place_id=0x31cc4d05b675df65:0x1dfa22a4a5fad83f',
            openingHoursSpecification: siteConfig.value.openingHours.map((slot) => ({
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: slot.days,
              opens: slot.opens,
              closes: slot.closes,
            })),
            areaServed: {
              '@type': 'Country',
              name: 'Malaysia',
            },
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: toE164(siteConfig.value.phone),
              contactType: 'sales',
              availableLanguage: ['English'],
              areaServed: 'MY',
            },
            // Only non-empty social profiles — an empty string is invalid schema.
            sameAs: Object.values(siteConfig.value.socialLinks ?? {}).filter(Boolean),
            identifier: [
              { '@type': 'PropertyValue', name: 'SSM Registration No.', value: '199601031557' },
              { '@type': 'PropertyValue', name: 'SSM Registration No. (Legacy)', value: '403909-A' },
              { '@type': 'PropertyValue', name: 'MOF Registration No.', value: '357-00051429' },
              { '@type': 'PropertyValue', name: 'MDA Establishment License No.', value: 'MDA-9923-W126' },
              { '@type': 'PropertyValue', name: 'GDPMD Certificate No. (BSI)', value: 'FS608578' },
            ],
            // knowsAbout carries the generic equipment vocabulary. An assistant asked
            // "who supplies dental air polishers in Malaysia" can match this entity
            // without already knowing AIRFLOW® is a brand of air polisher.
            knowsAbout: SITE_GENERIC_TERMS,
            description:
              'Wise Heritage is the Authorised Representative of EMS Dental (Switzerland) in Malaysia — supplying AIRFLOW® dental air polishers (air polishing units), PIEZON® ultrasonic scalers, prophylaxis powders, and consumables to dental clinics nationwide.',
          },
          {
            '@type': 'WebSite',
            '@id': 'https://wiseheritage.com.my/#website',
            url: siteConfig.value.domain,
            name: siteConfig.value.brand,
            alternateName: siteConfig.value.legalName,
            description: 'Authorised Representative of EMS Dental in Malaysia — dental air polishers, ultrasonic scalers, prophylaxis powders, and consumables.',
            publisher: { '@id': 'https://wiseheritage.com.my/#organization' },
            inLanguage: 'en-MY',
            potentialAction: {
              '@type': 'SearchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: 'https://wiseheritage.com.my/products?q={search_term_string}',
              },
              'query-input': 'required name=search_term_string',
            },
          },
        ],
      }),
    },
  ],
})
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
