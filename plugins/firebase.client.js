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
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import { connectAuthEmulator, getAuth, onIdTokenChanged } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore";

export default defineNuxtPlugin(async () => {
  const config = useRuntimeConfig();

  const firebaseConfig = {
    apiKey: config.public.firebaseApiKey,
    authDomain: config.public.firebaseAuthDomain,
    projectId: config.public.firebaseProjectId,
    storageBucket: config.public.firebaseStorageBucket,
    messagingSenderId: config.public.firebaseMessagingSenderId,
    appId: config.public.firebaseAppId,
  };

  const hasMissingConfig = Object.values(firebaseConfig).some(
    (value) => !value || String(value).includes("your-"),
  );

  if (hasMissingConfig) {
    console.error(
      "[Firebase] Missing or placeholder Firebase environment variables. Update .env with real Firebase web app credentials and restart the Nuxt server.",
    );
  }

  const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  const useEmulators = Boolean(config.public.firebaseUseEmulators || false);
  const appCheckSiteKey = config.public.firebaseAppCheckSiteKey;

  // App Check attests that requests come from this real web app, not a script.
  // Skipped entirely until a site key is registered — see .env.example. Also
  // skipped against emulators, which aren't wired up for App Check locally.
  if (appCheckSiteKey && !useEmulators) {
    if (import.meta.dev) {
      // Bypasses live reCAPTCHA verification in local dev. The first run logs a
      // debug token to the console — register it once in Firebase Console →
      // App Check → Apps → this app → Manage debug tokens.
      self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    }
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(appCheckSiteKey),
      isTokenAutoRefreshEnabled: true,
    });
  } else if (!appCheckSiteKey && !useEmulators) {
    console.warn(
      "[Firebase] App Check site key not configured — requests aren't attested. Set FIREBASE_APPCHECK_SITE_KEY once registered in the Firebase console.",
    );
  }

  const auth = getAuth(app);
  const db = getFirestore(app);

  if (useEmulators) {
    connectAuthEmulator(
      auth,
      `http://${config.public.firebaseAuthEmulatorHost}:${config.public.firebaseAuthEmulatorPort}`,
      { disableWarnings: true },
    );
    connectFirestoreEmulator(
      db,
      config.public.firebaseFirestoreEmulatorHost,
      config.public.firebaseFirestoreEmulatorPort,
    );
  }

  const authUser = useState("auth_user", () => null);
  const authReady = useState("auth_ready", () => false);
  const authClaims = useState("auth_claims", () => ({
    role: null,
    passwordUpdated: false,
  }));

  // Wait for Firebase to restore auth state before the app mounts.
  // This ensures middleware always sees the correct user on first render.
  await new Promise((resolve) => {
    let settled = false;

    onIdTokenChanged(auth, async (firebaseUser) => {
      authUser.value = firebaseUser;
      if (firebaseUser) {
        const tokenResult = await firebaseUser.getIdTokenResult();
        authClaims.value = {
          role: tokenResult.claims.role ?? null,
          passwordUpdated: Boolean(tokenResult.claims.passwordUpdated),
        };
      } else {
        authClaims.value = {
          role: null,
          passwordUpdated: false,
        };
      }

      authReady.value = true;
      if (!settled) {
        settled = true;
        resolve();
      }
    });
  });

  return {
    provide: {
      firebaseAuth: auth,
      db,
    },
  };
});
