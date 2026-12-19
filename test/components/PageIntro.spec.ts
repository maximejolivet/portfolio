// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/sections/PageIntro.vue'
import { mountComponent } from './harness'

describe('PageIntro', () => {
  it('renders', () => {
    const wrapper = mountComponent(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
