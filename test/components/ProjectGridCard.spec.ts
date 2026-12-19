// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import ProjectGridCard from '~/components/cards/ProjectGridCard.vue'
import { mountComponent } from './harness'
import { sampleProject } from './fixtures'

describe('ProjectGridCard', () => {
  it('renders the project title', () => {
    const wrapper = mountComponent(ProjectGridCard, { props: { project: sampleProject } })
    expect(wrapper.text()).toContain('Demo project')
  })
})
