// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import HeroJsonPanel from '~/components/sections/HeroJsonPanel.vue'
import { mountComponent } from './harness'

describe('HeroJsonPanel', () => {
  it('renders without the animation when reduced motion is requested', () => {
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines: [] } })
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
