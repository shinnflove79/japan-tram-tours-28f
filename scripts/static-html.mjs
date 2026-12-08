import { mkdirSync, mkdtempSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

export async function loadStaticRenderer() {
  const { output } = await build({
    build: {
      ssr: 'src/static-page.ts',
      write: false,
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
  })
  const entry = output.find((file) => file.type === 'chunk' && file.isEntry)
  if (!entry) throw new Error('Missing static renderer entry')

  const cacheDir = resolve('node_modules/.tmp')
  mkdirSync(cacheDir, { recursive: true })
  const scratch = mkdtempSync(join(cacheDir, 'static-html-'))
  const file = join(scratch, 'render.mjs')
  writeFileSync(file, entry.code, 'utf8')
  try {
    const { renderStaticPage } = await import(pathToFileURL(file).href)
    return renderStaticPage
  } finally {
    unlinkSync(file)
    rmdirSync(scratch)
  }
}
