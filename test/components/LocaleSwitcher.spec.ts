// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/navigation/LocaleSwitcher.vue'
import { mountComponent } from './harness'

describe('LocaleSwitcher', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
