// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import { ref } from 'vue'
import ProjectsPage from '~/pages/projects/index.vue'
import { globalOverrides, mountSuspended, testRoute } from '../components/harness'

// Fourteen personal and pro projects across two years: enough for pagination and the filters.
// Rows use the raw database shape, which the page localizes itself.
const projects = Array.from({ length: 14 }, (_, i) => ({
  id: `p-${i}`,
  slug: `project-${i}`,
  year: i % 2 ? '2025' : '2024',
  dot: i % 2 ? 'mint' : 'gold',
  live: true,
  category: i % 3 ? 'personal' : 'pro',
  company: null,
  employer: i % 4 === 0 ? 'Acme' : null,
  website_url: null,
  image: null,
  logo: null,
  logo_color: null,
  tags: i % 2 ? ['Nuxt'] : ['Vue', 'Drupal'],
  type_fr: 'Web',
  type_en: 'Web',
  title_fr: `Projet ${i}`,
  title_en: `Project ${i}`,
  tagline_fr: 'Démo',
  tagline_en: 'Demo',
  published_at: '2024-01-01',
}))

// Titles rendered on the page, in order: one card per project.
const titles = (wrapper: { text: () => string }) => wrapper.text().match(/Projet \d+/g) ?? []

describe('projects page', () => {
  beforeEach(() => {
    globalOverrides.useProjects = () => ({ data: ref(projects) })
    testRoute.query = {}
  })

  it('shows one page of nine projects', async () => {
    const wrapper = await mountSuspended(ProjectsPage)
    expect(titles(wrapper)).toHaveLength(9)
  })

  it('shows the rest of the projects on the second page', async () => {
    testRoute.query = { page: '2', view: 'grid' }
    const wrapper = await mountSuspended(ProjectsPage)
    expect(titles(wrapper)).toHaveLength(5)
  })

  it('filters by category and year from the URL', async () => {
    // Pro projects are the indexes divisible by 3; 2024 ones are the even indexes.
    testRoute.query = { category: 'pro', year: '2024' }
    const wrapper = await mountSuspended(ProjectsPage)
    expect(titles(wrapper).sort()).toEqual(['Projet 0', 'Projet 12', 'Projet 6'])
  })

  it('filters by technology from the URL', async () => {
    // Drupal is on the even indexes only.
    testRoute.query = { tech: 'drupal' }
    const wrapper = await mountSuspended(ProjectsPage)
    expect(titles(wrapper)).toHaveLength(7)
  })
})
