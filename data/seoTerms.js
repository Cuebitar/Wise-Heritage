/**
 * data/seoTerms.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Brand → generic search-term bridge.
 *
 * The catalog is written in EMS's brand vocabulary (AIRFLOW®, PIEZON®, PERIOFLOW®,
 * Guided Biofilm Therapy). Buyers and AI assistants search the generic vocabulary
 * ("dental air polisher Malaysia", "ultrasonic scaler supplier"). Search engines do
 * not reliably infer that AIRFLOW® *is* an air polisher, so the equivalence has to be
 * stated in titles, descriptions, keywords, and structured data.
 *
 * This file is the one place that mapping lives. Pages import from here rather than
 * hard-coding synonyms, so the brand/generic pairing can never drift between the
 * rendered copy and the JSON-LD.
 *
 * Exports:
 *  - genericTermsFor(product)  — ranked generic search terms for one product
 *  - genericLabelFor(product)  — the single best generic noun, Title Case
 *  - SITE_GENERIC_TERMS        — site-wide list for Organization.knowsAbout
 *
 * Usage:
 *   import { genericLabelFor, genericTermsFor } from '~/data/seoTerms.js'
 * ─────────────────────────────────────────────────────────────────────────────
 */

/**
 * Ordered rules, most specific first. The first rule whose `match` regex hits the
 * product's combined name + category + subcategory wins.
 *
 * `terms[0]` doubles as the display label, so it is written in Title Case and kept
 * to a natural noun phrase — it is rendered into <title> and og:title.
 *
 * Order matters, and the brand rules are deliberately narrow. Powders come first
 * because powder SKUs carry AIRFLOW in the name; PIEZON is matched on the brand alone
 * (never on the bare word "handpiece" or "scaler") so that PIEZON® NO PAIN, which is a
 * PIEZON® *Handpiece*, is not swept up by the AIRFLOW handpiece rule below it.
 */
const TERM_RULES = [
  {
    match: /powder/i,
    terms: [
      'Dental Prophylaxis Powder',
      'air polishing powder',
      'prophy powder',
      'dental cleaning powder',
      'erythritol prophylaxis powder',
    ],
  },
  {
    match: /disclos/i,
    terms: [
      'Dental Biofilm Disclosing Agent',
      'plaque disclosing solution',
      'biofilm discloser',
      'dental disclosing tablet',
    ],
  },
  {
    // Brand-only match, on purpose — see the ordering note above.
    match: /piezon/i,
    terms: [
      'Dental Ultrasonic Scaler',
      'piezo scaler',
      'ultrasonic scaling unit',
      'dental scaler',
      'teeth scaling machine',
    ],
  },
  {
    // Handpieces and portable units — a distinct buying intent from the tabletop unit.
    match: /handpiece|handy|portable air polishing|perioflow|nozzle/i,
    terms: [
      'Dental Air Polisher Handpiece',
      'portable air polisher',
      'air polishing handpiece',
      'dental air polisher',
      'air polishing unit',
    ],
  },
  {
    // Tabletop / standalone air polishing systems — the primary "air polisher" intent.
    match: /airflow|prophylaxis system|gbt device|air polish/i,
    terms: [
      'Dental Air Polisher',
      'air polishing unit',
      'air polishing machine',
      'dental air polishing system',
      'prophy jet',
      'teeth cleaning machine',
    ],
  },
  {
    // Generic scaler wording, reached only when no brand rule above claimed the product.
    match: /scaler|scaling/i,
    terms: [
      'Dental Ultrasonic Scaler',
      'piezo scaler',
      'ultrasonic scaling unit',
      'dental scaler',
      'teeth scaling machine',
    ],
  },
  {
    match: /mobile station|cart|trolley/i,
    terms: [
      'Dental Equipment Cart',
      'mobile dental station',
      'dental equipment trolley',
    ],
  },
]

/** Used when nothing matches — still generic, still useful, never brand-only. */
const FALLBACK_TERMS = [
  'Dental Prophylaxis Equipment',
  'dental clinic equipment',
  'dental hygiene equipment',
]

/**
 * Builds the haystack a rule is tested against. Category is frequently empty on
 * Firestore-sourced products, so name and subcategory have to carry the match.
 *
 * @param {{ name?: string, category?: string, subcategory?: string }} product
 * @returns {string}
 */
const searchable = (product) =>
  [product?.name, product?.category, product?.subcategory].filter(Boolean).join(' ')

/**
 * Generic search terms for a product, most important first.
 *
 * @param {{ name?: string, category?: string, subcategory?: string } | null | undefined} product
 * @returns {string[]}
 */
export const genericTermsFor = (product) => {
  if (!product) return [...FALLBACK_TERMS]
  const haystack = searchable(product)
  const rule = TERM_RULES.find((entry) => entry.match.test(haystack))
  return [...(rule ? rule.terms : FALLBACK_TERMS)]
}

/**
 * The single best generic noun for a product, in Title Case — safe to drop straight
 * into a <title> or og:title. Lowercase it at prose call sites.
 *
 * @param {{ name?: string, category?: string, subcategory?: string } | null | undefined} product
 * @returns {string}
 */
export const genericLabelFor = (product) => genericTermsFor(product)[0]

/**
 * Site-wide generic vocabulary. Emitted as Organization.knowsAbout so an assistant
 * asked "who supplies dental air polishers in Malaysia" has an explicit, machine
 * readable answer rather than having to infer it from brand names.
 */
export const SITE_GENERIC_TERMS = [
  'dental air polisher',
  'air polishing unit',
  'dental ultrasonic scaler',
  'dental prophylaxis powder',
  'air polishing powder',
  'dental prophylaxis equipment',
  'Guided Biofilm Therapy',
  'dental equipment supplier Malaysia',
]
