import type { LocalizedProject } from '~/shared/utils/projects'

// One localized case-study project, as the card components receive it.
export const sampleProject: LocalizedProject = {
  id: 'p-1',
  slug: 'demo-project',
  year: '2025',
  dot: 'mint',
  live: true,
  category: 'personal',
  company: null,
  employer: null,
  websiteUrl: 'https://example.com',
  image: null,
  logo: null,
  logoColor: null,
  tags: ['Nuxt', 'Vue'],
  type: 'Web',
  title: 'Demo project',
  tagline: 'A sample case study',
  impact: null,
  contexte: null,
  solution: null,
  points: [],
  resultat: null,
  role: null,
  duree: null,
  equipe: null,
}
