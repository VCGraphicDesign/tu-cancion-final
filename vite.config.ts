import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const PUBLIC_CANONICAL_PAGES = [
  { file: 'examples.html', url: 'https://tucancion.app/examples' },
  { file: 'precios.html', url: 'https://tucancion.app/precios' },
  { file: 'legal.html', url: 'https://tucancion.app/legal' },
] as const

const CANONICAL_TAG_REGEX = /<link\s+rel=["']canonical["'][^>]*>/i

const generatePublicCanonicalHtml = (): Plugin => ({
  name: 'generate-public-canonical-html',
  apply: 'build',
  closeBundle() {
    const projectRoot = path.dirname(fileURLToPath(import.meta.url))
    const distDir = path.resolve(projectRoot, 'dist')
    const indexPath = path.join(distDir, 'index.html')

    if (!fs.existsSync(indexPath)) {
      throw new Error(`No se encontró la plantilla compilada en ${indexPath}.`)
    }

    const indexHtml = fs.readFileSync(indexPath, 'utf-8')
    const matches = indexHtml.match(new RegExp(CANONICAL_TAG_REGEX.source, 'gi'))
    if (!matches || matches.length !== 1) {
      throw new Error(
        `No se encontró una única etiqueta <link rel="canonical"> en ${indexPath} (encontradas: ${matches ? matches.length : 0}).`
      )
    }

    for (const page of PUBLIC_CANONICAL_PAGES) {
      const targetTag = `<link rel="canonical" href="${page.url}" />`
      const updatedHtml = indexHtml.replace(CANONICAL_TAG_REGEX, targetTag)

      if (updatedHtml === indexHtml || !updatedHtml.includes(targetTag)) {
        throw new Error(
          `Falló el reemplazo de la etiqueta canonical para ${page.file} (${page.url}).`
        )
      }

      const outputPath = path.join(distDir, page.file)
      try {
        fs.writeFileSync(outputPath, updatedHtml, 'utf-8')
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err)
        throw new Error(`No se pudo generar ${outputPath}: ${message}`)
      }
    }
  },
})

export default defineConfig({
  plugins: [react(), generatePublicCanonicalHtml()],
  server: {
    host: '0.0.0.0',
    port: 3000,
  },
  build: {
    outDir: 'dist',
  }
})
