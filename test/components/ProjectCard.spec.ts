// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import ProjectCard from '~/components/cards/ProjectCard.vue'
import { mountComponent } from './harness'
import { sampleProject } from './fixtures'

describe('ProjectCard', () => {
  it('renders the project title and tagline', () => {
    const wrapper = mountComponent(ProjectCard, { props: { project: sampleProject } })
    expect(wrapper.text()).toContain('Demo project')
    expect(wrapper.text()).toContain('A sample case study')
  })
})
