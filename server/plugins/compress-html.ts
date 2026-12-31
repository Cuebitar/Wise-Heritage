import { brotliCompressSync, constants, gzipSync } from 'node:zlib'

// Nitro serves static assets precompressed, but SSR HTML goes out raw — and Firebase
// App Hosting's CDN passes it through uncompressed. The homepage is ~135 kB of HTML
// (most of it the hydration payload), which compresses to roughly a fifth of that.
// Brotli quality 5 keeps the per-request CPU cost low while compressing far better
// than gzip.
const MIN_BYTES = 1024

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:response', (response, { event }) => {
    if (typeof response.body !== 'string' || response.body.length < MIN_BYTES) return

    response.headers ??= {}
    const headers = response.headers as Record<string, string>
    if (headers['content-encoding']) return

    const accepted = getRequestHeader(event, 'accept-encoding') ?? ''
    let body: Buffer
    let encoding: string

    if (/\bbr\b/.test(accepted)) {
      body = brotliCompressSync(response.body, {
        params: { [constants.BROTLI_PARAM_QUALITY]: 5 },
      })
      encoding = 'br'
    } else if (/\bgzip\b/.test(accepted)) {
      body = gzipSync(response.body, { level: 6 })
      encoding = 'gzip'
    } else {
      return
    }

    response.body = body
    headers['content-encoding'] = encoding
    headers.vary = headers.vary ? `${headers.vary}, Accept-Encoding` : 'Accept-Encoding'
    delete headers['content-length']
  })
})
