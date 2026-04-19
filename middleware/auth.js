/**
 * middleware/auth.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Route guard that protects admin pages. Apply via:
 *   definePageMeta({ middleware: 'auth' })
 *
 * Because plugins/firebase.client.js awaits the first onAuthStateChanged event
 * before the app mounts, auth_user is guaranteed to reflect the real sign-in
 * state by the time this middleware runs on the client.
 *
 * On the server (SSR), Firebase cannot check auth so we pass through —
 * the client-side hydration run of this middleware enforces the redirect.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const user = useState('auth_user')
  if (!user.value) {
    return navigateTo('/login')
  }
})
