<template>
  <div class="section-pad">
    <section v-if="post" class="shell">
      <div class="mx-auto max-w-4xl">
        <span class="eyebrow-light">{{ post.category }}</span>
        <h1 class="headline mt-6">{{ post.title }}</h1>
        <div class="mt-6 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-[0.22em] text-dental-secondary">
          <span>{{ formattedDate }}</span>
          <span>{{ post.readingTime }}</span>
          <span>{{ post.author }}</span>
        </div>

        <div class="surface-panel-dark mt-10 p-8 sm:p-10">
          <p class="text-lg leading-8 text-white/74">{{ post.excerpt }}</p>
        </div>

        <article class="mt-10 space-y-6">
          <section v-for="section in post.content" :key="section.heading" class="surface-panel p-7">
            <h2 class="text-4xl">{{ section.heading }}</h2>
            <p class="mt-4 text-base leading-8 text-dental-secondary">{{ section.body }}</p>
          </section>
        </article>

        <div class="mt-10 flex flex-col gap-4 sm:flex-row">
          <NuxtLink to="/blog" class="btn-secondary">Back to journal</NuxtLink>
          <NuxtLink to="/contact" class="btn-primary">Talk to the team</NuxtLink>
        </div>
      </div>
    </section>

    <section v-else class="shell">
      <div class="surface-panel p-10 text-center">
        <h1 class="font-heading text-5xl">Article not found.</h1>
        <NuxtLink to="/blog" class="btn-primary mt-8">Browse journal</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useSeoMeta } from '#imports'
import { blogPosts } from '~/data/blog.js'

const route = useRoute()
const post = computed(() => blogPosts.find((entry) => entry.id === route.params.id))
const formattedDate = computed(() => {
  if (!post.value) return ''
  return new Date(post.value.date).toLocaleDateString('en-MY', { year: 'numeric', month: 'long', day: 'numeric' })
})

useSeoMeta({
  title: () => (post.value ? post.value.title : 'Journal article'),
  description: () => (post.value ? post.value.excerpt : 'Wise Heritage journal article'),
})
</script>
