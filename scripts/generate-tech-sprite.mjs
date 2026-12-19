// Writes public/tech-sprite.svg: one <symbol> per icon used by the tech stack section.
// The section references them with <use href="/tech-sprite.svg#id"> instead of inlining
// every SVG body, which removes ~300 DOM nodes from the home page. Run after icons:generate.
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const subset = JSON.parse(readFileSync(resolve(root, 'utils/generated/icon-subset.json'), 'utf8'))
const techstack = readFileSync(resolve(root, 'constants/techstack.ts'), 'utf8')
const section = readFileSync(resolve(root, 'components/sections/TechStackSection.vue'), 'utf8')

// Refs come from the same two sources the section reads: chip icons and category icons.
const refs = new Set([
  ...[...techstack.matchAll(/icon: '([^']+)'/g)].map((m) => m[1]),
  ...[...section.matchAll(/'(lucide:[a-z0-9-]+)'/g)].map((m) => m[1]),
])

const symbols = [...refs].sort((a, b) => (a < b ? -1 : Number(a > b))).map((ref) => {
  const [prefix, name] = ref.split(':')
  const collection = subset[prefix]
  const icon = collection?.icons?.[name]
  if (!icon) throw new Error(`tech-sprite: missing icon ${ref} in icon-subset.json`)
  const width = icon.width ?? collection.width ?? 24
  const height = icon.height ?? collection.height ?? 24
  const left = icon.left ?? 0
  const top = icon.top ?? 0
  return `  <symbol id="${spriteId(ref)}" viewBox="${left} ${top} ${width} ${height}">${icon.body}</symbol>`
})

writeFileSync(
  resolve(root, 'public/tech-sprite.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n`,
)
console.info(`tech-sprite: ${symbols.length} symbols`)

function spriteId(ref) {
  return `tech-${ref.replace(':', '-')}`
}
