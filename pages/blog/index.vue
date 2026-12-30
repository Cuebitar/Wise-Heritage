<template>
  <div class="section-pad">
    <!-- ─── Hero Row: Latest Post + Editor's Picks ─── -->
    <section class="shell">
      <h1 class="headline mb-8 max-w-2xl">EMS dental equipment insights &amp; clinic guides.</h1>
      <div class="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <!-- Latest Post -->
        <div>
          <p class="section-kicker mb-5">Latest Post</p>
          <NuxtLink
            :to="`/blog/${featured.slug}`"
            class="blog-card-featured group block overflow-hidden"
          >
            <div class="blog-card-img-wrap">
              <img
                :src="featured.coverImageUrl"
                :alt="featured.title"
                width="800"
                height="448"
                class="blog-card-img"
              />
            </div>
            <div class="p-6 sm:p-8">
              <p
                class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue"
              >
                {{ featured.tags[0] }}
              </p>
              <h2 class="mt-3 font-heading text-3xl leading-snug sm:text-4xl">
                {{ featured.title }}
              </h2>
              <div
                class="mt-5 flex items-center justify-between gap-4 text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary"
              >
                <span>By {{ featured.author }}</span>
                <span>{{ formatDate(featured.publishedAt) }}</span>
              </div>
            </div>
          </NuxtLink>
        </div>

        <!-- Editor's Picks -->
        <div>
          <p class="section-kicker mb-5">Editor's Picks</p>
          <div class="flex flex-col gap-8">
            <NuxtLink
              v-for="post in editorPicks"
              :key="post.id"
              :to="`/blog/${post.slug}`"
              class="blog-card-side group flex overflow-hidden"
            >
              <div class="blog-side-img-wrap self-stretch shrink-0">
                <img
                  :src="post.coverImageUrl"
                  :alt="post.title"
                  width="120"
                  height="120"
                  loading="lazy"
                  class="blog-side-img"
                />
              </div>
              <div class="flex min-w-0 flex-col justify-center py-2 px-4">
                <p
                  class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue"
                >
                  {{ post.tags[0] }}
                </p>
                <h3 class="mt-1.5 font-heading text-xl leading-snug">
                  {{ post.title }}
                </h3>
                <p
                  class="mt-1.5 line-clamp-2 text-sm leading-6 text-dental-secondary"
                >
                  {{ post.summary }}
                </p>
                <p
                  class="mt-2 text-sm font-bold uppercase tracking-[0.16em] text-dental-secondary"
                >
                  {{ post.author }} · {{ formatDate(post.publishedAt) }}
                </p>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── Filter + Search Bar ─── -->
    <section class="shell mt-12">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <!-- Category pills -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            class="filter-pill"
            :class="activeCategory === cat ? 'filter-pill--active' : ''"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
        <!-- Search -->
        <div class="blog-search-wrap">
          <svg
            class="blog-search-icon"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M21 21l-4.35-4.35"
            />
          </svg>
          <label for="blog-search" class="sr-only">Search articles</label>
          <input
            id="blog-search"
            v-model="searchQuery"
            type="search"
            placeholder="Search articles..."
            class="blog-search-input"
          />
        </div>
      </div>
    </section>

    <!-- ─── Article Grid ─── -->
    <section class="shell mt-8">
      <div
        v-if="filteredPosts.length"
        class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        <NuxtLink
          v-for="post in visiblePosts"
          :key="post.id"
          :to="`/blog/${post.slug}`"
          class="blog-card group block overflow-hidden"
        >
          <div class="blog-card-img-wrap">
            <img :src="post.coverImageUrl" :alt="post.title" width="800" height="448" loading="lazy" class="blog-card-img" />
          </div>
          <div class="p-5">
            <p
              class="text-sm font-bold uppercase tracking-[0.18em] text-dental-blue"
            >
              {{ post.tags[0] }}
            </p>
            <h3 class="mt-2 font-heading text-2xl leading-snug">
              {{ post.title }}
            </h3>
            <p
              class="mt-2 line-clamp-2 text-sm leading-6 text-dental-secondary"
            >
              {{ post.summary }}
            </p>
          </div>
        </NuxtLink>
      </div>

      <!-- Empty state -->
      <div v-else class="surface-panel py-20 text-center">
        <p class="text-dental-secondary">
          No articles found for <strong>{{ searchQuery }}</strong
          >.
        </p>
      </div>

      <!-- Load More -->
      <div
        v-if="filteredPosts.length > visibleCount"
        class="mt-10 flex justify-center"
      >
        <button class="btn-load-more" @click="visibleCount += 6">
          Load More Articles
          <svg
            class="ml-2 h-4 w-4"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useHead, useSeoMeta } from "#imports";
import { useBlogsStore } from "~/stores/blogs";

const blogsStore = useBlogsStore();
blogsStore.fetchList();
const blogPosts = blogsStore.list;

// ── Data ──────────────────────────────────────────────
const [featured, ...rest] = blogPosts;
const editorPicks = rest;

// ── Filter & Search ───────────────────────────────────
const allCategories = [...new Set(blogPosts.flatMap((p) => p.tags))];
const categories = ["All", ...allCategories];
const activeCategory = ref("All");
const searchQuery = ref("");
const visibleCount = ref(6);

const filteredPosts = computed(() => {
  let posts = blogPosts;
  if (activeCategory.value !== "All") {
    posts = posts.filter((p) => p.tags.includes(activeCategory.value));
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase();
    posts = posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }
  return posts;
});

const visiblePosts = computed(() =>
  filteredPosts.value.slice(0, visibleCount.value),
);

// ── Helpers ───────────────────────────────────────────
const formatDate = (date) => {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const BASE = 'https://wiseheritage.com.my'
const PAGE = `${BASE}/blog`
const DESC = 'Read Wise Heritage articles on EMS systems, clinic planning, and dental equipment service decisions.'

useSeoMeta({
  title: 'Blog',
  description: DESC,
  ogUrl: PAGE,
  ogType: 'website',
  ogTitle: 'Blog | Wise Heritage',
  ogDescription: DESC,
  ogImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
  twitterTitle: 'Blog | Wise Heritage',
  twitterDescription: DESC,
  twitterImage: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015',
})

useHead({
  link: [{ rel: 'canonical', href: PAGE }],
})
</script>

<style scoped>
/* ── Featured card ───────────────────────────────────── */
.blog-card-featured {
  background: var(--surface-panel-bg, #fff);
  border: 1px solid rgba(19, 54, 74, 0.1);
  border-radius: 1.5rem;
  transition:
    box-shadow 0.25s ease,
    transform 0.25s ease;
}
.blog-card-featured:hover {
  box-shadow: 0 12px 40px rgba(19, 54, 74, 0.12);
  transform: translateY(-2px);
}

/* ── Side cards ──────────────────────────────────────── */
.blog-card-side {
  border-radius: 1.25rem;
  transition:
    box-shadow 0.25s ease,
    transform 0.25s ease;
}
.blog-card-side:hover {
  box-shadow: 0 8px 28px rgba(19, 54, 74, 0.1);
  transform: translateY(-2px);
}

/* ── Grid cards ──────────────────────────────────────── */
.blog-card {
  background: var(--surface-panel-bg, #fff);
  border: 1px solid rgba(19, 54, 74, 0.1);
  border-radius: 1.25rem;
  transition:
    box-shadow 0.25s ease,
    transform 0.25s ease;
}
.blog-card:hover {
  box-shadow: 0 10px 32px rgba(19, 54, 74, 0.12);
  transform: translateY(-3px);
}

/* ── Image wrappers ──────────────────────────────────── */
.blog-card-img-wrap {
  position: relative;
  width: 100%;
  padding-top: 56%;
  overflow: hidden;
  border-radius: 1.25rem 1.25rem 0 0;
}
.blog-card-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}
.blog-card-featured:hover .blog-card-img,
.blog-card:hover .blog-card-img {
  transform: scale(1.04);
}

/* Side thumbnail */
.blog-side-img-wrap {
  width: 120px;
  align-self: stretch;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 1rem 0 0 1rem;
}
.blog-side-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.35s ease;
}
.blog-card-side:hover .blog-side-img {
  transform: scale(1.06);
}

/* ── Filter pills ────────────────────────────────────── */
.filter-pill {
  padding: 0.45rem 1.1rem;
  border-radius: 999px;
  border: 1.5px solid rgba(19, 54, 74, 0.15);
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-dental-text, #13364a);
  background: transparent;
  cursor: pointer;
  transition:
    background 0.2s,
    border-color 0.2s,
    color 0.2s;
}
.filter-pill:hover {
  background: rgba(19, 54, 74, 0.06);
}
.filter-pill--active {
  background: #13364a;
  border-color: #13364a;
  color: #fff;
}

.filter-pill--active:hover {
  color: var(--color-dental-text, #13364a);
  border-color: rgba(19, 54, 74, 0.06);
}

/* ── Search ──────────────────────────────────────────── */
.blog-search-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.blog-search-icon {
  position: absolute;
  left: 0.85rem;
  width: 1rem;
  height: 1rem;
  color: rgba(19, 54, 74, 0.4);
  pointer-events: none;
}
.blog-search-input {
  padding: 0.5rem 1rem 0.5rem 2.4rem;
  border-radius: 999px;
  border: 1.5px solid rgba(19, 54, 74, 0.15);
  background: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
  color: #13364a;
  width: 200px;
  outline: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}
.blog-search-input:focus {
  border-color: rgba(19, 54, 74, 0.4);
  box-shadow: 0 0 0 3px rgba(19, 54, 74, 0.06);
}
.blog-search-input::placeholder {
  color: rgba(19, 54, 74, 0.4);
}

/* ── Load More button ────────────────────────────────── */
.btn-load-more {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.75rem 2rem;
  border-radius: 999px;
  border: 1.5px solid rgba(19, 54, 74, 0.2);
  background: rgba(255, 255, 255, 0.7);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #13364a;
  cursor: pointer;
  transition:
    background 0.2s,
    box-shadow 0.2s,
    transform 0.2s;
}
.btn-load-more:hover {
  background: #fff;
  box-shadow: 0 4px 16px rgba(19, 54, 74, 0.1);
  transform: translateY(-1px);
}

@media (prefers-reduced-motion: reduce) {
  .blog-card-featured,
  .blog-card-side,
  .blog-card,
  .blog-card-img,
  .blog-side-img,
  .btn-load-more {
    transition: none;
  }

  .blog-card-featured:hover,
  .blog-card-side:hover,
  .blog-card:hover,
  .blog-card-featured:hover .blog-card-img,
  .blog-card:hover .blog-card-img,
  .blog-card-side:hover .blog-side-img,
  .btn-load-more:hover {
    transform: none;
  }
}
</style>
