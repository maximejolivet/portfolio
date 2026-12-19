// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/ui/Button.vue'
import { mountComponent } from './harness'

describe('Button', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
