// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/sections/ProjectsSection.vue'
import { mountSuspended } from './harness'

describe('ProjectsSection', () => {
  it('renders once its async data has loaded', async () => {
    const wrapper = await mountSuspended(Component)
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
