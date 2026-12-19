import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { useUiStore } from '~/stores/ui'

describe('useUiStore', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('starts with the mobile menu closed and toggles it', () => {
    const store = useUiStore()
    expect(store.mobileMenuOpen).toBe(false)
    store.toggleMobileMenu()
    expect(store.mobileMenuOpen).toBe(true)
    store.closeMobileMenu()
    expect(store.mobileMenuOpen).toBe(false)
  })

  it('opens the mobile menu explicitly', () => {
    const store = useUiStore()
    store.openMobileMenu()
    expect(store.mobileMenuOpen).toBe(true)
  })
})
