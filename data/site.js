/**
 * data/site.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Central configuration file for Wise Heritage site-wide constants.
 *
 * Exports:
 *  - siteConfig      — Brand, contact, domain, and address details
 *  - primaryStats    — Hero section stat pills (value + label)
 *  - contactChannels — Structured list of CTA contact methods used on the
 *                      homepage contact section and the /contact page
 *
 * Usage:
 *   import { siteConfig, primaryStats, contactChannels } from '~/data/site.js'
 *
 * NOTE: Update whatsappNumber and whatsappLink together when the business
 * number changes. The link uses wa.me format with a pre-filled message.
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * Core site configuration object used globally across layouts, pages,
 * and the footer/navbar components.
 *
 * @type {{
 *   brand: string,
 *   subbrand: string,
 *   legalName: string,
 *   description: string,
 *   domain: string,
 *   whatsappNumber: string,
 *   whatsappLink: string,
 *   email: string,
 *   phone: string,
 *   mobile: string,
 *   addressLines: string[],
 *   businessHours: string[],
 * }}
 */
export const siteConfig = {
  brand: 'Wise Heritage',
  subbrand: 'EMS Clinical Systems',
  legalName: 'Wise Heritage Sdn Bhd',
  description:
    'Wise Heritage is Malaysia\'s authorised EMS dental equipment distributor — AIRFLOW® air polishing systems, PIEZON® ultrasonic scalers, Guided Biofilm Therapy (GBT) equipment, and prophylaxis accessories for dental clinics across Malaysia.',
  aboutDescription:
    'Wise Heritage positions itself as the specialist layer between ambitious clinics and high-performance equipment. We focus on EMS systems, clinical planning, and after-sales service that stays close to the realities of treatment-room operations.',
  domain: 'https://wiseheritage.com.my',
  whatsappNumber: '60126419856',
  email: 'whdent3909@yahoo.com',
  contactEmail: 'whdent3909@yahoo.com',
  phone: '+6012-6419856',
  mobile: '+6012-6419856',
  whatsappPrefillMessage: 'Hello Wise Heritage, I would like to enquire about your EMS dental equipment.',
  addressLines: [
    'No.123-1, Jalan PJU1A/41B Selangor Pusat Dagangan NZX',
    'Ara Damansara',
    '47301 Petaling Jaya, Selangor',
  ],
  businessHours: [
    'Monday to Friday, 9:00am to 6:00pm',
    'Saturday, 9:00am to 1:00pm',
  ],
  socialLinks: {
    facebook: 'https://www.facebook.com/wiseheritage/?locale=ms_MY',
    instagram: '',
    linkedin: '',
    youtube: '',
  },
}

export const buildWhatsappLink = (config = siteConfig) => {
  const baseNumber = String(config.whatsappNumber ?? '').replace(/\D/g, '')
  const message = encodeURIComponent(
    config.whatsappPrefillMessage || 'Hello Wise Heritage, I would like to enquire about your products.',
  )

  if (!baseNumber) return '#'
  return `https://wa.me/${baseNumber}?text=${message}`
}

export const getSiteConfig = (overrides = {}) => {
  const merged = {
    ...siteConfig,
    ...overrides,
    socialLinks: {
      ...siteConfig.socialLinks,
      ...(overrides.socialLinks ?? {}),
    },
    addressLines: overrides.addressLines ?? siteConfig.addressLines,
    businessHours: overrides.businessHours ?? siteConfig.businessHours,
  }

  merged.whatsappLink = buildWhatsappLink(merged)
  return merged
}

/**
 * Headline statistics displayed as pill cards in the hero section.
 * Each entry renders a large value and a brief descriptive label.
 *
 * @type {Array<{ value: string, label: string }>}
 */
export const primaryStats = [
  { value: '20+', label: 'Years supporting Malaysian clinics' },
  { value: '500+', label: 'Practice partners nationwide' },
  { value: '24h', label: 'Priority technical response window' },
]

/**
 * Contact channel definitions used on the homepage and /contact page.
 * Each channel maps to a CTA block with a label, visible value, href, and note.
 *
 * @type {Array<{ label: string, value: string, href: string, note: string }>}
 */
export const contactChannels = [
  {
    label: 'WhatsApp',
    value: '+6012-6419856',
    href: buildWhatsappLink(siteConfig),
    note: 'Fastest route for product availability and quotes',
  },
  {
    label: 'Email',
    value: siteConfig.contactEmail,
    href: `mailto:${siteConfig.contactEmail}`,
    note: 'For detailed enquiries, quotations, and documentation',
  },
  {
    label: 'Direct line',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`,
    note: 'For service coordination and general enquiries',
  },
]
