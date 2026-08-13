import { useSiteContent } from '~/composables/useSiteContent.js'

/**
 * Loads settings/companyProfile before the app renders — on the server as well as
 * the client — so admin-edited company details are present in the initial HTML
 * (meta description, footer contact block, contact channels) rather than being
 * swapped in after hydration.
 *
 * Runs on both sides deliberately: on the server the result lands in `useState`
 * and is serialised into the Nuxt payload, so when this same plugin runs during
 * hydration the `siteSettingsLoaded` guard short-circuits and no second request
 * is made.
 */
export default defineNuxtPlugin(async () => {
  const { loadCompanyProfile } = useSiteContent()
  await loadCompanyProfile()
})
