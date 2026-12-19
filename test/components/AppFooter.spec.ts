// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/layout/AppFooter.vue'
import { mountComponent } from './harness'

describe('AppFooter', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
