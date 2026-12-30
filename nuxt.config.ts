// https://nuxt.com/docs/api/configuration/nuxt-config
import { blogPosts } from './data/blog'

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },

  modules: ['@nuxtjs/sitemap', '@nuxtjs/robots', '@nuxtjs/tailwindcss', '@pinia/nuxt'],

  // Used by @nuxtjs/sitemap for absolute URLs in sitemap + canonical refs
  site: {
    url: 'https://wiseheritage.com.my',
    name: 'Wise Heritage',
  },

  sitemap: {
    // Products are fetched live from Firestore via this endpoint
    sources: ['/api/sitemap-urls'],
    // Blog posts derived from data/blog.ts — same source as the public blog pages
    urls: [
      // Static pages whose head/markup changed — merged with auto-discovered routes.
      // Update the date when a page's SEO-relevant output changes.
      { loc: '/', lastmod: '2026-11-17' },
      { loc: '/products', lastmod: '2026-11-17' },
      { loc: '/services', lastmod: '2026-11-17' },
      ...blogPosts
        .filter(p => p.isPublished)
        .map(p => ({
          loc: `/blog/${p.slug}`,
          lastmod: p.updatedAt.toISOString().slice(0, 10),
        })),
    ],
    // Exclude all admin and auth pages from auto-discovery
    exclude: [
      '/login',
      '/admin-password',
      '/admin-profile',
      '/admin-product/**',
      '/admin/**',
    ],
  },

  robots: {
    groups: [
      {
        userAgent: ['*'],
        disallow: ['/login', '/admin-password', '/admin-profile', '/admin-product', '/admin/'],
      },
      { userAgent: ['GPTBot'], allow: ['/'] },
      { userAgent: ['OAI-SearchBot'], allow: ['/'] },
      { userAgent: ['Google-Extended'], allow: ['/'] },
      { userAgent: ['ClaudeBot'], allow: ['/'] },
      { userAgent: ['PerplexityBot'], allow: ['/'] },
      // Training-only crawlers — no citation value
      { userAgent: ['CCBot'], disallow: ['/'] },
      { userAgent: ['Bytespider'], disallow: ['/'] },
      { userAgent: ['cohere-ai'], disallow: ['/'] },
      { userAgent: ['anthropic-ai'], disallow: ['/'] },
    ],
    sitemap: 'https://wiseheritage.com.my/sitemap.xml',
  },

  css: ['~/assets/main.css'],

  runtimeConfig: {
    public: {
      firebaseApiKey: process.env.FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.FIREBASE_APP_ID || '',
      firebaseUseEmulators: process.env.FIREBASE_USE_EMULATORS === 'true',
      firebaseAuthEmulatorHost: process.env.FIREBASE_AUTH_EMULATOR_HOST || '127.0.0.1',
      firebaseAuthEmulatorPort: Number(process.env.FIREBASE_AUTH_EMULATOR_PORT || 9099),
      firebaseFirestoreEmulatorHost: process.env.FIREBASE_FIRESTORE_EMULATOR_HOST || '127.0.0.1',
      firebaseFirestoreEmulatorPort: Number(process.env.FIREBASE_FIRESTORE_EMULATOR_PORT || 8080),
      // reCAPTCHA v3 site key for Firebase App Check — see plugins/firebase.client.js.
      // Left empty until registered in the Firebase console; App Check stays off until then.
      firebaseAppCheckSiteKey: process.env.FIREBASE_APPCHECK_SITE_KEY || '',
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s | Wise Heritage',
      // Google tag — declared once here so every page gets exactly one copy.
      // tagPriority 'critical' renders it at the very top of <head>.
      script: [
        {
          src: 'https://www.googletagmanager.com/gtm.js?id=G-FJQGY0P4L2',
          async: true,
          tagPriority: 'critical',
        },
        {
          innerHTML: "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());",
          tagPriority: 'critical',
        },
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#13364a' },
        // Default Open Graph fallbacks — overridden per page via useSeoMeta
        { property: 'og:image', content: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Wise Heritage — Authorised Representative of EMS Dental in Malaysia' },
        { property: 'og:locale', content: 'en_MY' },
        { property: 'og:type', content: 'website' },
        // Twitter / X Card defaults
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://firebasestorage.googleapis.com/v0/b/wise-heritage-dev.firebasestorage.app/o/site%2Fog-image.png?alt=media&token=edee545a-5948-41ae-b768-bf22e2ad3015' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Cormorant+Garamond:wght@500;600;700&display=swap',
        },
        // Favicons — place these files in /public/
        // Points at the same file the navbar and footer render, so the tab icon can never
        // drift from the on-page logo. Modern browsers prefer this SVG and rasterise it at
        // device resolution; the .ico/.png below are the fallback for older ones.
        { rel: 'icon', type: 'image/svg+xml', href: '/brand-logo.svg' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
      ],
    },
  },

  // Security headers applied globally
  routeRules: {
    '/**': {
      headers: {
        'X-Frame-Options': 'DENY',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
      },
    },
  },

  devServer: {
    port: 3000,
  },

  vite: {
    server: {
      allowedHosts: ['f162-2001-e68-542f-1f1c-3cd2-ee35-4351-90e0.ngrok-free.app'],
    },
  },
})
