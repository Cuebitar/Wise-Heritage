<template>
  <div ref="scopeRoot">
    <slot />
  </div>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from '#imports'

const scopeRoot = ref(null)
const route = useRoute()

const candidateSelector = [
  'section > div',
  'section > article',
  'section > a',
  'section > form',
  'section > ul',
  'section > ol',
  '.surface-panel',
  '.surface-panel-dark',
  '.editorial-grid > *',
].join(', ')

let revealObserver
let scrollFrame = 0
let parallaxNodes = []

const clearMotion = () => {
  revealObserver?.disconnect()
  revealObserver = undefined
  parallaxNodes = []
}

const setMobileParallax = () => {
  if (!process.client || !parallaxNodes.length) return

  const isMobile = window.innerWidth < 768

  parallaxNodes.forEach((node) => {
    if (!isMobile) {
      node.style.setProperty('--site-parallax-y', '0px')
      return
    }

    const rect = node.getBoundingClientRect()
    const viewportHeight = window.innerHeight || 1
    const elementCenter = rect.top + (rect.height / 2)
    const distanceFromCenter = (viewportHeight * 0.56) - elementCenter
    const progress = distanceFromCenter / viewportHeight
    const depth = Number(node.dataset.siteDepth ?? 14)
    const yShift = Math.max(Math.min(progress * depth, depth), -depth)

    node.style.setProperty('--site-parallax-y', `${yShift.toFixed(2)}px`)
  })
}

const onScroll = () => {
  if (scrollFrame) return

  scrollFrame = window.requestAnimationFrame(() => {
    setMobileParallax()
    scrollFrame = 0
  })
}

const initializeMotion = async () => {
  await nextTick()

  if (!process.client || !scopeRoot.value) return

  clearMotion()

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const candidates = [...scopeRoot.value.querySelectorAll(candidateSelector)].filter((node) => {
    return (
      !node.closest('[data-motion="none"]') &&
      !node.classList.contains('scroll-reveal') &&
      !node.classList.contains('mobile-parallax')
    )
  })

  candidates.forEach((node, index) => {
    node.classList.add('site-scroll-reveal', 'site-mobile-parallax')
    node.style.setProperty('--site-reveal-delay', `${Math.min(index * 0.04, 0.18)}s`)
    node.dataset.siteDepth = String(12 + ((index % 4) * 3))
  })

  parallaxNodes = candidates

  if (prefersReducedMotion) {
    candidates.forEach((node) => node.classList.add('is-site-visible'))
    return
  }

  // Reveal on load anything within the first viewport-and-a-quarter. These wrappers sit
  // at opacity 0 until revealed, so a section straddling the fold would otherwise hide
  // its contents — and because this scope wraps every page, it would override any
  // page-level reveal handling from an ancestor element.
  const REVEAL_LOOKAHEAD = 1.25
  const deferred = []

  candidates.forEach((node) => {
    if (node.getBoundingClientRect().top < window.innerHeight * REVEAL_LOOKAHEAD) {
      node.classList.add('is-site-visible')
    } else {
      deferred.push(node)
    }
  })

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-site-visible')
          revealObserver?.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.16,
      rootMargin: '0px 0px -10% 0px',
    },
  )

  deferred.forEach((node) => revealObserver?.observe(node))
  setMobileParallax()
}

onMounted(async () => {
  await initializeMotion()
  if (process.client) {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  }
})

watch(
  () => route.fullPath,
  async () => {
    await initializeMotion()
  },
)

onUnmounted(() => {
  clearMotion()
  if (process.client) {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
    if (scrollFrame) {
      window.cancelAnimationFrame(scrollFrame)
    }
  }
})
</script>
