import { defineStore } from 'pinia'

// Shared interface state. Not wired to components yet: MobileMenu still keeps its own ref.
export const useUiStore = defineStore('ui', {
  state: () => ({
    mobileMenuOpen: false,
  }),
  actions: {
    openMobileMenu() {
      this.mobileMenuOpen = true
    },
    closeMobileMenu() {
      this.mobileMenuOpen = false
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
  },
})
