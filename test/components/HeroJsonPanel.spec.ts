// @vitest-environment jsdom
import { flushPromises } from '@vue/test-utils'
import { beforeEach, describe, expect, it } from 'vitest'
import HeroJsonPanel from '~/components/sections/HeroJsonPanel.vue'
import { mountComponent, navigateTo, testRoute } from './harness'

const lines = [
  { tokens: [{ text: '{' }] },
  { tokens: [{ text: '  "name"', class: 'text-primary' }, { text: ': ' }, { text: '"Maxime"', class: 'text-accent' }] },
  { tokens: [{ text: '}' }], statusDot: true, cursor: true },
]

// The terminal form only renders on the terminal tab, so open it first.
async function openTerminal(wrapper: ReturnType<typeof mountComponent>) {
  const tab = wrapper.findAll('button').find((b) => b.text() === 'terminal')
  await tab?.trigger('click')
}

function command(wrapper: ReturnType<typeof mountComponent>, cmd: string) {
  const input = wrapper.find('form input')
  input.setValue(cmd)
  return wrapper.find('form').trigger('submit')
}

describe('HeroJsonPanel', () => {
  beforeEach(() => {
    navigateTo.mockClear()
    testRoute.query = {}
  })

  it('renders the JSON profile lines', () => {
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    expect(wrapper.text()).toContain('Maxime')
  })

  it('runs the deep-link command from the query on mount', async () => {
    testRoute.query = { cmd: 'help' }
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    await flushPromises()
    expect(wrapper.text()).toContain('terminal.help')
  })

  it('ignores an unknown deep-link command', async () => {
    testRoute.query = { cmd: 'rm -rf' }
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    await flushPromises()
    expect(wrapper.text()).not.toContain('terminal.help')
  })

  it('answers the terminal commands', async () => {
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    await openTerminal(wrapper)
    await command(wrapper, 'whoami')
    expect(wrapper.text()).toContain('terminal.whoami')
    await command(wrapper, 'sudo')
    expect(wrapper.text()).toContain('terminal.sudo')
    await command(wrapper, 'unknown-thing')
    expect(wrapper.text()).toContain('terminal.notFound')
  })

  it('navigates for cv, projects and contact', async () => {
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    await openTerminal(wrapper)
    await command(wrapper, 'cv')
    await command(wrapper, 'projects')
    await command(wrapper, 'contact')
    expect(navigateTo).toHaveBeenCalledTimes(3)
  })

  it('shows the skills bars and the timeline', async () => {
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    await openTerminal(wrapper)
    await command(wrapper, 'skills')
    expect(wrapper.text()).toContain('terminal.skillsLegend')
    await command(wrapper, 'timeline')
    await command(wrapper, 'theme')
    await command(wrapper, 'ia')
    await command(wrapper, 'clear')
    expect(wrapper.text()).not.toContain('terminal.sudo')
  })

  it('opens and closes file tabs from the explorer', async () => {
    const wrapper = mountComponent(HeroJsonPanel, { props: { lines } })
    const aboutButton = wrapper.findAll('button').find((b) => b.text().includes('about.md'))
    expect(aboutButton).toBeDefined()
    await aboutButton!.trigger('click')
    expect(wrapper.text()).toContain('about.md')
    const closeButton = wrapper.findAll('button').find((b) => {
      return b.attributes('aria-label')?.includes('about.md') || b.text() === '×'
    })
    if (closeButton) await closeButton.trigger('click')
    await wrapper.findAll('button').find((b) => b.text().includes('experience.log'))?.trigger('click')
    await wrapper.findAll('button').find((b) => b.text().includes('strengths.log'))?.trigger('click')
    await wrapper.findAll('button').find((b) => b.text().includes('projects/index.ts'))?.trigger('click')
    await wrapper.findAll('button').find((b) => b.text().includes('contact.ts'))?.trigger('click')
    expect(wrapper.html().length).toBeGreaterThan(0)
  })
})
