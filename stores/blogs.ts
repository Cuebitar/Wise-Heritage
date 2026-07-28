import { defineStore } from 'pinia'
import { blogPosts } from '~/data/blog'
import type { BlogPost } from '~/types/blog'

// Blogs are static content (data/blog.ts), managed by editing that file directly —
// there is no Firestore "blogs" collection. This store just gives the rest of the
// app a consistent read-only interface over that data, matching how products are
// accessed via the products store.
export const useBlogsStore = defineStore('blogs', {
  state: () => ({
    list: [] as BlogPost[],
    fetched: false,
  }),

  getters: {
    published: (state) => state.list.filter((p) => p.isPublished),
  },

  actions: {
    fetchList() {
      if (this.fetched) return this.list
      this.list = blogPosts
      this.fetched = true
      return this.list
    },

    fetchBySlug(slug: string) {
      this.fetchList()
      return this.list.find((p) => p.slug === slug) || null
    },
  },
})
