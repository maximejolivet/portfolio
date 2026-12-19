// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/sections/AboutSection.vue'
import { mountComponent } from './harness'

describe('AboutSection', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
