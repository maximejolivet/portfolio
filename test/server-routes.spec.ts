import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import * as outline from '~/server/utils/outline'

const supabase = vi.hoisted(() => ({
  result: { data: null as unknown, error: null as unknown },
  client: null as unknown,
}))

vi.mock('@supabase/supabase-js', () => ({
  createClient: () => {
    const query = {
      select: () => query,
      eq: () => query,
      lte: () => query,
      maybeSingle: async () => supabase.result,
      then: (resolve: (value: unknown) => unknown) => resolve(supabase.result),
    }
    supabase.client = { from: () => query }
    return supabase.client
  },
}))

// Nitro auto-imports: the handlers are plain functions outside a server.
Object.entries(outline).forEach(([name, fn]) => vi.stubGlobal(name, fn))
const setHeaders: Record<string, string> = {}
vi.stubGlobal('defineCachedEventHandler', <T>(handler: T) => handler)
vi.stubGlobal('defineSitemapEventHandler', <T>(handler: T) => handler)
vi.stubGlobal('getQuery', (event: { query: Record<string, string> }) => event.query)
vi.stubGlobal('setHeader', (_event: unknown, name: string, value: string) => {
  setHeaders[name] = value
})
vi.stubGlobal('createError', (options: { statusCode: number, statusMessage: string }) =>
  Object.assign(new Error(options.statusMessage), options))
vi.stubGlobal('useRuntimeConfig', () => ({ public: { supabaseUrl: 'https://db.example.com', supabaseKey: 'anon' } }))
vi.stubGlobal('useStorage', () => ({
  getItemRaw: async (path: string) => new Uint8Array(readFileSync(join(process.cwd(), 'server/assets', path))),
}))

beforeEach(() => {
  supabase.result = { data: null, error: null }
})

describe('project-title.svg route', () => {
  it('answers an empty SVG for a malformed id without querying the database', async () => {
    const { default: handler } = await import('~/server/api/project-title.svg.get')
    const svg = await handler({ query: { id: 'not valid!' } } as never)
    expect(svg).toContain('width="1"')
    expect(supabase.client).toBeNull()
    expect(setHeaders['Content-Type']).toBe('image/svg+xml')
  })

  it('draws the French title as outlines by default', async () => {
    supabase.result = { data: { title_fr: 'Projet démo', title_en: 'Demo project' }, error: null }
    const { default: handler } = await import('~/server/api/project-title.svg.get')
    const svg = await handler({ query: { id: 'abc-123' } } as never)
    expect(svg).toContain('<svg')
    expect(svg).toContain('<use href=')
    expect(svg).not.toContain('<text')
  })

  it('draws the English title when asked for English', async () => {
    supabase.result = { data: { title_fr: 'Projet', title_en: 'Demo' }, error: null }
    const { default: handler } = await import('~/server/api/project-title.svg.get')
    const svg = await handler({ query: { id: 'abc-123', lang: 'en' } } as never)
    expect(svg).toContain('<use href=')
  })

  it('answers an empty SVG for an unknown project', async () => {
    const { default: handler } = await import('~/server/api/project-title.svg.get')
    const svg = await handler({ query: { id: 'missing-1' } } as never)
    expect(svg).toContain('width="1"')
  })

  it('answers 503 on a database error, so the failure is not cached', async () => {
    supabase.result = { data: null, error: { message: 'down' } }
    const { default: handler } = await import('~/server/api/project-title.svg.get')
    await expect(handler({ query: { id: 'abc-123' } } as never)).rejects.toMatchObject({ statusCode: 503 })
  })
})

describe('sitemap urls source', () => {
  it('lists the personal project pages in French', async () => {
    supabase.result = { data: [{ slug: 'demo', category: 'personal', published_at: '2025-01-01' }], error: null }
    const { default: handler } = await import('~/server/api/__sitemap__/urls')
    const urls = await (handler as unknown as () => Promise<unknown[]>)()
    expect(urls).toEqual([{ loc: '/fr/projets/demo', lastmod: '2025-01-01', _i18nTransform: true }])
  })

  it('returns no URL when the database cannot be read', async () => {
    supabase.result = { data: null, error: { message: 'down' } }
    const { default: handler } = await import('~/server/api/__sitemap__/urls')
    const urls = await (handler as unknown as () => Promise<unknown[]>)()
    expect(urls).toEqual([])
  })
})
