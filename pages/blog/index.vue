<template>
  <div class="section-pad">
    <section class="shell">
      <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <span class="eyebrow-light">Journal</span>
          <h1 class="headline mt-6 max-w-3xl">Clinical thinking, planning advice, and equipment notes for practice owners.</h1>
        </div>
        <div class="surface-panel p-8">
          <p class="section-copy">Use the journal to support discovery and SEO: every article points back to real service concerns, product categories, and operational decisions.</p>
        </div>
      </div>
    </section>

    <section class="shell mt-14">
      <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <NuxtLink :to="`/blog/${featured.id}`" class="surface-panel-dark p-8 sm:p-10">
          <p class="text-[10px] font-bold uppercase tracking-[0.28em] text-[#9fe0d1]">{{ featured.heroLabel }}</p>
          <h2 class="mt-5 font-heading text-5xl leading-[0.94]">{{ featured.title }}</h2>
          <p class="mt-4 max-w-xl text-sm leading-7 text-white/70">{{ featured.excerpt }}</p>
          <p class="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-white/50">{{ featured.readingTime }}</p>
        </NuxtLink>

        <div class="grid gap-6">
          <NuxtLink v-for="post in secondaryPosts" :key="post.id" :to="`/blog/${post.id}`" class="surface-panel p-6">
            <p class="text-[10px] font-bold uppercase tracking-[0.26em] text-dental-blue">{{ post.category }}</p>
            <h3 class="mt-4 text-3xl">{{ post.title }}</h3>
            <p class="mt-3 text-sm leading-7 text-dental-secondary">{{ post.excerpt }}</p>
            <p class="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-dental-secondary">{{ post.readingTime }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useSeoMeta } from '#imports'
import { blogPosts } from '~/data/blog.js'

const [featured, ...secondaryPosts] = blogPosts

useSeoMeta({
  title: 'Journal',
  description: 'Read Wise Heritage articles on EMS systems, clinic planning, and dental equipment service decisions.',
})
</script>
