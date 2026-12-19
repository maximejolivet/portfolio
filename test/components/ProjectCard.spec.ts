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

  it('shows a tag with a home-page chip as its logo, with the text kept for screen readers', () => {
    const project = { ...sampleProject, tags: ['Nuxt'] }
    const wrapper = mountComponent(ProjectCard, { props: { project } })

    expect(wrapper.find('use').attributes('href')).toContain('#tech-logos-nuxt-icon')
    expect(wrapper.find('.sr-only').text()).toBe('Nuxt')
  })

  it('leaves out tags without a chip, and chips outside the shown skill themes', () => {
    const project = { ...sampleProject, tags: ['Lando', 'PHP', 'Docker', 'Postman'] }
    const wrapper = mountComponent(ProjectCard, { props: { project } })

    expect(wrapper.findAll('li')).toHaveLength(1)
    expect(wrapper.text()).not.toContain('Lando')
    expect(wrapper.text()).not.toContain('Docker')
  })

  it('renders every tag, wrapping onto new lines instead of scrolling', () => {
    const project = { ...sampleProject, tags: ['PHP', 'Vue', 'Nuxt', 'Redis', 'JavaScript', 'Python'] }
    const wrapper = mountComponent(ProjectCard, { props: { project } })

    expect(wrapper.findAll('li')).toHaveLength(6)
    expect(wrapper.find('ul').classes()).toContain('flex-wrap')
    expect(wrapper.find('ul').classes()).not.toContain('overflow-x-auto')
  })
})
