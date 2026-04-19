/**
 * plugins/firebase.client.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Client-only Firebase plugin. Initializes the Firebase app, Auth, and
 * Firestore, then blocks until the first onAuthStateChanged event resolves so
 * that auth state is always available before any route middleware runs.
 *
 * Provides:
 *  - $firebaseAuth  — Firebase Auth instance
 *  - $db            — Firestore instance
 *
 * Sets global state:
 *  - auth_user  (useState) — Current Firebase User or null
 *  - auth_ready (useState) — True once the first auth state event has fired
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// export default defineNuxtPlugin(async () => {
//   const config = useRuntimeConfig()

//   const firebaseConfig = {
//     apiKey: config.public.firebaseApiKey,
//     authDomain: config.public.firebaseAuthDomain,
//     projectId: config.public.firebaseProjectId,
//     storageBucket: config.public.firebaseStorageBucket,
//     messagingSenderId: config.public.firebaseMessagingSenderId,
//     appId: config.public.firebaseAppId,
//   }

//   const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
//   const auth = getAuth(app)
//   const db = getFirestore(app)

//   const authUser = useState('auth_user', () => null)
//   const authReady = useState('auth_ready', () => false)

//   // Wait for Firebase to restore auth state before the app mounts.
//   // This ensures middleware always sees the correct user on first render.
//   await new Promise((resolve) => {
//     const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
//       authUser.value = firebaseUser
//       authReady.value = true
//       unsubscribe()
//       resolve()
//     })
//   })

//   // Keep auth state in sync for sign-in / sign-out events
//   onAuthStateChanged(auth, (firebaseUser) => {
//     authUser.value = firebaseUser
//   })

//   return {
//     provide: {
//       firebaseAuth: auth,
//       db,
//     },
//   }
// })
