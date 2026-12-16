import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

type CachedHandler = (event: unknown) => Promise<unknown>

let handler: CachedHandler
let statusCodes: number[] = []

beforeAll(async () => {
  // Expose the wrapped handler itself, so the test can call it without Nitro's cache.
  vi.stubGlobal('defineCachedEventHandler', (fn: CachedHandler) => fn)
  vi.stubGlobal(
    '$fetch',
    vi.fn(async () => {
      throw new Error('GitHub unavailable')
    }),
  )
  vi.stubGlobal('setResponseStatus', (_event: unknown, code: number) => {
    statusCodes.push(code)
  })
  handler = (await import('../server/api/changelog.get')).default as unknown as CachedHandler
})

afterAll(() => {
  vi.unstubAllGlobals()
})

describe('changelog API', () => {
  it('flags a failed GitHub fetch as an error, so Nitro does not cache an empty list', async () => {
    statusCodes = []

    const body = await handler({})

    expect(body).toEqual({ entries: [] })
    // Nitro only caches responses below 400 (node_modules/nitropack cache.mjs, validate).
    expect(statusCodes.some((code) => code >= 400)).toBe(true)
  })
})
