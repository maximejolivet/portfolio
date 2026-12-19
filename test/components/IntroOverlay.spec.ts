// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/sections/IntroOverlay.vue'
import { mountComponent } from './harness'

describe('IntroOverlay', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
