// These logos ship with no brand color baked in (they rely on currentColor),
// which renders them plain white/ink instead of a distinct color like their neighbors.
const ICON_COLOR_OVERRIDES: Record<string, string> = {
  'github-copilot': '#8957e5',
  'openai-codex': '#10a37f',
  'chatgpt': '#ef767a',
  'vercel': '#e759b6',
}

// Icons are referenced from public/tech-sprite.svg (scripts/generate-tech-sprite.mjs) instead of
// inlined, so the DOM keeps one <svg> per icon and no path data. Keep the id format in sync.
export function spriteHref(ref: string) {
  return `/tech-sprite.svg#tech-${ref.replace(':', '-')}`
}

// Brand colours only tint the icon (decorative), never the text.
export function iconStyle(itemId: string) {
  const color = ICON_COLOR_OVERRIDES[itemId]
  return color ? { color } : undefined
}
