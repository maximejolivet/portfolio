import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'

type CachedHandler = (event: unknown) => Promise<unknown>

let handler: CachedHandler
let statusCodes: number[] = []

beforeAll(async () => {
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
  handler = (await import('../server/api/github-activity.get')).default as unknown as CachedHandler
})

afterAll(() => {
  vi.unstubAllGlobals()
})

describe('github-activity API', () => {
  it('flags a failed events fetch as an error, so Nitro does not cache an empty list', async () => {
    statusCodes = []

    const body = await handler({})

    expect(body).toEqual({ activity: [] })
    expect(statusCodes.some((code) => code >= 400)).toBe(true)
  })
})
