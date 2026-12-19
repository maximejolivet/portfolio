import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import { loadOutlineFont, measureText, outlineDefs, outlineUses } from '~/server/utils/outline'

// Nitro storage serves the bundled font files; read them from disk instead.
beforeAll(() => {
  vi.stubGlobal('useStorage', () => ({
    getItemRaw: async (path: string) => new Uint8Array(readFileSync(join(process.cwd(), 'server/assets', path))),
  }))
})

describe('outline', () => {
  it('loads the semibold and medium fonts from the bundled assets', async () => {
    const semibold = await loadOutlineFont('semibold')
    const medium = await loadOutlineFont('medium')
    expect(semibold.unitsPerEm).toBeGreaterThan(0)
    expect(medium.unitsPerEm).toBeGreaterThan(0)
    // The second call reuses the cached promise.
    expect(await loadOutlineFont('semibold')).toBe(semibold)
  })

  it('measures wider text as wider', async () => {
    const font = await loadOutlineFont('medium')
    expect(measureText(font, 'Maxime', 20)).toBeGreaterThan(measureText(font, 'Max', 20))
    expect(measureText(font, '', 20)).toBe(0)
  })

  it('outlines each distinct character once and places uses at their offsets', async () => {
    const font = await loadOutlineFont('semibold')
    const { defs, ids } = outlineDefs(font, ['aa b', 'ab'], 20)
    // Space is skipped, so a, b are the only outlines.
    expect(ids.size).toBe(2)
    expect(defs.match(/<path /g)).toHaveLength(2)
    expect(defs).not.toContain('NaN')

    const uses = outlineUses(font, ids, 'a b', 2, 24, 20)
    expect(uses.match(/<use /g)).toHaveLength(2)
    expect(uses).toContain('href="#g0"')
    expect(uses).not.toContain('NaN')
  })
})
