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
/**
 * Postal address, geo point, and opening hours live here in structured form and are
 * deliberately NOT admin-editable. They feed both the visible address/hours text and
 * the Organization / LocalBusiness JSON-LD, so a single structured source means the
 * rendered page and the structured data can never drift apart.
 */
export const address = {
  streetAddress: 'No.123-1, Jalan PJU1A/41B Selangor Pusat Dagangan NZX',
  neighbourhood: 'Ara Damansara',
  addressLocality: 'Petaling Jaya',
  addressRegion: 'Selangor',
  postalCode: '47301',
  addressCountry: 'MY',
}

export const geo = {
  latitude: 3.115910799374133,
  longitude: 101.58885668662049,
}

/** 24-hour times, so they can be emitted straight into schema.org openingHours. */
export const openingHours = [
  { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  { days: ['Saturday'], opens: '09:00', closes: '13:00' },
]

const DAY_ORDER = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

/** '18:00' -> '6:00pm' */
const formatTime = (value) => {
  const [hours, minutes] = String(value).split(':').map(Number)
  const period = hours >= 12 ? 'pm' : 'am'
  const hour12 = hours % 12 === 0 ? 12 : hours % 12
  return `${hour12}:${String(minutes).padStart(2, '0')}${period}`
}

/** ['Monday'...'Friday'] -> 'Monday to Friday'; a single day is returned as-is. */
const formatDays = (days) => {
  if (days.length === 1) return days[0]
  const indices = days.map((day) => DAY_ORDER.indexOf(day))
  const isContiguous = indices.every((value, index) => index === 0 || value === indices[index - 1] + 1)
  return isContiguous && days.length > 2 ? `${days[0]} to ${days[days.length - 1]}` : days.join(', ')
}

/** Display lines derived from `address` — used by the footer and contact page. */
export const buildAddressLines = (source = address) =>
  [
    source.streetAddress,
    source.neighbourhood,
    `${source.postalCode} ${source.addressLocality}, ${source.addressRegion}`,
  ].filter(Boolean)

/**
 * '+6012-6419856' -> '+60126419856'. Phone numbers are stored in a human-readable
 * form for display, but schema.org and `tel:` links want E.164.
 */
export const toE164 = (value) => String(value ?? '').replace(/[^\d+]/g, '')

/** Display strings derived from `openingHours`. */
export const buildBusinessHours = (source = openingHours) =>
  source.map((slot) => `${formatDays(slot.days)}, ${formatTime(slot.opens)} to ${formatTime(slot.closes)}`)

export const siteConfig = {
  brand: 'Wise Heritage',
  legalName: 'Wise Heritage Sdn Bhd',
  // Sitewide fallback meta description. Pairs each EMS brand name with the generic
  // noun buyers search for — "AIRFLOW® air polishers", not "AIRFLOW® systems" — so the
  // brand/category equivalence is stated, not inferred. See data/seoTerms.js.
  description:
    'Wise Heritage is the Authorised Representative of EMS Dental in Malaysia — AIRFLOW® dental air polishers, PIEZON® ultrasonic scalers, Guided Biofilm Therapy (GBT) equipment, prophylaxis powders, and consumables for dental clinics across Malaysia.',
  // Rendered as the second intro paragraph on /about, and editable from the admin
  // profile page. The first paragraph there is fixed in code because it carries the
  // regulatory positioning claim ("Authorised Representative"), which should not be
  // changed without review.
  aboutDescription:
    'We provide more than advanced technology. Every practice we work with receives complete implementation support — from consultation and installation to clinical training, technical service, and an ongoing partnership that lasts well beyond delivery.',
  domain: 'https://wiseheritage.com.my',
  whatsappNumber: '60126419856',
  email: 'whdent3909@yahoo.com',
  contactEmail: 'whdent3909@yahoo.com',
  phone: '+603 7887 6928',
  mobile: '+6012-6419856',
  whatsappPrefillMessage: 'Hello Wise Heritage, I would like to enquire about your EMS dental equipment.',
  address,
  geo,
  openingHours,
  addressLines: buildAddressLines(),
  businessHours: buildBusinessHours(),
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
    // Address and opening hours are code-owned: ignore anything stored remotely so
    // the visible text and the JSON-LD always come from the same structured source.
    address: siteConfig.address,
    geo: siteConfig.geo,
    openingHours: siteConfig.openingHours,
    addressLines: siteConfig.addressLines,
    businessHours: siteConfig.businessHours,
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
