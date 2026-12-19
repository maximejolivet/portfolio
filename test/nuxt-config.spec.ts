import { describe, expect, it, vi } from 'vitest'

// nuxt.config.ts is plain data: defineNuxtConfig is only an identity helper outside Nuxt.
vi.stubGlobal('defineNuxtConfig', (config: unknown) => config)

describe('nuxt.config', () => {
  it('allows WebAssembly compilation only on the CV routes', async () => {
    const { default: config } = await import('~/nuxt.config')
    const rules = config.routeRules ?? {}
    for (const route of ['/fr/cv', '/en/cv']) {
      const csp = (rules[route] as { security?: { headers?: { contentSecurityPolicy?: Record<string, string[]> } } })
        .security?.headers?.contentSecurityPolicy
      expect(csp?.['script-src']).toContain('\'wasm-unsafe-eval\'')
      expect(csp?.['script-src']).not.toContain('\'unsafe-eval\'')
    }
    expect(rules['/fr']).toBeUndefined()
  })

  it('serves the Google fonts through @nuxt/fonts with the three brand families', async () => {
    const { default: config } = await import('~/nuxt.config')
    const families = (config.fonts as { families: { name: string, provider?: string }[] }).families
    expect(families.map((f) => f.name)).toEqual(['Bricolage Grotesque', 'Karla', 'IBM Plex Mono'])
    expect(families.every((f) => f.provider === 'google')).toBe(true)
  })
})
