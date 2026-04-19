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
  legalName: 'Wise Heritage Sdn. Bhd.',
  description:
    'Wise Heritage is a Malaysia-based dental equipment distributor and EMS-focused clinical partner, connecting practices with premium prophylaxis systems, service support, and procurement guidance.',
  domain: 'https://wiseheritage.com.my',
  whatsappNumber: '60123456789',
  whatsappLink:
    'https://wa.me/60123456789?text=Hello%20Wise%20Heritage%2C%20I%20would%20like%20to%20enquire%20about%20your%20EMS%20dental%20equipment.',
  email: 'hello@wiseheritage.com.my',
  phone: '+603 1234 5678',
  mobile: '+6012 345 6789',
  addressLines: [
    'Lot 18, Jalan Astaka U8/82',
    'Bukit Jelutong Business Centre',
    '40150 Shah Alam, Selangor',
  ],
  businessHours: [
    'Monday to Friday, 9:00am to 6:00pm',
    'Saturday, 9:00am to 1:00pm',
  ],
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
    label: 'WhatsApp concierge',
    value: '+60 12 345 6789',
    href: siteConfig.whatsappLink,
    note: 'Fastest route for product availability and quotes',
  },
  {
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: 'Share tender lists, floor plans, and purchasing briefs',
  },
  {
    label: 'Office line',
    value: siteConfig.phone,
    href: 'tel:+60312345678',
    note: 'For service coordination and general enquiries',
  },
]
