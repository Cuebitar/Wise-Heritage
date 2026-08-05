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
      style="background: linear-gradient(135deg, #1fa866, #138a54)"
      title="Enquire on WhatsApp"
      aria-label="Enquire on WhatsApp"
    >
      <svg class="h-7 w-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useHead, useRoute } from '#imports'
import { useSiteContent } from '~/composables/useSiteContent.js'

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
    { name: 'description', content: () => siteConfig.value.description },
    { property: 'og:site_name', content: () => siteConfig.value.brand },
  ],
  script: [
    {
      type: 'application/ld+json',
      key: 'global-schema',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': ['Organization', 'LocalBusiness'],
            '@id': 'https://wiseheritage.com.my/#organization',
            name: 'Wise Heritage Sdn Bhd',
            legalName: 'Wise Heritage Sdn Bhd',
            url: 'https://wiseheritage.com.my',
            foundingDate: '1996',
            logo: {
              '@type': 'ImageObject',
              url: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Flogo.png?alt=media&token=4bf614db-1570-4ad4-99cc-d51dc6adb5d6',
              width: 600,
              height: 440,
            },
            image: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Flogo.png?alt=media&token=4bf614db-1570-4ad4-99cc-d51dc6adb5d6',
            telephone: '+60126419856',
            email: 'whdent3909@yahoo.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'No.123-1, Jalan PJU1A/41B Selangor Pusat Dagangan NZX, Ara Damansara',
              addressLocality: 'Petaling Jaya',
              addressRegion: 'Selangor',
              postalCode: '47301',
              addressCountry: 'MY',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 3.115910799374133,
              longitude: 101.58885668662049,
            },
            hasMap: 'https://www.google.com/maps/search/?api=1&query=Wise+Heritage+Sdn+Bhd&query_place_id=0x31cc4d05b675df65:0x1dfa22a4a5fad83f',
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
            areaServed: {
              '@type': 'Country',
              name: 'Malaysia',
            },
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+60126419856',
              contactType: 'sales',
              availableLanguage: ['English'],
              areaServed: 'MY',
            },
            sameAs: [
              'https://www.facebook.com/wiseheritage/?locale=ms_MY',
            ],
            identifier: [
              { '@type': 'PropertyValue', name: 'SSM Registration No.', value: '199601031557' },
              { '@type': 'PropertyValue', name: 'SSM Registration No. (Legacy)', value: '403909-A' },
              { '@type': 'PropertyValue', name: 'MOF Registration No.', value: '357-00051429' },
              { '@type': 'PropertyValue', name: 'MDA Establishment License No.', value: 'MDA-4285-WDP123' },
              { '@type': 'PropertyValue', name: 'GDPMD Certificate No. (BSI)', value: 'FS608578' },
            ],
            description:
              'Wise Heritage is Malaysia\'s sole authorised distributor for EMS Dental (Switzerland) — supplying AIRFLOW® prophylaxis systems, PIEZON® scalers, and Guided Biofilm Therapy equipment to dental clinics nationwide.',
          },
          {
            '@type': 'WebSite',
            '@id': 'https://wiseheritage.com.my/#website',
            url: 'https://wiseheritage.com.my',
            name: 'Wise Heritage',
            description: 'Malaysia\'s dedicated EMS Dental equipment distributor — prophylaxis systems, scalers, and clinical support.',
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
