// Used only by the build (scripts/prerender.mjs) to save every page as ready-made HTML.
import { renderToString } from 'react-dom/server'
import App, { pageInfo } from './App.jsx'
import { setServerPath, hrefFor } from './router.jsx'
import { BRANDS, POSTS, RANGE } from './data/site.js'
import { MAKES } from './data/vehicles.js'

export { hrefFor }

export const PATHS = [
  '/', '/tyres', '/vehicles', '/brands', '/services', '/about', '/blog', '/contact', '/credits', '/list',
  ...BRANDS.map((b) => `/brands/${b.slug}`),
  ...RANGE.map((r) => `/tyre/${r.id}`),
  ...POSTS.map((p) => `/blog/${p.slug}`),
  ...MAKES.flatMap((m) => [`/vehicles/${m.slug}`, ...m.models.map((x) => `/vehicles/${m.slug}/${x.slug}`)]),
]

export function render(path) {
  setServerPath(path)
  return { html: renderToString(<App />), ...pageInfo({ path, query: {} }) }
}
