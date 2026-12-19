// The viewer's PDF.js worker is copied to public/ so pages/cv.vue can point worker-src at an
// absolute same-origin URL: the Safari workaround described there.
import { copyFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const src = path.join(rootDir, 'node_modules', '@missing-elements', 'pdfjs-viewer', 'dist', 'pdf.worker.min.mjs')
const outDir = path.join(rootDir, 'public', 'generated')
const dest = path.join(outDir, 'pdf.worker.min.mjs')

mkdirSync(outDir, { recursive: true })
copyFileSync(src, dest)

console.info('[copy-pdf-worker] copied pdf.worker.min.mjs to public/generated')
