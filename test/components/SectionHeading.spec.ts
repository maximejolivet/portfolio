// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/ui/SectionHeading.vue'
import { mountComponent } from './harness'

describe('SectionHeading', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
