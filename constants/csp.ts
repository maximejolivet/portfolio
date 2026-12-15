// Inline handler @nuxt/image injects on SSR images. Allowed by hash in nuxt.config.ts
// (script-src-attr). test/csp.spec.ts fails if @nuxt/image changes this string.
export const NUXT_IMAGE_ONERROR = 'this.setAttribute(\'data-error\', 1)'
export const NUXT_IMAGE_ONERROR_HASH = 'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='
