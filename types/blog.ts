export type BlogType = 'article' | 'product-feature'

export interface BlogPost {
  id: string
  title: string
  slug: string
  author: string
  summary: string
  content: string          // markdown
  coverImageUrl: string
  tags: string[]
  type: BlogType
  linkedProductIds: string[]
  isPublished: boolean
  publishedAt: Date
  updatedAt: Date
}
