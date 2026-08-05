// Editorial metadata for each known product category, keyed by the exact
// `category` string stored on Firestore product documents. Slugs here are the
// single source of truth for /products/category/[slug] routing, the sitemap
// endpoint, and internal links from /products and product detail pages.
export interface CategoryMeta {
  slug: string
  kicker: string
  title: string
  metaTitle: string
  description: string
  intro: string
}

export const categoryMeta: Record<string, CategoryMeta> = {
  'AIRFLOW® Prophylaxis Systems': {
    slug: 'airflow-prophylaxis-systems',
    kicker: 'AIRFLOW® Systems',
    title: 'AIRFLOW® Prophylaxis Systems',
    metaTitle: 'AIRFLOW® Prophylaxis Systems Malaysia — EMS Guided Biofilm Therapy',
    description: 'EMS AIRFLOW® Prophylaxis Systems in Malaysia — the devices behind Guided Biofilm Therapy (GBT), from the AIRFLOW® Prophylaxis Master to mobile treatment stations. Sold and supported by Wise Heritage, Malaysia\'s authorised EMS dental distributor.',
    intro: 'AIRFLOW® Prophylaxis Systems are the core devices behind Guided Biofilm Therapy (GBT) — EMS\'s protocol for removing biofilm, stain, and early calculus with air, water, and fine-grain powder instead of traditional scraping. This range covers the treatment units and mobile stations clinics build their prophylaxis workflow around, engineered in Switzerland for consistent output and simpler in-room ergonomics. As Malaysia\'s sole authorised EMS Dental distributor, Wise Heritage supplies genuine, MDA-registered AIRFLOW® systems with installation, GBT protocol training, and after-sales service included.',
  },
  'AIRFLOW® Handpieces': {
    slug: 'airflow-handpieces',
    kicker: 'AIRFLOW® Handpieces',
    title: 'AIRFLOW® Handpieces',
    metaTitle: 'AIRFLOW® Handpieces Malaysia — EMS Air Polishing & PERIOFLOW®',
    description: 'EMS AIRFLOW® handpieces and PERIOFLOW® nozzles for supra- and subgingival air polishing, available in Malaysia through Wise Heritage — the authorised EMS dental equipment distributor.',
    intro: 'AIRFLOW® handpieces are the delivery instruments for EMS air polishing — directing the air, water, and powder mix that AIRFLOW® systems use to clear biofilm and stain from tooth surfaces. This range includes the PERIOFLOW® nozzle line, purpose-built for subgingival access up to 4mm into the periodontal pocket without the discomfort of traditional subgingival scaling. Genuine EMS handpieces from Wise Heritage are backed by the manufacturer\'s warranty chain and MDA registration, with fitting and maintenance guidance included.',
  },
  'AIRFLOW® POWDER': {
    slug: 'airflow-powder',
    kicker: 'AIRFLOW® Powders',
    title: 'AIRFLOW® Prophylaxis Powders',
    metaTitle: 'AIRFLOW® Prophylaxis Powder Malaysia — EMS PLUS & Comfort Powders',
    description: 'EMS AIRFLOW® prophylaxis powders in Malaysia, including PLUS powder formulations for supra- and subgingival biofilm removal. Genuine, MDA-registered stock from Wise Heritage.',
    intro: 'AIRFLOW® prophylaxis powders are the consumable half of every GBT appointment — formulated by EMS in different grain sizes and compositions to match the treatment, from comfortable supragingival stain removal to gentler subgingival applications. Getting the right powder for the right indication is part of what makes the GBT protocol consistent from patient to patient. Wise Heritage stocks the genuine EMS powder range for Malaysian clinics, with guidance on matching powder formulation to treatment type as part of standard onboarding.',
  },
  'PIEZON®': {
    slug: 'piezon',
    kicker: 'PIEZON® Systems',
    title: 'PIEZON® Ultrasonic Scaler Systems',
    metaTitle: 'PIEZON® Ultrasonic Scaler Malaysia — EMS No Pain Technology',
    description: 'EMS PIEZON® ultrasonic scaler systems in Malaysia, built on PIEZON® NO PAIN technology for more comfortable scaling. Supplied and supported by Wise Heritage, the authorised EMS dental distributor.',
    intro: 'PIEZON® systems are EMS\'s built-in ultrasonic scaling platforms, engineered around PIEZON® NO PAIN technology — a linear ultrasonic motion designed to reduce the discomfort typically associated with scaling. These are the treatment-room units clinics install as their primary scaling platform, often paired with AIRFLOW® systems in combined units for a full prophylaxis workflow. Wise Heritage supplies genuine, MDA-registered PIEZON® systems in Malaysia with installation, calibration, and operator training included.',
  },
  'PIEZON® Handpieces': {
    slug: 'piezon-handpieces',
    kicker: 'PIEZON® Handpieces',
    title: 'PIEZON® Handpieces',
    metaTitle: 'PIEZON® Handpieces Malaysia — EMS Ultrasonic Scaling',
    description: 'EMS PIEZON® handpieces for ultrasonic scaling, available in Malaysia through Wise Heritage — genuine equipment with fitting and after-sales support.',
    intro: 'PIEZON® handpieces carry the ultrasonic scaling motion from a PIEZON® system to the tip in the clinician\'s hand — the interface that determines feel, balance, and control chairside. EMS engineers these to work specifically with PIEZON® NO PAIN technology, keeping the linear ultrasonic motion consistent from unit to tip. Wise Heritage supplies genuine PIEZON® handpieces in Malaysia, matched correctly to your existing system, with fitting and maintenance guidance included.',
  },
  'PIEZON® Instrument': {
    slug: 'piezon-instrument',
    kicker: 'PIEZON® Instruments',
    title: 'PIEZON® Scaling Instruments',
    metaTitle: 'PIEZON® Scaling Instruments Malaysia — EMS Tips & Inserts',
    description: 'EMS PIEZON® scaling, perio slim, and implant/restoration instruments for Malaysian dental clinics — genuine tips and inserts supplied by Wise Heritage.',
    intro: 'PIEZON® instruments are the tips and inserts that attach to PIEZON® handpieces for specific clinical tasks — general scaling, perio slim instruments for narrower subgingival access, and dedicated implant and restoration instruments designed not to damage implant surfaces or restorative margins. Matching the right instrument to the right procedure is part of what keeps PIEZON® scaling both effective and comfortable. Wise Heritage stocks the genuine EMS instrument range in Malaysia, with guidance on selecting and maintaining the right set for your practice.',
  },
  Accessories: {
    slug: 'accessories',
    kicker: 'Accessories',
    title: 'EMS Dental Accessories',
    metaTitle: 'EMS Dental Accessories Malaysia — Disclosing & GBT Consumables',
    description: 'EMS dental accessories and GBT consumables for Malaysian clinics, including disclosing agents, supplied by Wise Heritage — the authorised EMS dental distributor.',
    intro: 'Accessories cover the smaller consumables and support items that round out a GBT-based prophylaxis workflow — including disclosing agents used to make biofilm visible to both clinician and patient before treatment begins. These are the practical, repeat-purchase items that keep an EMS-equipped treatment room running day to day. Wise Heritage supplies genuine EMS accessories in Malaysia alongside the equipment they support.',
  },
  'Scalers & Polishers': {
    slug: 'scalers-polishers',
    kicker: 'Scalers & Polishers',
    title: 'Scalers & Polishers',
    metaTitle: 'EMS Scalers & Polishers Malaysia — Wise Heritage',
    description: 'EMS scaling and polishing equipment for Malaysian dental clinics, supplied by Wise Heritage — the authorised EMS dental distributor.',
    intro: 'This range covers EMS scaling and polishing equipment supplied by Wise Heritage for Malaysian dental clinics, backed by genuine manufacturer warranty and local after-sales support.',
  },
}

const fallbackSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[®™]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export const categorySlug = (categoryName: string): string =>
  categoryMeta[categoryName]?.slug ?? fallbackSlug(categoryName)

export const categoryNameFromSlug = (slug: string): string | undefined =>
  Object.keys(categoryMeta).find((name) => categoryMeta[name].slug === slug)

export const subcategorySlug = (value: string): string => fallbackSlug(value)
