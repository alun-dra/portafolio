// Genera el HTML completo de cada página en tiempo de build para que Google y
// los crawlers de IA (que no ejecutan JavaScript) lean todo el contenido.
// También genera el sitemap.xml a partir de las rutas.
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render, paths, CONTENT_UPDATED, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
)

const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8')
const rootMarkup = '<div id="root"></div>'
const headMarker = '<!--app-head-->'

for (const marker of [rootMarkup, headMarker]) {
  if (!template.includes(marker)) {
    throw new Error(`No se encontró ${marker} en dist/index.html`)
  }
}

for (const routePath of paths) {
  const { html, head } = render(routePath)

  const page = template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(headMarker, head)
    .replace(rootMarkup, `<div id="root">${html}</div>`)

  const outDir = path.join(distDir, routePath)
  await fs.mkdir(outDir, { recursive: true })
  await fs.writeFile(path.join(outDir, 'index.html'), page)
  console.log(`✓ ${routePath}`)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths
  .map(
    (routePath) =>
      `  <url>\n    <loc>${SITE_URL}${routePath}</loc>\n    <lastmod>${CONTENT_UPDATED}</lastmod>\n  </url>`,
  )
  .join('\n')}
</urlset>
`
await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemap)
await fs.rm(ssrDir, { recursive: true, force: true })

console.log(`✓ Prerender completado: ${paths.length} páginas + sitemap.xml`)
