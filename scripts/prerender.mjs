import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = new URL('../dist/', import.meta.url)
const ssrDir = new URL('../dist-ssr/', import.meta.url)

const { VITE_SITE_URL } = loadEnv('production', root, 'VITE_')
if (!VITE_SITE_URL) throw new Error('Defina VITE_SITE_URL no arquivo .env')
const site = VITE_SITE_URL.replace(/\/+$/, '')

const { render } = await import(pathToFileURL(fileURLToPath(new URL('entry-server.js', ssrDir))).href)
const indexPath = new URL('index.html', dist)
const html = await readFile(indexPath, 'utf8')
if (!html.includes('<!--app-->')) throw new Error('Marcador <!--app--> não encontrado em dist/index.html')
await writeFile(indexPath, html.replace('<!--app-->', render()))

await writeFile(
  new URL('robots.txt', dist),
  `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`,
)

const today = new Date().toISOString().slice(0, 10)
await writeFile(
  new URL('sitemap.xml', dist),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
)

await rm(ssrDir, { recursive: true, force: true })
console.log(`Pré-renderização ok · robots.txt e sitemap.xml gerados para ${site}`)
