/**
 * middleware/firebase.global.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Loads the (lazy) Firebase SDK before any route that talks to it directly —
 * the login page and every admin page. Global middleware runs before named
 * middleware, so `auth` / `password-update` always see restored auth state, and
 * page setup can read `$db` / `$firebaseAuth` from useNuxtApp() synchronously.
 *
 * Public pages skip this entirely and never download the SDK.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  if (to.path !== '/login' && !to.path.startsWith('/admin')) return

  await useNuxtApp().$ensureFirebase()
})
