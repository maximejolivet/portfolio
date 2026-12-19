// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { PREFERENCES_STORAGE_KEY } from '~/utils/preferences'
import { installNuxtGlobals } from './components/harness'

describe('usePreferences', () => {
  beforeEach(() => {
    installNuxtGlobals()
    localStorage.clear()
    delete document.documentElement.dataset.textScale
    delete document.documentElement.dataset.motion
    delete document.documentElement.dataset.contrast
  })

  it('applies the stored choices to <html> on load', async () => {
    localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify({ textScale: 'large', motion: 'reduce', contrast: 'high' }))
    const { usePreferences } = await import('~/composables/usePreferences')
    const { load, preferences } = usePreferences()
    load()
    expect(preferences.value.motion).toBe('reduce')
    expect(document.documentElement.dataset.motion).toBe('reduce')
  })

  it('keeps the defaults when the stored value is not valid JSON', async () => {
    localStorage.setItem(PREFERENCES_STORAGE_KEY, '{not json')
    const { usePreferences } = await import('~/composables/usePreferences')
    const { load, preferences } = usePreferences()
    expect(() => load()).not.toThrow()
    expect(preferences.value).toBeDefined()
  })

  it('stores a change and resets it', async () => {
    const { usePreferences } = await import('~/composables/usePreferences')
    const { set, reset, preferences } = usePreferences()
    set('contrast', 'high')
    expect(document.documentElement.dataset.contrast).toBe('high')
    expect(JSON.parse(localStorage.getItem(PREFERENCES_STORAGE_KEY) ?? '{}').contrast).toBe('high')
    reset()
    expect(localStorage.getItem(PREFERENCES_STORAGE_KEY)).toBeNull()
    expect(preferences.value.contrast).not.toBe('high')
  })

  it('still applies a change when storage refuses to write', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    const { usePreferences } = await import('~/composables/usePreferences')
    const { set } = usePreferences()
    expect(() => set('motion', 'reduce')).not.toThrow()
    expect(document.documentElement.dataset.motion).toBe('reduce')
    vi.restoreAllMocks()
  })
})
