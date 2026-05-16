import { computed } from 'vue'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { contactChannels as defaultContactChannels, getSiteConfig, primaryStats, siteConfig as defaultSiteConfig } from '~/data/site.js'

const COMPANY_SETTINGS_COLLECTION = 'settings'
const COMPANY_SETTINGS_DOCUMENT = 'companyProfile'

export const useSiteContent = () => {
  const siteSettings = useState('site_settings', () => getSiteConfig())
  const siteSettingsLoaded = useState('site_settings_loaded', () => false)
  const siteSettingsLoading = useState('site_settings_loading', () => false)
  const siteSettingsError = useState('site_settings_error', () => '')

  const normalizeList = (input, fallback) => {
    if (Array.isArray(input)) {
      const cleaned = input.map((item) => String(item).trim()).filter(Boolean)
      return cleaned.length ? cleaned : fallback
    }

    if (typeof input === 'string') {
      const cleaned = input
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean)
      return cleaned.length ? cleaned : fallback
    }

    return fallback
  }

  const hydrateSettings = (payload = {}) => {
    siteSettings.value = getSiteConfig({
      ...payload,
      addressLines: normalizeList(payload.addressLines, defaultSiteConfig.addressLines),
      businessHours: normalizeList(payload.businessHours, defaultSiteConfig.businessHours),
      socialLinks: {
        ...defaultSiteConfig.socialLinks,
        ...(payload.socialLinks ?? {}),
      },
    })
  }

  const loadCompanyProfile = async (force = false) => {
    if (siteSettingsLoaded.value && !force) return siteSettings.value
    if (siteSettingsLoading.value) return siteSettings.value

    if (import.meta.server) {
      return siteSettings.value
    }

    const { $db } = useNuxtApp()

    siteSettingsLoading.value = true
    siteSettingsError.value = ''

    try {
      const snapshot = await getDoc(doc($db, COMPANY_SETTINGS_COLLECTION, COMPANY_SETTINGS_DOCUMENT))
      hydrateSettings(snapshot.exists() ? snapshot.data() : {})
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

    const normalizedPayload = {
      ...payload,
      addressLines: normalizeList(payload.addressLines, defaultSiteConfig.addressLines),
      businessHours: normalizeList(payload.businessHours, defaultSiteConfig.businessHours),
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
        note: 'Fastest route for product availability and quotes',
      },
      {
        label: 'Email',
        value: current.contactEmail || current.email,
        href: `mailto:${current.contactEmail || current.email}`,
        note: 'Share tender lists, floor plans, and purchasing briefs',
      },
      {
        label: 'Office line',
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
