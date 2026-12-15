import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { NUXT_IMAGE_ONERROR, NUXT_IMAGE_ONERROR_HASH } from '~/constants/csp'

describe('CSP hash for the Nuxt Image onerror handler', () => {
  it('matches the handler string in the installed @nuxt/image', () => {
    const dir = 'node_modules/@nuxt/image/dist/runtime/components/'
    for (const file of ['NuxtImg.vue', 'NuxtPicture.vue']) {
      expect(readFileSync(dir + file, 'utf8')).toContain(NUXT_IMAGE_ONERROR)
    }
  })

  it('is the SHA-256 of that handler string', () => {
    const digest = createHash('sha256').update(NUXT_IMAGE_ONERROR).digest('base64')
    expect(NUXT_IMAGE_ONERROR_HASH).toBe(`sha256-${digest}`)
  })
})
