import fr from '../../i18n/locales/fr.json'
import en from '../../i18n/locales/en.json'
import { loadOutlineFont, outlineDefs, outlineUses } from '../utils/outline'

// Renders a recommender's name as vector outlines instead of DOM text (same approach as the quotes
// and project titles). The id is opaque, so the name never appears in the URL. The image is a
// fixed-size box used as a CSS mask, so the name takes the current text colour in both themes.
const SOURCES: Record<string, 'thibaut' | 'lucie'> = { p7d1: 'thibaut', r4w8: 'lucie' }

// size -> [viewBox width, viewBox height] in px; the component uses the same ratio in em.
const BOXES: Record<number, [number, number]> = { 16: [160, 24], 20: [200, 30] }

function validId(value: unknown): string {
  return typeof value === 'string' && value in SOURCES ? value : ''
}

function shortName(full: string) {
  const parts = full.trim().split(/\s+/)
  if (parts.length < 2) return full
  return `${parts[0]} ${parts[parts.length - 1]?.charAt(0)}.`
}

function nameFor(key: 'thibaut' | 'lucie', lang: 'fr' | 'en') {
  const dict = lang === 'en' ? en : fr
  return shortName(dict.recommendationsSection.items[key].name)
}

export default defineCachedEventHandler(
  async (event) => {
    const query = getQuery(event)
    const id = validId(query.id)
    const lang = query.lang === 'en' ? 'en' : 'fr'
    const size = Number(query.size) in BOXES ? Number(query.size) : 16

    setHeader(event, 'Content-Type', 'image/svg+xml')
    setHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')
    setHeader(event, 'X-Robots-Tag', 'noindex, nofollow, noimageindex')

    if (!id) return emptySvg()

    const text = nameFor(SOURCES[id]!, lang)
    const font = await loadOutlineFont('semibold')
    const [width, height] = BOXES[size]!
    const x = 0
    const y = height / 2 + size * 0.35
    const { defs, ids } = outlineDefs(font, [text], size)
    const uses = outlineUses(font, ids, text, x, y, size)
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-hidden="true"><defs>${defs}</defs><g fill="#000">${uses}</g></svg>`
  },
  { maxAge: 60 * 60 * 24 * 30, swr: true, getKey: (event) => {
    const query = getQuery(event)
    return `person-name-${validId(query.id) || 'invalid'}-${query.lang === 'en' ? 'en' : 'fr'}-${Number(query.size) in BOXES ? query.size : 16}`
  } },
)

function emptySvg(): string {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1" viewBox="0 0 1 1" aria-hidden="true" />'
}
