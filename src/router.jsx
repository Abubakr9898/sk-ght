import { useEffect, useState } from 'react'

// Small router with normal page links (/brands/gtr/), so Google can read every page on its own.
// BASE is the folder the site is served from: "/" locally, "/sk-ght/" on GitHub Pages (see vite.config.js).
const BASE = import.meta.env.BASE_URL
const browser = typeof window !== 'undefined'
const CHANGE = 'routechange'

let serverPath = '/'
export const setServerPath = (p) => { serverPath = p }

// "/tyres?q=gtr" -> "/sk-ght/tyres/?q=gtr"
export function hrefFor(to) {
  const [path, qs] = to.split('?')
  const clean = path.replace(/^\/+|\/+$/g, '')
  return `${BASE}${clean ? `${clean}/` : ''}${qs ? `?${qs}` : ''}`
}

// Links shared before the change looked like "/#/brands". Send them to the new address.
function adoptOldLink() {
  const { hash } = window.location
  if (hash.startsWith('#/')) window.history.replaceState(null, '', hrefFor(hash.slice(1)))
}
if (browser) adoptOldLink()

function parse() {
  const { pathname, search } = browser ? window.location : { pathname: hrefFor(serverPath), search: '' }
  const path = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname
  return { path: `/${path.replace(/^\/+|\/+$/g, '')}`, query: Object.fromEntries(new URLSearchParams(search)) }
}

export function useRoute() {
  const [route, setRoute] = useState(parse)
  useEffect(() => {
    const onChange = () => {
      adoptOldLink()
      const next = parse()
      setRoute((prev) => {
        // Only jump to top when the page changes, not when filters change.
        if (prev.path !== next.path) window.scrollTo({ top: 0, behavior: 'instant' })
        return next
      })
    }
    const events = ['popstate', 'hashchange', CHANGE]
    events.forEach((e) => window.addEventListener(e, onChange))
    return () => events.forEach((e) => window.removeEventListener(e, onChange))
  }, [])
  return route
}

export function navigate(to, { replace = false } = {}) {
  const url = hrefFor(to)
  if (replace || url === window.location.pathname + window.location.search) window.history.replaceState(null, '', url)
  else window.history.pushState(null, '', url)
  window.dispatchEvent(new Event(CHANGE))
}

export function Link({ to, children, onClick, ...rest }) {
  const click = (e) => {
    onClick?.(e)
    // Let the browser handle "open in new tab" and similar clicks.
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }
  return <a href={hrefFor(to)} onClick={click} {...rest}>{children}</a>
}
