import { describe, expect, it } from 'vitest'
import { projectsForTech, techForTag, techKeyword } from '../utils/techProjectMatch'

function project(tags: string[]): { tags: string[] } {
  return { tags }
}

describe('techKeyword', () => {
  it('lowercases and dash-splits the tech id by default', () => {
    expect(techKeyword('google-analytics')).toBe('google analytics')
  })

  it('uses the override keyword when one exists', () => {
    expect(techKeyword('modern-css')).toBe('css')
  })
})

describe('projectsForTech', () => {
  it('matches a tag that contains the keyword, case-insensitively', () => {
    const projects = [project(['Drupal 10']), project(['WordPress'])]

    expect(projectsForTech('drupal', projects)).toEqual([projects[0]])
  })

  it('matches multi-word tags via a substring like "Typo3 - Drupal 8 9 10"', () => {
    const projects = [project(['Typo3 - Drupal 8 9 10'])]

    expect(projectsForTech('drupal', projects)).toEqual(projects)
  })

  it('returns an empty array when no project tag matches', () => {
    const projects = [project(['WordPress']), project(['Laravel', 'Vue'])]

    expect(projectsForTech('drupal', projects)).toEqual([])
  })

  it('matches whole words only, so "vue" does not hit "Revue de code"', () => {
    const projects = [project(['Revue de code']), project(['Vue'])]

    expect(projectsForTech('vue', projects)).toEqual([projects[1]])
  })
})

describe('techForTag', () => {
  it('returns the home-page chip a tag stands for', () => {
    expect(techForTag('Drupal 10')?.id).toBe('drupal')
    expect(techForTag('Modern CSS')?.id).toBe('modern-css')
  })

  it('prefers the earlier home-page category when a tag matches several chips', () => {
    expect(techForTag('GitHub Copilot')?.id).toBe('github-copilot')
    expect(techForTag('SEO technique')?.id).toBe('seo-technique')
  })

  it('returns undefined for a tag with no chip', () => {
    expect(techForTag('Lando')).toBeUndefined()
  })
})
