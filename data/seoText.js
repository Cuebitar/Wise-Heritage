/**
 * data/seoText.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Length-aware builders for <title> and meta description.
 *
 * Google truncates titles past ~60 characters and descriptions past ~160, and site
 * audits flag both. Product names in the catalog vary from 11 to 60 characters, so a
 * fixed template ("Name | Generic Malaysia | Wise Heritage") overflows on most SKUs.
 * These helpers try progressively shorter variants and keep the richest one that fits.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const TITLE_MAX = 60
export const DESC_MAX = 160

const BRAND = 'Wise Heritage'

/** Returns the first candidate that fits `max`, or the shortest one trimmed to fit. */
export const pickFitting = (candidates, max) => {
  const list = candidates.filter(Boolean)
  const fit = list.find((c) => c.length <= max)
  if (fit) return fit
  const shortest = list.reduce((a, b) => (b.length < a.length ? b : a))
  return truncateWords(shortest, max)
}

const TRAILING_PUNCTUATION = /[\s,;:—–-]/

/** Drops trailing whitespace and separators so the ellipsis follows a word. */
const trimTrailing = (text) => {
  let end = text.length
  while (end > 0 && TRAILING_PUNCTUATION.test(text[end - 1])) end--
  return text.slice(0, end)
}

/** Cuts at a word boundary and adds an ellipsis, never exceeding `max`. */
export const truncateWords = (text, max) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${trimTrailing(lastSpace > max * 0.5 ? cut.slice(0, lastSpace) : cut)}…`
}

/** First sentence of a block of copy, whitespace-collapsed. */
const firstSentence = (text = '') => {
  const clean = text.replace(/\s+/g, ' ').trim()
  const match = clean.match(/^.+?[.!?](?=\s|$)/)
  return match ? match[0] : clean
}

/**
 * Full product <title> (the page opts out of the global titleTemplate). Prefers
 * keeping the generic search noun + "Malaysia" over the brand suffix, since the brand
 * is already carried by og:site_name and Google often appends it anyway.
 */
export const productTitle = (name, genericLabel) => {
  const g = genericLabel
  // "NO LED Handpiece — Universal PIEZON® Original Handpiece EN-041" is too long to fit
  // whole; flip it so the model number survives instead of being truncated away.
  const [variant, model] = name.split(' — ')
  // Drop variant words the model already says ("NO LED Handpiece" → "NO LED").
  const modelWords = new Set((model ?? '').toLowerCase().split(/\s+/))
  const variantShort = variant.split(/\s+/).filter((w) => !modelWords.has(w.toLowerCase())).join(' ')
  const variantSuffix = variantShort ? ` (${variantShort})` : ''
  const flipped = model ? `${model}${variantSuffix}` : ''
  return pickFitting(
    [
      `${name} | ${g} Malaysia | ${BRAND}`,
      `${name} | ${g} Malaysia`,
      `${name} | ${g} | ${BRAND}`,
      `${name} | ${g}`,
      `${name} | ${BRAND}`,
      name,
      flipped && `${flipped} | ${BRAND}`,
      flipped,
    ],
    TITLE_MAX,
  )
}

/**
 * Product meta description: "<Name> — EMS <generic> in Malaysia. <first sentence>
 * From Wise Heritage, …" — each optional part is added only while it still fits.
 */
export const productDescription = (name, genericLabel, shortDescription) => {
  const lead = `${name} — EMS ${genericLabel.toLowerCase()} in Malaysia.`
  const sentence = firstSentence(shortDescription)
  const tails = [
    ` From ${BRAND}, EMS Dental's Authorised Representative.`,
    ` Supplied by ${BRAND}.`,
  ]

  let desc = lead
  if (sentence) {
    const room = DESC_MAX - desc.length - 1
    if (sentence.length <= room) desc += ` ${sentence}`
    else if (room >= 40) return `${desc} ${truncateWords(sentence, room)}`
  }
  const tail = tails.find((t) => desc.length + t.length <= DESC_MAX)
  return tail ? desc + tail : truncateWords(desc, DESC_MAX)
}
