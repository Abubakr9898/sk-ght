// Saves every page as its own HTML file in dist/, with its own title and description.
// Runs as the last step of "npm run build".
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { hrefFor, PATHS, render } from '../dist-ssr/entry-server.js'

// Full site address. Change it with SITE_ORIGIN when the shop gets its own domain.
const ORIGIN = process.env.SITE_ORIGIN || 'https://abubakr9898.github.io'
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`)
  return html.replace(pattern, () => value)
}

function page(path) {
  const { html, title, description, hidden } = render(path)
  let out = swap(template, /<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
  out = swap(out, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />${hidden ? '\n    <meta name="robots" content="noindex" />' : ''}`)
  out = swap(out, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`)
  out = swap(out, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`)
  out = swap(out, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${ORIGIN}${hrefFor('/')}og.jpg" />`)
  return swap(out, /<div id="root"><\/div>/, `<div id="root">${html}</div>`)
}

for (const path of PATHS) {
  const dir = `dist${path === '/' ? '' : path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, page(path))
}
writeFileSync('dist/404.html', page('/404'))
console.log(`Saved ${PATHS.length} pages`)
