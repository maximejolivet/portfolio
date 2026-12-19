import { TECH_CATEGORIES } from '../constants/techstack'

// A few tech ids don't read as a substring of how they're actually
// written in a project's free-text tags (the projects table) - override
// those here instead of trying to derive a keyword purely from the id.
const KEYWORD_OVERRIDES: Record<string, string> = {
  'modern-css': 'css',
  'cicd': 'ci/cd',
  'vscode': 'visual studio code',
  'autoformation': 'self learning',
  'genai': 'generative ai',
  'poo': 'oop',
}

export function techKeyword(techId: string): string {
  return (KEYWORD_OVERRIDES[techId] ?? techId).replace(/-/g, ' ')
}

// Whole-word match: "vue" must not hit "Revue de code", nor "php" hit "phpstan".
function containsWord(tag: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'iu').test(tag)
}

export function projectsForTech<T extends { tags: string[] }>(techId: string, projects: T[]): T[] {
  const keyword = techKeyword(techId)
  return projects.filter((project) => project.tags.some((tag) => containsWord(tag, keyword)))
}

// The home-page chip a project tag stands for, in home-page order (the first match wins),
// with the id of the category it sits in.
export function techForTag(tag: string) {
  for (const category of TECH_CATEGORIES) {
    const item = category.items.find((chip) => containsWord(tag, techKeyword(chip.id)))
    if (item) return { ...item, categoryId: category.id }
  }
  return undefined
}
