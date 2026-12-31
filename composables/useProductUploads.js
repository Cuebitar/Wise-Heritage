import { ref } from 'vue'

// Upload and search helpers shared by the add and edit product pages.

const MAX_IMAGES = 10
const MAX_IMAGE_BYTES = 5 * 1024 * 1024
const ACCEPTED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

export const formatSize = (bytes) =>
  bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(0)} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`

/** Queues valid files onto `images` (mutated) and returns a message for each rejected file. */
const queueImageFiles = (images, files) => {
  const errors = []
  for (const file of files) {
    if (images.length >= MAX_IMAGES) {
      errors.push(`Maximum ${MAX_IMAGES} images allowed`)
      break
    }
    if (!ACCEPTED_IMAGE_TYPES.has(file.type)) {
      errors.push(`"${file.name}" — not accepted (JPG, PNG, or WebP only)`)
      continue
    }
    if (file.size > MAX_IMAGE_BYTES) {
      errors.push(`"${file.name}" — exceeds 5 MB limit (${formatSize(file.size)})`)
      continue
    }
    images.push({
      id: `img-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
      url: null,
      alt: '',
      isPrimary: images.length === 0,
      progress: 0,
      status: 'pending',
      error: null,
    })
  }
  return errors
}

/** Image picker state and handlers for a product form's `images` ref. */
export const useProductImages = (images, markDirty) => {
  const imgDragOver = ref(false)
  const imageErrors = ref([])

  const processImageFiles = (files) => {
    imageErrors.value = queueImageFiles(images.value, files)
    markDirty()
  }

  const handleImageDrop = (e) => {
    imgDragOver.value = false
    processImageFiles([...e.dataTransfer.files])
  }

  const handleImageSelect = (e) => {
    processImageFiles([...e.target.files])
    e.target.value = ''
  }

  const setPrimaryImage = (id) => {
    images.value.forEach(img => { img.isPrimary = img.id === id })
    markDirty()
  }

  const removeImage = (id) => {
    const img = images.value.find(i => i.id === id)
    if (!confirm('Remove this image?')) return
    if (img?.previewUrl && img.file) URL.revokeObjectURL(img.previewUrl)
    images.value = images.value.filter(i => i.id !== id)
    if (images.value.length && !images.value.some(i => i.isPrimary)) images.value[0].isPrimary = true
    markDirty()
  }

  return { imgDragOver, imageErrors, handleImageDrop, handleImageSelect, setPrimaryImage, removeImage }
}

/** Up to five blogs whose title contains `search`, leaving out those already related. */
export const findUnrelatedBlogs = (blogs, relatedBlogs, search) => {
  const q = search.toLowerCase()
  return blogs
    .filter(b => b.title.toLowerCase().includes(q) && !relatedBlogs.some(rb => rb.id === b.id))
    .slice(0, 5)
}
