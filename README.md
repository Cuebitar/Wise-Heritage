# Dental Showcase Website

Nuxt 4 marketing site with Firebase Auth for admin access and Firestore for product, blog, and enquiry data.

## Firebase setup

1. Create a Firebase project in the Firebase console.
2. Add a Web app inside that project.
3. Enable `Authentication`:
   Use the `Email/Password` provider because the admin login page uses `signInWithEmailAndPassword`.
4. Create Firestore Database:
   Start in production mode if you are ready to add rules, or test mode for quick local setup.
5. Copy [.env.example](/Users/shawnliuhansheng/Development/Dental Showcase Website/.env.example) to `.env` and fill in your Firebase web app credentials.

Expected env vars:

```env
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
```

## What this project uses Firebase for

- `Auth`: admin sign-in at [pages/login.vue](/Users/shawnliuhansheng/Development/Dental Showcase Website/pages/login.vue)
- `Firestore / products`: admin product CRUD at [pages/admin-product/index.vue](/Users/shawnliuhansheng/Development/Dental Showcase Website/pages/admin-product/index.vue) and [pages/admin-product/[id].vue](/Users/shawnliuhansheng/Development/Dental Showcase Website/pages/admin-product/[id].vue)
- `Firestore / blogs`: planned blog collection for CMS-managed posts. Current public blog pages still read from [data/blog.ts](/Users/shawnliuhansheng/Development/Dental Showcase Website/data/blog.ts).
- `Firestore / enquiries`: public contact form submissions at [pages/contact.vue](/Users/shawnliuhansheng/Development/Dental Showcase Website/pages/contact.vue)
- `Firestore / settings/companyProfile`: company details edited from [pages/admin-profile.vue](/Users/shawnliuhansheng/Development/Dental Showcase Website/pages/admin-profile.vue) and read by the public site through [composables/useSiteContent.js](/Users/shawnliuhansheng/Development/Dental Showcase Website/composables/useSiteContent.js)
- `Auth / password rotation`: enforced via [pages/admin-password.vue](/Users/shawnliuhansheng/Development/Dental Showcase Website/pages/admin-password.vue) and [middleware/password-update.js](/Users/shawnliuhansheng/Development/Dental Showcase Website/middleware/password-update.js)

Collections expected by the app:

- `products`
- `blogs`
- `enquiries`
- `settings`
  with document id `companyProfile`

## Recommended Firestore rules

These rules match the current app behavior and the new company-profile editor: anyone can create an enquiry, products and blogs are publicly readable but only admin users can manage them, and the public site can read the single `settings/companyProfile` document.

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{document=**} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /blogs/{document=**} {
      allow read: if true;
      allow write: if isAdmin();
    }

    match /enquiries/{document=**} {
      allow create: if true;
      allow read, update, delete: if isAdmin();
    }

    match /settings/{documentId} {
      allow read: if documentId == 'companyProfile';
      allow write: if documentId == 'companyProfile' && isAdmin();
    }

    function isAdmin() {
      return request.auth != null && request.auth.token.role == 'admin';
    }
  }
}
```

## Create the first admin user

In Firebase Console:

1. Go to `Authentication`.
2. Open `Users`.
3. Add a user with email and password.
4. Grant admin claims from your terminal:

```bash
npm run set-admin -- --email admin@example.com --password-updated false
```

5. Sign out and sign back in through `/login` with that account.

The script sets these Firebase custom claims:

- `role: 'admin'`
- `passwordUpdated: false`

After the user changes their password, the app can mark `passwordUpdated` to `true` through the authenticated server endpoint at [server/api/auth/password-updated.post.ts](/Users/shawnliuhansheng/Development/Dental Showcase Website/server/api/auth/password-updated.post.ts).

## Suggested company profile shape

Store public company details in one Firestore document:

- Collection: `settings`
- Document id: `companyProfile`

Suggested fields:

```json
{
  "brand": "Wise Heritage",
  "legalName": "Wise Heritage Sdn. Bhd.",
  "description": "Short site-wide SEO description",
  "aboutDescription": "About page introduction",
  "domain": "https://wiseheritage.com.my",
  "email": "hello@example.com",
  "contactEmail": "sales@example.com",
  "phone": "+603 1234 5678",
  "mobile": "+6012 345 6789",
  "whatsappNumber": "60123456789",
  "whatsappPrefillMessage": "Hello Wise Heritage...",
  "addressLines": ["Line 1", "Line 2"],
  "businessHours": ["Monday-Friday, 9:00am-6:00pm"],
  "socialLinks": {
    "facebook": "",
    "instagram": "",
    "linkedin": "",
    "youtube": ""
  }
}
```

## Admin SDK credentials

The admin script and server-side claims endpoint need Firebase Admin SDK credentials. Use either:

- `GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/to/service-account.json`
- or the inline vars in [.env.example](/Users/shawnliuhansheng/Development/Dental Showcase Website/.env.example): `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, `FIREBASE_ADMIN_PRIVATE_KEY`

## Local development

```bash
npm run dev
```

## Sync live data to staging

Staging (`staging.wiseheritage.com.my`) has its own Firestore project (`wise-heritage-staging`) but reads the same Storage bucket as live, so product images work there as-is once the Firestore documents match. Mirror live Firestore into staging with:

```bash
npm run sync-staging
```

Options (pass after `--`):

- `--dry-run` — show what would change without writing anything
- `--prune` — also delete staging documents that no longer exist on live (asks for confirmation; add `--yes` to skip)
- `--collections=products,settings` — limit the sync to specific collections

Needs live admin credentials in `.env` and staging admin credentials in `.env.staging` (or set `STAGING_ENV_FILE`). Live is never written to. Auth users are not synced — staging keeps its own admin accounts.

## Firebase emulator commands

The repo now includes [firebase.json](/Users/shawnliuhansheng/Development/Dental Showcase Website/firebase.json) and [firestore.rules](/Users/shawnliuhansheng/Development/Dental Showcase Website/firestore.rules) for local emulator use.

Start Auth, Firestore, Storage, and the Emulator UI with:

```bash
firebase emulators:start
```

Default ports:

- Auth: `9099`
- Firestore: `8080`
- Storage: `9199`
- Emulator UI: `4000`

Firebase is initialized in [plugins/firebase.client.js](/Users/shawnliuhansheng/Development/Dental Showcase Website/plugins/firebase.client.js), and the runtime config mapping lives in [nuxt.config.ts](/Users/shawnliuhansheng/Development/Dental Showcase Website/nuxt.config.ts).
