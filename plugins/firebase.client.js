/**
 * plugins/firebase.client.js
 * ─────────────────────────────────────────────────────────────────────────────
 * Client-only, LAZY Firebase plugin. The Firebase SDK (app + App Check/reCAPTCHA
 * + Auth + Firestore) is several hundred kB of JS, and public pages never need
 * it to render — products, catalog order and the company profile all come from
 * the server API. Importing it statically put the whole SDK in the entry chunk
 * and made every visitor wait on an auth round-trip before the app hydrated.
 *
 * Nothing is downloaded until `$ensureFirebase()` is first called:
 *  - middleware/firebase.global.js calls it before /login and /admin* routes,
 *    so those pages can keep reading `$db` / `$firebaseAuth` synchronously;
 *  - the contact form calls it on submit.
 *
 * Once resolved, provides:
 *  - $firebaseAuth  — Firebase Auth instance
 *  - $db            — Firestore instance
 *
 * Sets global state (only after first initialisation):
 *  - auth_user  (useState) — Current Firebase User or null
 *  - auth_ready (useState) — True once the first auth state event has fired
 * ─────────────────────────────────────────────────────────────────────────────
 */

export default defineNuxtPlugin((nuxtApp) => {
  let ready = null

  const ensureFirebase = () => {
    ready ??= initFirebase(nuxtApp).catch((error) => {
      // Allow a retry (e.g. after a flaky network) instead of caching the failure.
      ready = null
      throw error
    })
    return ready
  }

  return {
    provide: {
      ensureFirebase,
    },
  };
});

async function initFirebase(nuxtApp) {
  // Grab Nuxt-context-bound values before the first await — after it the
  // composable context is gone.
  const { config, authUser, authReady, authClaims } = nuxtApp.runWithContext(() => ({
    config: useRuntimeConfig(),
    authUser: useState("auth_user", () => null),
    authReady: useState("auth_ready", () => false),
    authClaims: useState("auth_claims", () => ({
      role: null,
      passwordUpdated: false,
    })),
  }));

  const [
    { getApp, getApps, initializeApp },
    { initializeAppCheck, ReCaptchaV3Provider },
    { connectAuthEmulator, getAuth, onIdTokenChanged },
    { connectFirestoreEmulator, getFirestore },
  ] = await Promise.all([
    import("firebase/app"),
    import("firebase/app-check"),
    import("firebase/auth"),
    import("firebase/firestore"),
  ]);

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

  nuxtApp.provide("firebaseAuth", auth);
  nuxtApp.provide("db", db);

  // Wait for Firebase to restore auth state before resolving, so route
  // middleware that awaited this always sees the correct user.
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

  return { app, auth, db };
}
