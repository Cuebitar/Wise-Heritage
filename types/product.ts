export interface ProductImage {
  url: string
  alt: string
  isPrimary: boolean
}

export interface ProductDocument {
  label: string
  storageUrl: string
  fileName: string
}

export interface ProductFaq {
  faqId: string
  question: string
  answer: string
}

export type TechnicalSpecs = Record<string, string>

export interface Product {
  id: string
  name: string
  slug: string
  category: string
  subcategory: string
  shortDescription: string
  /** Official product page on ems-dental.com; empty when not set */
  emsDentalUrl?: string
  standoutFeatures: string[]
  practitionerBenefits: string[]
  isPublished: boolean
  createdAt: Date
  updatedAt: Date
  relatedBlogIds: string[]
  technicalSpecs: TechnicalSpecs
  images: ProductImage[]
  documents: ProductDocument[]
  faqs: ProductFaq[]
}
