/**
 * composables/useAuth.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Auth composable wrapping Firebase email/password sign-in and sign-out.
 * Reads from the global state set by plugins/firebase.client.js so that all
 * components share the same reactive auth state.
 *
 * Usage:
 *   const { user, login, logout } = useAuth()
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { signInWithEmailAndPassword, signOut } from 'firebase/auth'

export const useAuth = () => {
  const { $firebaseAuth } = useNuxtApp()

  /** Reactive current user — null when signed out */
  const user = useState('auth_user')

  /**
   * Sign in with email and password.
   * Throws a Firebase AuthError on bad credentials — caller should catch and
   * display a user-facing message.
   */
  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword($firebaseAuth, email, password)
    return credential.user
  }

  /**
   * Sign out and redirect to /login.
   */
  const logout = async () => {
    await signOut($firebaseAuth)
    await navigateTo('/login')
  }

  return { user, login, logout }
}
