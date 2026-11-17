export type BlogType = 'article' | 'product-feature'

export interface BlogPost {
  id: string
  title: string
  slug: string
  author: string
  summary: string
  seoTitle?: string        // <title> override (≤ 45 chars; " | Wise Heritage" is appended)
  seoDescription?: string  // meta description override (≤ 160 chars)
  content: string          // markdown
  coverImageUrl: string
  tags: string[]
  type: BlogType
  linkedProductIds: string[]
  isPublished: boolean
  publishedAt: Date
  updatedAt: Date
}
