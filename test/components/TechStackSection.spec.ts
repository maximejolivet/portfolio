// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/sections/TechStackSection.vue'
import { mountSuspended } from './harness'

describe('TechStackSection', () => {
  it('renders once its async data has loaded', async () => {
    const wrapper = await mountSuspended(Component)
    expect(wrapper.findAll('section,h2,h3').length).toBeGreaterThan(0)
  })
})
