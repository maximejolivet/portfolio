// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import Component from '~/components/sections/NowSection.vue'
import { mountSuspended } from './harness'

describe('NowSection', () => {
  it('renders once its async data has loaded', async () => {
    const wrapper = await mountSuspended(Component)
    expect(wrapper.findAll('li,article,section').length).toBeGreaterThan(0)
  })
})
