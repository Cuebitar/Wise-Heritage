<template>
  <div class="section-pad">
    <section v-if="post" class="shell">
      <div class="mx-auto max-w-4xl">
        <span class="eyebrow-light">{{ post.tags[0] }}</span>
        <h1 class="headline mt-6">{{ post.title }}</h1>
        <div class="mt-6 flex flex-wrap gap-4 text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary">
          <span>{{ formattedDate }}</span>
          <span>{{ post.author }}</span>
        </div>

        <div class="surface-panel-dark mt-10 p-8 sm:p-10">
          <p class="text-lg leading-8 text-white/74">{{ post.summary }}</p>
        </div>

        <article class="mt-10 space-y-6">
          <section v-for="section in contentSections" :key="section.heading" class="surface-panel p-7">
            <h2 class="text-4xl">{{ section.heading }}</h2>
            <p class="mt-4 text-base leading-8 text-dental-secondary">{{ section.body }}</p>
          </section>
        </article>

        <div class="mt-10 flex flex-col gap-4 sm:flex-row">
          <NuxtLink to="/blog" class="btn-secondary">Back to Blog Listing</NuxtLink>
          <NuxtLink to="/contact" class="btn-primary">Talk to the team</NuxtLink>
        </div>
      </div>
    </section>

    <section v-else class="shell">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Article not found.</h1>
        <NuxtLink to="/blog" class="btn-primary mt-8">Browse Blog</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useSeoMeta } from '#imports'
import { blogPosts } from '~/data/blog'

const route = useRoute()
const post = computed(() => blogPosts.find((entry) => entry.slug === route.params.id))

const formattedDate = computed(() => {
  if (!post.value) return ''
  return post.value.publishedAt.toLocaleDateString('en-MY', { year: 'numeric', month: 'long', day: 'numeric' })
})

const contentSections = computed(() => {
  if (!post.value?.content) return []
  return post.value.content
    .split(/\n\n(?=## )/)
    .map((block) => {
      const newlineIdx = block.indexOf('\n\n')
      if (newlineIdx === -1) return { heading: block.replace(/^## /, ''), body: '' }
      return {
        heading: block.slice(0, newlineIdx).replace(/^## /, ''),
        body: block.slice(newlineIdx + 2),
      }
    })
})

useSeoMeta({
  title: () => (post.value ? post.value.title : 'Blog article'),
  description: () => (post.value ? post.value.summary : 'Wise Heritage blog article'),
})
</script>
