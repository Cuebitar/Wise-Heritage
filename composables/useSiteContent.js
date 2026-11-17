import { computed } from 'vue'
import { contactChannels as defaultContactChannels, getSiteConfig, primaryStats, siteConfig as defaultSiteConfig } from '~/data/site.js'

const COMPANY_SETTINGS_COLLECTION = 'settings'
const COMPANY_SETTINGS_DOCUMENT = 'companyProfile'

export const useSiteContent = () => {
  const siteSettings = useState('site_settings', () => getSiteConfig())
  const siteSettingsLoaded = useState('site_settings_loaded', () => false)
  const siteSettingsLoading = useState('site_settings_loading', () => false)
  const siteSettingsError = useState('site_settings_error', () => '')

  // Address and opening hours are no longer part of the stored payload — getSiteConfig
  // always sources them from data/site.js so they stay in step with the JSON-LD.
  const hydrateSettings = (payload = {}) => {
    siteSettings.value = getSiteConfig({
      ...payload,
      socialLinks: {
        ...defaultSiteConfig.socialLinks,
        ...(payload.socialLinks ?? {}),
      },
    })
  }

  // Reads through /api/company-profile (Admin SDK) rather than the client Firestore
  // SDK, so this resolves during SSR as well as in the browser. Previously it bailed
  // out on the server, which meant crawlers only ever saw the data/site.js defaults
  // and admin edits appeared as a post-hydration swap.
  const loadCompanyProfile = async (force = false) => {
    if (siteSettingsLoaded.value && !force) return siteSettings.value
    if (siteSettingsLoading.value) return siteSettings.value

    siteSettingsLoading.value = true
    siteSettingsError.value = ''

    try {
      const payload = await $fetch('/api/company-profile')
      hydrateSettings(payload ?? {})
      siteSettingsLoaded.value = true
    } catch (error) {
      siteSettingsError.value = error?.message ?? 'Failed to load company profile.'
    } finally {
      siteSettingsLoading.value = false
    }

    return siteSettings.value
  }

  const saveCompanyProfile = async (payload) => {
    const { $db } = useNuxtApp()
    // Loaded on demand — this composable is used on every public page, which must
    // not pull the Firestore SDK into their bundle just for this admin-only save.
    const { doc, serverTimestamp, setDoc } = await import('firebase/firestore')

    const normalizedPayload = {
      ...payload,
      socialLinks: {
        ...defaultSiteConfig.socialLinks,
        ...(payload.socialLinks ?? {}),
      },
      updatedAt: serverTimestamp(),
    }

    await setDoc(doc($db, COMPANY_SETTINGS_COLLECTION, COMPANY_SETTINGS_DOCUMENT), normalizedPayload, { merge: true })
    hydrateSettings(normalizedPayload)
    siteSettingsLoaded.value = true
    return siteSettings.value
  }

  const contactChannels = computed(() => {
    const current = siteSettings.value

    return [
      {
        label: 'WhatsApp',
        value: current.mobile || defaultContactChannels[0].value,
        href: current.whatsappLink,
        note: 'Fastest route for product availability and quotes (During working hours)',
      },
      {
        label: 'Email',
        value: current.contactEmail || current.email,
        href: `mailto:${current.contactEmail || current.email}`,
        note: 'For detailed enquiries, quotations, and documentation',
      },
      {
        label: 'Direct line',
        value: current.phone,
        href: `tel:${String(current.phone ?? '').replace(/[^\d+]/g, '')}`,
        note: 'For service coordination and general enquiries',
      },
    ]
  })

  const socialLinks = computed(() => siteSettings.value.socialLinks ?? defaultSiteConfig.socialLinks)

  return {
    siteConfig: siteSettings,
    contactChannels,
    socialLinks,
    primaryStats,
    siteSettingsLoaded,
    siteSettingsLoading,
    siteSettingsError,
    loadCompanyProfile,
    saveCompanyProfile,
  }
}
