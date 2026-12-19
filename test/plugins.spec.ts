// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { installNuxtGlobals } from './components/harness'

vi.mock('swiper/element/bundle', () => ({ register: vi.fn() }))

function mockMatchMedia(matches: boolean) {
  const listeners: ((event: { matches: boolean }) => void)[] = []
  window.matchMedia = (() => ({
    matches,
    addEventListener: (_: string, fn: (event: { matches: boolean }) => void) => listeners.push(fn),
  })) as unknown as typeof window.matchMedia
  return (next: boolean) => listeners.forEach((fn) => fn({ matches: next }))
}

describe('swiper.client plugin', () => {
  beforeEach(() => installNuxtGlobals())

  it('registers swiper straight away on phone widths', async () => {
    mockMatchMedia(true)
    const { default: plugin } = await import('~/plugins/swiper.client')
    plugin()
    const { register } = await import('swiper/element/bundle')
    await vi.waitFor(() => expect(register).toHaveBeenCalled())
  })

  it('waits for a phone width when the page loads on desktop', async () => {
    const change = mockMatchMedia(false)
    const { default: plugin } = await import('~/plugins/swiper.client')
    plugin()
    const { register } = await import('swiper/element/bundle')
    change(false)
    expect(register).not.toHaveBeenCalled()
    change(true)
    await vi.waitFor(() => expect(register).toHaveBeenCalled())
  })
})

describe('matomo.client plugin', () => {
  const runtime = (overrides: Record<string, string | undefined>) =>
    vi.stubGlobal('useRuntimeConfig', () => ({
      public: { matomoUrl: 'https://stats.example.com', matomoSiteId: '3', ...overrides },
    }))

  beforeEach(() => {
    installNuxtGlobals()
    delete window._paq
    Object.defineProperty(navigator, 'doNotTrack', { value: '0', configurable: true })
    document.head.innerHTML = ''
  })

  afterEach(() => vi.unstubAllGlobals())

  it('does nothing without a Matomo URL and site id', async () => {
    runtime({ matomoUrl: undefined })
    const { default: plugin } = await import('~/plugins/matomo.client')
    plugin()
    expect(document.head.querySelector('script')).toBeNull()
  })

  it('does nothing when the visitor sends Do Not Track', async () => {
    runtime({})
    Object.defineProperty(navigator, 'doNotTrack', { value: '1', configurable: true })
    const { default: plugin } = await import('~/plugins/matomo.client')
    plugin()
    expect(document.head.querySelector('script')).toBeNull()
  })

  it('loads Matomo without cookies and tracks the first route and each change', async () => {
    runtime({ matomoUrl: 'https://stats.example.com' })
    let afterEach: ((to: { fullPath: string }) => void) | undefined
    vi.stubGlobal('useRouter', () => ({
      afterEach: (fn: typeof afterEach) => { afterEach = fn },
      isReady: () => Promise.resolve(),
      currentRoute: { value: { fullPath: '/fr' } },
    }))
    const { default: plugin } = await import('~/plugins/matomo.client')
    plugin()
    expect(document.head.querySelector('script')?.getAttribute('src')).toBe('https://stats.example.com/matomo.js')
    expect(window._paq?.[0]).toEqual(['disableCookies'])
    expect(window._paq?.[1]).toEqual(['setTrackerUrl', 'https://stats.example.com/matomo.php'])
    await vi.waitFor(() => expect(window._paq?.some((e) => e[0] === 'trackPageView')).toBe(true))

    // The plugin keeps its own reference to the queue, so count new entries instead of replacing it.
    const before = window._paq?.length ?? 0
    afterEach?.({ fullPath: '/en/projects' })
    await vi.waitFor(() => expect(window._paq?.length).toBeGreaterThan(before))
    expect(window._paq?.slice(before).some((e) => e[0] === 'setCustomUrl')).toBe(true)
  })
})
