---
name: Wise Heritage project context
description: Key facts about the dental equipment distributor website — stack, Firebase setup, known issues resolved
type: project
---

Wise Heritage Sdn. Bhd. — Malaysian EMS dental equipment distributor showcase website.

**Stack:** Nuxt 4, Vue 3, Tailwind CSS, Firebase (Auth + Firestore), deployed on port 8080 in dev.

**Firebase integration (added 2026-04-16):**
- `plugins/firebase.client.js` — async plugin, blocks mount until auth state resolves
- `composables/useAuth.js` — login/logout/user state
- `middleware/auth.js` — protects /admin-product/** routes
- Firestore collections: `products` (admin-managed), `enquiries` (contact form submissions)
- Admin pages use `definePageMeta({ middleware: 'auth' })` and Firestore directly via `$db`
- Public product catalog still reads from `data/products.js` (static); admin Firestore and public static are separate — future work to unify via Firebase Admin SDK

**Why:** User wanted Firebase backend and auth setup alongside a UI/UX/security review.

**How to apply:** When working on admin features, always check auth guard is in place. When working on contact form, remember it submits to Firestore `enquiries` collection.
