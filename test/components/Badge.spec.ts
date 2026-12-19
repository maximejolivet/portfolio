// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/ui/Badge.vue'
import { mountComponent } from './harness'

describe('Badge', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
