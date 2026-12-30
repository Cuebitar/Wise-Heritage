/**
 * composables/useProductForm.js
 * Central form state, validation, localStorage auto-save, and submission handler
 * for the Add Product admin page.
 */
import { computed, reactive, ref, watch } from 'vue'
import { useFirebaseUpload } from '~/composables/useFirebaseUpload'
import { useProductsStore } from '~/stores/products'

// ─── Static catalogue data ───────────────────────────────────────────────────

export const CATEGORIES = ['AIRFLOW® Prophylaxis Systems', 'AIRFLOW® Handpieces', 'AIRFLOW® POWDER', 'PIEZON®', 'PIEZON® Handpieces', 'PIEZON® Instrument', 'Scalers & Polishers', 'Accessories']

export const SUBCATEGORIES = {
  'AIRFLOW® Prophylaxis Systems': ['AIRFLOW® Devices', 'GBT Devices', 'Mobile Stations'],
  'AIRFLOW® Handpieces': ['AIRFLOW® Handpieces', 'PERIOFLOW® Nozzles', 'Portable Air Polishing'],
  'AIRFLOW® POWDER': ['Powders'],
  'PIEZON®': ['Ultrasonic Scalers', 'PIEZON® Scaling Instruments'],
  'PIEZON® Handpieces': ['Ultrasonic Scaling'],
  'PIEZON® Instrument': ['PIEZON® Scaling Instruments', 'PIEZON® Perio Slim Instruments', 'PIEZON® Implant and Restoration Instruments'],
  'Scalers & Polishers': ['Powders', 'Ultrasonic Scaling'],
  'Accessories': [
    'Aerosol Control', 'Disclosing', 'Maintenance', 'Patient Experience',
    'Post-Treatment Care', 'Pre-Procedural Rinse', 'Retractors',
  ],
}

// "—" placeholder signals admin to fill in; blocked on submit
const SPEC_TEMPLATES = {
  'AIRFLOW® Prophylaxis Systems': [
    { label: 'Water Tank Capacity', value: '—' },
    { label: 'Powder Capacity', value: '—' },
    { label: 'Compatible Handpieces', value: '—' },
    { label: 'Power Supply', value: '—' },
    { label: 'Voltage', value: '—' },
    { label: 'Weight', value: '—' },
    { label: 'Dimensions', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
  'AIRFLOW® Handpieces': [
    { label: 'Compatible System', value: '—' },
    { label: 'Connection Type', value: '—' },
    { label: 'Spray Pattern', value: '—' },
    { label: 'Compatible Powders', value: '—' },
    { label: 'Weight', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
  'AIRFLOW® POWDER': [
    { label: 'Composition', value: '—' },
    { label: 'Particle Size', value: '—' },
    { label: 'Applications', value: '—' },
    { label: 'Flavours', value: '—' },
    { label: 'Packaging', value: '—' },
    { label: 'Compatible Devices', value: '—' },
  ],
  'PIEZON®': [
    { label: 'Frequency', value: '—' },
    { label: 'Power Output', value: '—' },
    { label: 'Operating Modes', value: '—' },
    { label: 'Handpiece Connection', value: '—' },
    { label: 'Voltage', value: '—' },
    { label: 'Weight', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
  'PIEZON® Instrument': [
    { label: 'Application', value: '—' },
    { label: 'Compatible Handpieces', value: '—' },
    { label: 'Material', value: '—' },
    { label: 'Sterilization', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
  'PIEZON® Handpieces': [
    { label: 'Compatible System', value: '—' },
    { label: 'Connection Type', value: '—' },
    { label: 'Frequency', value: '—' },
    { label: 'Compatible Instruments', value: '—' },
    { label: 'Weight', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
  'Scalers & Polishers': [
    { label: 'Frequency', value: '—' },
    { label: 'Power Output', value: '—' },
    { label: 'Water Flow Rate', value: '—' },
    { label: 'Operating Modes', value: '—' },
    { label: 'Handpiece Connection', value: '—' },
    { label: 'Voltage', value: '—' },
    { label: 'Weight', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
  'Accessories': [
    { label: 'Application', value: '—' },
    { label: 'Materials', value: '—' },
    { label: 'Sterilization', value: '—' },
    { label: 'Compatible System', value: '—' },
    { label: 'Reprocessing Cycles', value: '—' },
    { label: 'Warranty', value: '—' },
  ],
}

// Template Q&A pairs — answers are scaffolding for the admin to amend
const FAQ_TEMPLATES = {
  'AIRFLOW® Prophylaxis Systems': [
    { question: 'What powder types are compatible with this system?', answer: '[List compatible powders and applications]' },
    { question: 'How often does the water tank need to be refilled?', answer: '[Describe capacity and typical session duration]' },
    { question: 'Is this system suitable for subgingival treatment?', answer: '[Describe PERIOFLOW® nozzle compatibility and clinical indications]' },
    { question: 'What is the warranty period?', answer: '[Specify warranty terms and coverage]' },
  ],
  'AIRFLOW® Handpieces': [
    { question: 'Which system is this handpiece designed for?', answer: '[Specify compatible unit or platform]' },
    { question: 'What powders can be used with this handpiece?', answer: '[List compatible powder types and particle sizes]' },
    { question: 'How do I clean and sterilize this handpiece?', answer: '[Describe reprocessing instructions]' },
    { question: 'What is the warranty period?', answer: '[Specify warranty terms and coverage]' },
  ],
  'AIRFLOW® POWDER': [
    { question: 'What is this powder made of?', answer: '[Specify composition and particle size]' },
    { question: 'Is this powder for supragingival or subgingival use?', answer: '[Describe clinical application areas]' },
    { question: 'What flavours are available?', answer: '[List available flavours]' },
    { question: 'Which AIRFLOW® devices is this powder compatible with?', answer: '[List compatible devices and handpieces]' },
  ],
  'PIEZON®': [
    { question: 'What is the working frequency of this scaler?', answer: '[Specify frequency, e.g. 28,000–36,000 Hz depending on mode]' },
    { question: 'Which PIEZON® instruments are compatible?', answer: '[Specify compatible instrument tips]' },
    { question: 'Can this unit be used for both supragingival and subgingival scaling?', answer: '[Describe clinical range and tip recommendations]' },
    { question: 'What is the warranty period?', answer: '[Specify warranty terms and coverage]' },
  ],
  'PIEZON® Instrument': [
    { question: 'What is this instrument used for?', answer: '[Describe primary clinical application]' },
    { question: 'Which handpieces is this instrument compatible with?', answer: '[Specify compatible PIEZON® handpieces and devices]' },
    { question: 'How do I clean and sterilize this instrument?', answer: '[Describe reprocessing instructions]' },
    { question: 'How many uses can I expect?', answer: '[Specify expected lifespan or reprocessing cycles]' },
  ],
  'PIEZON® Handpieces': [
    { question: 'Which system is this handpiece designed for?', answer: '[Specify compatible unit or platform]' },
    { question: 'Which PIEZON® instruments are compatible?', answer: '[Specify compatible instrument tips]' },
    { question: 'How do I clean and sterilize this handpiece?', answer: '[Describe reprocessing instructions]' },
    { question: 'What is the warranty period?', answer: '[Specify warranty terms and coverage]' },
  ],
  'Scalers & Polishers': [
    { question: 'What is the working frequency of this scaler?', answer: '[Specify frequency, e.g. 28,000–36,000 Hz depending on mode]' },
    { question: 'Is this scaler compatible with all handpiece brands?', answer: '[Specify compatible handpiece types and brands]' },
    { question: 'Can this unit be used for both supragingival and subgingival scaling?', answer: '[Describe clinical range and tip recommendations]' },
    { question: 'What is the warranty period?', answer: '[Specify warranty terms and coverage]' },
  ],
  'Accessories': [
    { question: 'What is this accessory used for?', answer: '[Describe primary clinical application]' },
    { question: 'Is it compatible with all GBT systems?', answer: '[Specify compatible devices or handpieces]' },
    { question: 'How should this accessory be cleaned?', answer: '[Describe sterilization or cleaning instructions]' },
    { question: 'How many uses can I expect?', answer: '[Specify reprocessing cycles or single-use policy]' },
  ],
}

const DRAFT_KEY = 'product-add-draft'

let _uid = 0
const uid = () => `item-${++_uid}`

// ─── Video URL helpers ───────────────────────────────────────────────────────

const ytRegex = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]{11}/
const vimeoRegex = /^(https?:\/\/)?(www\.)?vimeo\.com\/\d+/

export const isValidVideoUrl = (url) => ytRegex.test(url) || vimeoRegex.test(url)

export const getVideoThumbnail = (url) => {
  const m = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/)
  return m ? `https://img.youtube.com/vi/${m[1]}/hqdefault.jpg` : null
}

// ─── Official EMS Dental page URL ────────────────────────────────────────────

// Accepts ems-dental.com and any of its subdomains (regional sites, www)
export const isValidEmsDentalUrl = (url) => {
  try {
    const { protocol, hostname } = new URL(url)
    return (protocol === 'https:' || protocol === 'http:')
      && (hostname === 'ems-dental.com' || hostname.endsWith('.ems-dental.com'))
  } catch {
    // new URL() throws on anything that isn't an absolute URL, so it can't be a valid link
    return false
  }
}

// ─── Composable ──────────────────────────────────────────────────────────────

export const useProductForm = () => {
  const productsStore = useProductsStore()
  const { uploadFile } = useFirebaseUpload()

  let _editingDocId = null
  let _lockSlug = false

  // ── §1 Basic Info ──────────────────────────────────────────────────────────
  const basic = reactive({
    name: '',
    slug: '',
    brand: '',
    category: '',
    subcategory: '',
    shortDescription: '',
    emsDentalUrl: '',
    isPublished: false,
  })

  // ── §2–3 String lists ──────────────────────────────────────────────────────
  const features = ref([])  // { id, value }
  const benefits = ref([])  // { id, value }

  // ── §4 Specs ───────────────────────────────────────────────────────────────
  const specs = ref([])     // { id, label, value }

  // ── §5 Media (file/url objects; not fully serialisable to localStorage) ────
  const images = ref([])    // { id, file, previewUrl, url, alt, isPrimary, progress, status, error }
  const videos = ref([])    // { id, mode:'embed'|'file', label, embedUrl, file, url, progress, status, error }

  // ── §6 Documents ───────────────────────────────────────────────────────────
  const documents = ref([]) // { id, file, url, label, docType, fileName, fileSize, progress, status, error }

  // ── §7 FAQs ────────────────────────────────────────────────────────────────
  const faqs = ref([])      // { id, question, answer }

  // ── §8 Blogs ───────────────────────────────────────────────────────────────
  const relatedBlogs = ref([]) // { id, title }

  // ── UI ────────────────────────────────────────────────────────────────────
  const errors = ref({})
  const isSubmitting = ref(false)
  const isDirty = ref(false)
  const slugChecking = ref(false)
  const slugTaken = ref(false)
  const showTemplateModal = ref(false)
  const pendingCategory = ref('')
  const availableBrands = ref([])

  const subcategoryOptions = computed(() => SUBCATEGORIES[basic.category] ?? [])

  // ─── Auto-clear field errors on input ────────────────────────────────────
  const _clearErr = (key) => { delete errors.value[key] }

  watch(() => basic.name, () => _clearErr('basic.name'))
  watch(() => basic.brand, () => _clearErr('basic.brand'))
  watch(() => basic.category, () => _clearErr('basic.category'))
  watch(() => basic.subcategory, () => _clearErr('basic.subcategory'))
  watch(() => basic.shortDescription, () => _clearErr('basic.shortDescription'))
  watch(() => basic.longDescription, () => _clearErr('basic.longDescription'))
  watch(() => basic.emsDentalUrl, () => _clearErr('basic.emsDentalUrl'))
  watch(features, (v) => v.forEach((_, i) => _clearErr(`features.${i}`)), { deep: true })
  watch(benefits, (v) => v.forEach((_, i) => _clearErr(`benefits.${i}`)), { deep: true })
  watch(specs, (v) => v.forEach((_, i) => { _clearErr(`specs.${i}.label`); _clearErr(`specs.${i}.value`) }), { deep: true })
  watch(images, (v) => { _clearErr('images'); v.forEach((_, i) => _clearErr(`images.${i}.alt`)) }, { deep: true })
  watch(videos, (v) => v.forEach((_, i) => _clearErr(`videos.${i}.label`)), { deep: true })
  watch(documents, (v) => v.forEach((_, i) => { _clearErr(`docs.${i}.label`); _clearErr(`docs.${i}.type`) }), { deep: true })
  watch(faqs, (v) => v.forEach((_, i) => { _clearErr(`faqs.${i}.question`); _clearErr(`faqs.${i}.answer`) }), { deep: true })

  // ─── Slug ──────────────────────────────────────────────────────────────────

  const genSlug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  // Auto-derive slug from name whenever name changes (skipped in edit mode)
  watch(() => basic.name, (name) => { if (!_lockSlug) basic.slug = genSlug(name) })

  const checkSlugUnique = async () => {
    if (!basic.slug) return
    slugChecking.value = true
    slugTaken.value = false
    try {
      // In edit mode, the slug already exists for the current doc — don't count it as taken
      const taken = await productsStore.isSlugTaken(basic.slug, _editingDocId)
      slugTaken.value = taken
      if (taken) errors.value['basic.slug'] = 'This slug is already taken'
      else delete errors.value['basic.slug']
    } catch (err) {
      // Leave the slug unflagged; a failed lookup doesn't mean it is taken
      console.error('[useProductForm] slug uniqueness check failed:', err)
    } finally {
      slugChecking.value = false
    }
  }

  const onNameBlur = async () => {
    markDirty()
    saveDraft()
    await checkSlugUnique()
  }

  // ─── Category + template modal ─────────────────────────────────────────────

  const applyTemplate = (cat) => {
    const specTpl = SPEC_TEMPLATES[cat]
    const faqTpl = FAQ_TEMPLATES[cat]
    if (specTpl) specs.value = specTpl.map(r => ({ id: uid(), label: r.label, value: r.value }))
    if (faqTpl) faqs.value = faqTpl.map(f => ({ id: uid(), question: f.question, answer: f.answer }))
  }

  // Returns true if the category change was intercepted (modal shown).
  // Caller must NOT update basic.category when true — modal will do it.
  const handleCategoryChange = (newCat) => {
    if (!newCat) { basic.category = ''; basic.subcategory = ''; return false }
    const hasContent = specs.value.length > 0 || faqs.value.length > 0
    const hasTemplate = !!(SPEC_TEMPLATES[newCat] || FAQ_TEMPLATES[newCat])
    if (hasContent && hasTemplate) {
      pendingCategory.value = newCat
      showTemplateModal.value = true
      return true
    }
    basic.category = newCat
    basic.subcategory = ''
    if (hasTemplate) applyTemplate(newCat)
    markDirty()
    return false
  }

  const confirmCategoryChange = () => {
    basic.category = pendingCategory.value
    basic.subcategory = ''
    applyTemplate(pendingCategory.value)
    showTemplateModal.value = false
    pendingCategory.value = ''
    markDirty()
  }

  const cancelCategoryChange = () => {
    showTemplateModal.value = false
    pendingCategory.value = ''
    // basic.category is unchanged; add.vue's :value binding restores the <select>
  }

  // ─── Load existing product (edit mode) ───────────────────────────────────

  const loadProduct = (data, existingId) => {
    _editingDocId = existingId || null
    _lockSlug = !!existingId

    Object.assign(basic, {
      name: data.name || '',
      slug: data.slug || '',
      brand: data.brand || data.technicalSpecs?.Brand || '',
      category: data.category || '',
      subcategory: data.subcategory || '',
      shortDescription: data.shortDescription || data.description || '',
      emsDentalUrl: data.emsDentalUrl || '',
      isPublished: data.isPublished ?? false,
    })

    features.value = (data.standoutFeatures || []).map(v => ({ id: uid(), value: v }))
    benefits.value = (data.practitionerBenefits || []).map(v => ({ id: uid(), value: v }))
    specs.value = Object.entries(data.technicalSpecs || {})
      .map(([k, v]) => ({ id: uid(), label: k, value: String(v) }))
    images.value = (data.images || []).map(img => ({
      id: uid(), file: null, previewUrl: img.url, url: img.url,
      alt: img.alt || '', isPrimary: !!img.isPrimary, progress: 100, status: 'done', error: null,
    }))
    videos.value = (data.videos || []).map(v => ({
      id: uid(), mode: v.mode || 'embed', label: v.label || '',
      embedUrl: v.mode !== 'file' ? (v.url || v.embedUrl || '') : '',
      file: null, url: v.mode === 'file' ? (v.url || '') : '',
      progress: 100, status: 'done', error: null,
    }))
    documents.value = (data.documents || []).map(d => ({
      id: uid(), file: null, url: d.storageUrl || d.url || '',
      label: d.label || '', docType: d.docType || '',
      fileName: d.fileName || '', fileSize: d.fileSize || 0,
      progress: 100, status: 'done', error: null,
    }))
    faqs.value = (data.faqs || []).map(f => ({ id: uid(), question: f.question || '', answer: f.answer || '' }))
    isDirty.value = false
  }

  // ─── List management ──────────────────────────────────────────────────────

  const markDirty = () => { isDirty.value = true }

  const addFeature = () => { features.value.push({ id: uid(), value: '' }); markDirty() }
  const removeFeature = (id) => {
    const item = features.value.find(f => f.id === id)
    if (item?.value?.trim() && !confirm('Remove this feature?')) return
    features.value = features.value.filter(f => f.id !== id)
    markDirty()
  }

  const addBenefit = () => { benefits.value.push({ id: uid(), value: '' }); markDirty() }
  const removeBenefit = (id) => {
    const item = benefits.value.find(b => b.id === id)
    if (item?.value?.trim() && !confirm('Remove this benefit?')) return
    benefits.value = benefits.value.filter(b => b.id !== id)
    markDirty()
  }

  const addSpec = () => { specs.value.push({ id: uid(), label: '', value: '' }); markDirty() }
  const removeSpec = (id) => {
    const item = specs.value.find(s => s.id === id)
    if ((item?.label || item?.value) && !confirm('Remove this specification row?')) return
    specs.value = specs.value.filter(s => s.id !== id)
    markDirty()
  }

  const addFaq = () => { faqs.value.push({ id: uid(), question: '', answer: '' }); markDirty() }
  const removeFaq = (id) => {
    const item = faqs.value.find(f => f.id === id)
    if ((item?.question || item?.answer) && !confirm('Remove this FAQ?')) return
    faqs.value = faqs.value.filter(f => f.id !== id)
    markDirty()
  }

  // ─── Brands (fetched from existing Firestore products) ────────────────────

  const loadBrands = async () => {
    try {
      availableBrands.value = await productsStore.fetchBrands()
    } catch (err) {
      // Brand suggestions are optional; the field still accepts free text
      console.warn('[useProductForm] could not load brands:', err)
    }
  }

  // ─── Validation ───────────────────────────────────────────────────────────

  // Each helper adds its messages to `e`, keyed by field path
  const validateBasic = (e) => {
    if (!basic.name.trim()) e['basic.name'] = 'Product name is required'
    else if (basic.name.length > 120) e['basic.name'] = 'Maximum 120 characters'

    if (!basic.slug.trim()) e['basic.slug'] = 'Slug is required'
    else if (!/^[a-z0-9-]+$/.test(basic.slug)) e['basic.slug'] = 'Lowercase letters, numbers, and hyphens only'
    else if (slugTaken.value) e['basic.slug'] = 'This slug is already taken'

    if (!basic.brand.trim()) e['basic.brand'] = 'Brand is required'
    if (!basic.category) e['basic.category'] = 'Category is required'
    if (!basic.subcategory) e['basic.subcategory'] = 'Subcategory is required'

    if (!basic.shortDescription.trim()) e['basic.shortDescription'] = 'Short description is required'
    else if (basic.shortDescription.length > 300) e['basic.shortDescription'] = 'Maximum 300 characters'

    // Optional — only validated when filled in
    const emsUrl = (basic.emsDentalUrl || '').trim()
    if (emsUrl && !isValidEmsDentalUrl(emsUrl)) e['basic.emsDentalUrl'] = 'Must be a full link to an ems-dental.com page (starting with https://)'
  }

  const validateImages = (e, publishNow) => {
    if (images.value.length > 0) {
      if (!images.value.some(img => img.isPrimary)) e['images'] = 'One image must be set as primary'
      images.value.forEach((img, i) => {
        if (!img.alt.trim()) e[`images.${i}.alt`] = 'Alt text is required'
      })
    } else if (publishNow) {
      e['images'] = 'At least one image is required to publish'
    }
  }

  const validate = (publishNow = false) => {
    const e = {}

    validateBasic(e)

    features.value.forEach((f, i) => {
      if (!f.value.trim()) e[`features.${i}`] = 'Feature text is required'
      else if (f.value.length > 150) e[`features.${i}`] = 'Maximum 150 characters'
    })

    benefits.value.forEach((b, i) => {
      if (!b.value.trim()) e[`benefits.${i}`] = 'Benefit text is required'
      else if (b.value.length > 200) e[`benefits.${i}`] = 'Maximum 200 characters'
    })

    specs.value.forEach((s, i) => {
      if (!s.label.trim()) e[`specs.${i}.label`] = 'Label required'
      else if (s.label.length > 60) e[`specs.${i}.label`] = '60 char max'
      if (!s.value.trim()) e[`specs.${i}.value`] = 'Value required'
      else if (s.value.trim() === '—') e[`specs.${i}.value`] = 'Replace the placeholder with real content'
      else if (s.value.length > 120) e[`specs.${i}.value`] = '120 char max'
    })

    validateImages(e, publishNow)

    videos.value.forEach((v, i) => {
      if (!v.label.trim()) e[`videos.${i}.label`] = 'Label is required'
      else if (v.label.length > 80) e[`videos.${i}.label`] = '80 char max'
      if (v.mode === 'embed') {
        if (!v.embedUrl.trim()) e[`videos.${i}.url`] = 'Embed URL is required'
        else if (!isValidVideoUrl(v.embedUrl)) e[`videos.${i}.url`] = 'Must be a valid YouTube or Vimeo URL'
      } else if (!v.file && !v.url) {
        e[`videos.${i}.file`] = 'Video file is required'
      }
    })

    documents.value.forEach((d, i) => {
      if (!d.label.trim()) e[`docs.${i}.label`] = 'Document label is required'
      else if (d.label.length > 100) e[`docs.${i}.label`] = '100 char max'
      if (!d.docType) e[`docs.${i}.type`] = 'Document type is required'
    })

    faqs.value.forEach((f, i) => {
      if (!f.question.trim()) e[`faqs.${i}.question`] = 'Question is required'
      else if (f.question.length > 200) e[`faqs.${i}.question`] = '200 char max'
      if (!f.answer.trim()) e[`faqs.${i}.answer`] = 'Answer is required'
      else if (f.answer.length > 1000) e[`faqs.${i}.answer`] = '1000 char max'
    })

    errors.value = e
    return Object.keys(e).length === 0
  }

  // ─── Draft (localStorage) ─────────────────────────────────────────────────

  const saveDraft = () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        basic: { ...basic },
        features: features.value.map(f => ({ ...f })),
        benefits: benefits.value.map(b => ({ ...b })),
        specs: specs.value.map(s => ({ ...s })),
        faqs: faqs.value.map(f => ({ ...f })),
        relatedBlogs: [...relatedBlogs.value],
        // Only persist uploaded media (File objects cannot be serialised)
        images: images.value.filter(i => i.url).map(({ id, url, alt, isPrimary }) => ({ id, url, alt, isPrimary })),
        videos: videos.value
          .filter(v => (v.mode === 'embed' && v.embedUrl) || v.url)
          .map(({ id, mode, label, embedUrl, url }) => ({ id, mode, label, embedUrl: embedUrl || '', url: url || '' })),
        documents: documents.value.filter(d => d.url)
          .map(({ id, url, label, docType, fileName, fileSize }) => ({ id, url, label, docType, fileName, fileSize })),
        savedAt: Date.now(),
      }))
    } catch (_) {}
  }

  // Returns true if a draft was found and restored
  const restoreDraft = () => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY)
      if (!raw) return false
      const d = JSON.parse(raw)
      Object.assign(basic, d.basic || {})
      features.value = (d.features || []).map(f => ({ id: f.id || uid(), value: f.value }))
      benefits.value = (d.benefits || []).map(b => ({ id: b.id || uid(), value: b.value }))
      specs.value = (d.specs || []).map(s => ({ id: s.id || uid(), label: s.label, value: s.value }))
      faqs.value = (d.faqs || []).map(f => ({ id: f.id || uid(), question: f.question, answer: f.answer }))
      relatedBlogs.value = d.relatedBlogs || []
      // Restore already-uploaded media via stored URLs (no file objects)
      images.value = (d.images || []).map(i => ({
        id: i.id || uid(), file: null, previewUrl: i.url, url: i.url,
        alt: i.alt || '', isPrimary: !!i.isPrimary, progress: 100, status: 'done', error: null,
      }))
      videos.value = (d.videos || []).map(v => ({
        id: v.id || uid(), mode: v.mode || 'embed', label: v.label || '',
        embedUrl: v.embedUrl || '', file: null, url: v.url || '',
        progress: v.url ? 100 : 0, status: v.url ? 'done' : 'pending', error: null,
      }))
      documents.value = (d.documents || []).map(docItem => ({
        id: docItem.id || uid(), file: null, url: docItem.url, label: docItem.label || '',
        docType: docItem.docType || '', fileName: docItem.fileName || '', fileSize: docItem.fileSize || 0,
        progress: 100, status: 'done', error: null,
      }))
      return true
    } catch {
      // Corrupt or outdated draft JSON: treat it as if there were no draft
      return false
    }
  }

  const discardDraft = () => {
    localStorage.removeItem(DRAFT_KEY)
    Object.assign(basic, { name: '', slug: '', brand: '', category: '', subcategory: '', shortDescription: '', emsDentalUrl: '', isPublished: false })
    features.value = []
    benefits.value = []
    specs.value = []
    images.value = []
    videos.value = []
    documents.value = []
    faqs.value = []
    relatedBlogs.value = []
    errors.value = {}
    isDirty.value = false
    slugTaken.value = false
  }

  // ─── Submission ───────────────────────────────────────────────────────────

  const submit = async (publishNow) => {
    basic.isPublished = publishNow
    if (!validate(publishNow)) return null

    isSubmitting.value = true
    try {
      const slug = basic.slug

      // Upload pending images (sequential for readable per-file progress)
      for (const img of images.value) {
        if (img.url || !img.file) continue
        img.status = 'uploading'
        img.url = await uploadFile(
          img.file,
          `products/${slug}/images/${img.file.name}`,
          (pct) => { img.progress = pct },
        )
        img.status = 'done'
        img.progress = 100
      }

      // Upload pending documents
      for (const docItem of documents.value) {
        if (docItem.url || !docItem.file) continue
        docItem.status = 'uploading'
        docItem.url = await uploadFile(
          docItem.file,
          `products/${slug}/documents/${docItem.file.name}`,
          (pct) => { docItem.progress = pct },
        )
        docItem.status = 'done'
        docItem.progress = 100
      }

      // Upload pending video files
      for (const vid of videos.value) {
        if (vid.mode !== 'file' || vid.url || !vid.file) continue
        vid.status = 'uploading'
        vid.url = await uploadFile(
          vid.file,
          `products/${slug}/videos/${vid.file.name}`,
          (pct) => { vid.progress = pct },
        )
        vid.status = 'done'
        vid.progress = 100
      }

      // Construct Firestore document matching the existing Product schema
      const productDoc = {
        name: basic.name.trim(),
        slug,
        brand: basic.brand.trim(),
        category: basic.category,
        subcategory: basic.subcategory,
        shortDescription: basic.shortDescription.trim(),
        emsDentalUrl: (basic.emsDentalUrl || '').trim(),
        isPublished: basic.isPublished,
        standoutFeatures: features.value.map(f => f.value.trim()).filter(Boolean),
        practitionerBenefits: benefits.value.map(b => b.value.trim()).filter(Boolean),
        technicalSpecs: Object.fromEntries(specs.value.map(s => [s.label.trim(), s.value.trim()])),
        images: images.value.map(img => ({ url: img.url, alt: img.alt.trim(), isPrimary: img.isPrimary })),
        documents: documents.value.map(d => ({
          label: d.label.trim(), docType: d.docType, storageUrl: d.url, fileName: d.fileName,
        })),
        videos: videos.value.map(v => ({
          label: v.label.trim(),
          mode: v.mode,
          url: v.mode === 'embed' ? v.embedUrl.trim() : v.url,
        })),
        // FAQs stored as array field (matches existing product schema)
        faqs: faqs.value.map((f, i) => ({
          faqId: `${slug}-faq-${i}`,
          question: f.question.trim(),
          answer: f.answer.trim(),
          order: i,
        })),
        relatedBlogIds: relatedBlogs.value.map(b => b.id),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      let docId
      if (_editingDocId) {
        // Keep the original creation date when editing
        const updateFields = { ...productDoc }
        delete updateFields.createdAt
        await productsStore.updateProduct(_editingDocId, {
          ...updateFields,
          updatedAt: new Date().toISOString(),
        })
        docId = _editingDocId
      } else {
        docId = await productsStore.createProduct(productDoc)
      }

      localStorage.removeItem(DRAFT_KEY)
      isDirty.value = false
      return { slug, docId }
    } catch (err) {
      console.error('[useProductForm] submit failed:', err)
      throw err
    } finally {
      isSubmitting.value = false
    }
  }

  return {
    basic, features, benefits, specs, images, videos, documents, faqs, relatedBlogs,
    errors, isSubmitting, isDirty, slugChecking, slugTaken,
    showTemplateModal, pendingCategory, availableBrands,
    subcategoryOptions,
    onNameBlur, handleCategoryChange, confirmCategoryChange, cancelCategoryChange,
    addFeature, removeFeature, addBenefit, removeBenefit,
    addSpec, removeSpec, addFaq, removeFaq,
    loadBrands, loadProduct, validate, saveDraft, restoreDraft, discardDraft, markDirty, submit,
  }
}
