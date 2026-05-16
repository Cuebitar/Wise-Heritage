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

import { computed } from 'vue'
import {
  EmailAuthProvider,
  getIdToken,
  getIdTokenResult,
  reauthenticateWithCredential,
  reload,
  signInWithEmailAndPassword,
  signOut,
  updateEmail,
  updatePassword,
  updateProfile,
} from 'firebase/auth'

export const useAuth = () => {
  const { $firebaseAuth } = useNuxtApp()

  /** Reactive current user — null when signed out */
  const user = useState('auth_user')
  const claims = useState('auth_claims', () => ({ role: null, passwordUpdated: false }))

  const refreshClaims = async (force = false) => {
    if (!$firebaseAuth.currentUser) {
      claims.value = { role: null, passwordUpdated: false }
      return claims.value
    }

    const tokenResult = await getIdTokenResult($firebaseAuth.currentUser, force)
    claims.value = {
      role: tokenResult.claims.role ?? null,
      passwordUpdated: Boolean(tokenResult.claims.passwordUpdated),
    }
    return claims.value
  }

  const syncCurrentUser = async () => {
    if (!$firebaseAuth.currentUser) {
      user.value = null
      return null
    }

    await reload($firebaseAuth.currentUser)
    user.value = $firebaseAuth.currentUser
    return $firebaseAuth.currentUser
  }

  const reauthenticate = async (currentPassword) => {
    if (!$firebaseAuth.currentUser?.email) {
      throw new Error('No signed-in email/password user to reauthenticate.')
    }

    const credential = EmailAuthProvider.credential($firebaseAuth.currentUser.email, currentPassword)
    await reauthenticateWithCredential($firebaseAuth.currentUser, credential)
    return $firebaseAuth.currentUser
  }

  /**
   * Sign in with email and password.
   * Throws a Firebase AuthError on bad credentials — caller should catch and
   * display a user-facing message.
   */
  const login = async (email, password) => {
    const credential = await signInWithEmailAndPassword($firebaseAuth, email, password)
    const nextClaims = await refreshClaims(true)

    if (nextClaims.role !== 'admin') {
      await signOut($firebaseAuth)
      claims.value = { role: null, passwordUpdated: false }

      const error = new Error('This user is not an admin.')
      error.code = 'auth/insufficient-permission'
      throw error
    }

    return credential.user
  }

  /**
   * Sign out and redirect to /login.
   */
  const logout = async () => {
    await signOut($firebaseAuth)
    claims.value = { role: null, passwordUpdated: false }
    await navigateTo('/login')
  }

  /**
   * Change the current user's password, then mark the custom claim so the app
   * can tell whether the initial password has been replaced.
   */
  const updateOwnPassword = async (currentPassword, newPassword) => {
    if (!$firebaseAuth.currentUser) {
      throw new Error('No signed-in user to update password for.')
    }

    await reauthenticate(currentPassword)
    await updatePassword($firebaseAuth.currentUser, newPassword)

    const idToken = await getIdToken($firebaseAuth.currentUser, true)
    await $fetch('/api/auth/password-updated', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
      },
      body: { passwordUpdated: true },
    })

    await refreshClaims(true)
    await syncCurrentUser()
    return $firebaseAuth.currentUser
  }

  const updateOwnEmail = async (newEmail, currentPassword) => {
    if (!$firebaseAuth.currentUser) {
      throw new Error('No signed-in user to update email for.')
    }

    await reauthenticate(currentPassword)
    await updateEmail($firebaseAuth.currentUser, newEmail)
    await syncCurrentUser()
    return $firebaseAuth.currentUser
  }

  const updateOwnProfile = async ({ displayName }) => {
    if (!$firebaseAuth.currentUser) {
      throw new Error('No signed-in user to update profile for.')
    }

    await updateProfile($firebaseAuth.currentUser, { displayName })
    await syncCurrentUser()
    return $firebaseAuth.currentUser
  }

  const isAdmin = computed(() => claims.value.role === 'admin')
  const hasUpdatedPassword = computed(() => Boolean(claims.value.passwordUpdated))

  return {
    user,
    claims,
    isAdmin,
    hasUpdatedPassword,
    refreshClaims,
    reauthenticate,
    login,
    logout,
    syncCurrentUser,
    updateOwnPassword,
    updateOwnEmail,
    updateOwnProfile,
  }
}
