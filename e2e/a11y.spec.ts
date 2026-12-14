import { expect, test, type Page } from '@playwright/test'
import axe from 'axe-core'

// Static pages only: project and article pages depend on Supabase content.
const PAGES = [
  '/fr', '/fr/cv', '/fr/projets', '/fr/blog', '/fr/mentions-legales', '/fr/accessibilite', '/fr/nouveautes',
  '/en', '/en/cv', '/en/projects', '/en/blog', '/en/legal-notice', '/en/accessibility', '/en/changelog',
  '/fr/page-inexistante',
]
const THEMES = ['day', 'night'] as const
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

// Reduced motion keeps the marquees and typewriters still, so the contrast result is stable.
test.use({ reducedMotion: 'reduce' })

async function axeViolations(page: Page) {
  await page.addScriptTag({ content: axe.source })
  return page.evaluate(async (tags) => {
    const w = window as unknown as { axe: typeof axe }
    const result = await w.axe.run(document, { runOnly: { type: 'tag', values: tags } })
    return result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.map((n) => n.target.join(' ')).slice(0, 5),
    }))
  }, TAGS)
}

test.describe('axe-core WCAG 2.2 AA', () => {
  for (const theme of THEMES) {
    for (const path of PAGES) {
      test(`${path} has no violation (${theme} theme)`, async ({ page }) => {
        await page.addInitScript((t) => localStorage.setItem('mj_theme', t), theme)
        await page.goto(path)
        // The theme is applied after hydration and colours then transition: wait for both,
        // or axe samples mid-transition colours.
        await page.waitForFunction((t) => document.documentElement.dataset.theme === t, theme)
        await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
        expect(await axeViolations(page)).toEqual([])
      })
    }
  }
})
