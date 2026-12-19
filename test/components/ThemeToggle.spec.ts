// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/navigation/ThemeToggle.vue'
import { mountComponent } from './harness'

describe('ThemeToggle', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
