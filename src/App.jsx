import { useEffect } from 'react'
import { useRoute, Link } from './router.jsx'
import { Header, Footer, WhatsAppFab } from './components/Layout.jsx'
import { BRANDS, POSTS, RANGE, SITE, brandBySlug } from './data/site.js'
import { fullName, makeBySlug, makeTitle, modelTitle } from './data/vehicles.js'
import Home from './pages/Home.jsx'
import Tyres from './pages/Tyres.jsx'
import Tyre from './pages/Tyre.jsx'
import Vehicles, { MakePage, ModelPage } from './pages/Vehicles.jsx'
import List from './pages/List.jsx'
import Brands, { BrandDetail } from './pages/Brands.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Blog, { BlogPost } from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import Credits from './pages/Credits.jsx'

function NotFound() {
  return (
    <section className="container empty">
      <h1>Page not found</h1>
      <p>We could not find this page. Go back to the home page to find your tyre.</p>
      <Link to="/" className="btn btn--primary">Back to home</Link>
    </section>
  )
}

// First few items of a list, for page descriptions.
const some = (list) => list.slice(0, 5).join(', ') + (list.length > 5 ? ' and more' : '')

function resolve({ path, query }) {
  const parts = path.split('/').filter(Boolean)
  switch (parts[0]) {
    case undefined: return { el: <Home />, title: `${SITE.name} | Car, Bike & Tractor Tyres in Pakistan`, desc: 'Tyres for cars, SUVs, bikes, rickshaws, pickups, trucks and tractors. Servis, GTR, Panther, Yokohama, Michelin and more. Call for today\'s price.' }
    case 'tyres': return { el: <Tyres query={query} />, title: 'All tyres', desc: 'See all our tyres for cars, SUVs, bikes, rickshaws, pickups, trucks and tractors. Filter by vehicle, brand or rim size and call for today\'s price.' }
    case 'tyre': {
      const t = RANGE.find((x) => x.id === parts[1])
      return t ? { el: <Tyre key={path + query.size} id={t.id} query={query} />, title: `${brandBySlug(t.brand).name} ${t.title}`, desc: `${brandBySlug(t.brand).name} ${t.title}: ${t.use}. ${t.sizes.length > 1 ? 'Sizes' : 'Size'} ${some(t.sizes)}. Call or WhatsApp for today's price.` } : { el: <NotFound />, title: 'Page not found', desc: 'This page does not exist.', hidden: true }
    }
    case 'vehicles': {
      if (!parts[1]) return { el: <Vehicles query={query} />, title: 'Shop by vehicle', desc: 'Choose your car, bike or tractor to see its tyre size and the tyres that fit. Suzuki, Toyota, Honda, Kia, Hyundai, Massey and more.' }
      const make = makeBySlug(parts[1])
      if (make && !parts[2]) return { el: <MakePage slug={make.slug} />, title: makeTitle(make), desc: `${makeTitle(make)} with the right size for each model: ${some(make.models.map((m) => m.name))}. Call or WhatsApp for today's price.` }
      const model = make?.models.find((m) => m.slug === parts[2])
      return model ? { el: <ModelPage slug={make.slug} modelSlug={model.slug} />, title: `${modelTitle(make, model)}: size ${model.sizes.map((s) => s.size).join(' and ')}`, desc: `${fullName(make, model)} tyre size: ${model.sizes.map((s) => (s.pos ? `${s.pos.toLowerCase()} ${s.size}` : s.size)).join(', ')}. See tyres that fit and call or WhatsApp for today's price.` } : { el: <NotFound />, title: 'Page not found', desc: 'This page does not exist.', hidden: true }
    }
    case 'list': return { el: <List />, title: 'My list', desc: 'Your list of tyres. Send it to us on WhatsApp to get the price.', hidden: true }
    case 'brands':
      if (parts[1]) {
        const b = BRANDS.find((x) => x.slug === parts[1])
        return b ? { el: <BrandDetail slug={b.slug} />, title: `${b.name} tyres`, desc: `${b.name} tyres at SK Ellahi: ${b.highlights.slice(0, 2).join('. ')}. Call for today's price.` } : { el: <NotFound />, title: 'Page not found', desc: 'This page does not exist.', hidden: true }
      }
      return { el: <Brands />, title: 'Tyre brands', desc: `${BRANDS.map((x) => x.name).join(', ')} tyres. Choose a brand to see its tyres and sizes.` }
    case 'services': return { el: <Services />, title: 'Services', desc: 'Retail and wholesale tyres for cars, bikes, tractors and trucks. Get help with your tyre size and ask for the price on WhatsApp.' }
    case 'about': return { el: <About />, title: 'About us', desc: `${SITE.name} is run by two brothers, ${SITE.owners.join(' and ')}. Authorised dealer of Servis, GTR and Panther tyres.` }
    case 'blog':
      if (parts[1]) {
        const p = POSTS.find((x) => x.slug === parts[1])
        return p ? { el: <BlogPost slug={p.slug} />, title: p.title, desc: p.excerpt } : { el: <NotFound />, title: 'Page not found', desc: 'This page does not exist.', hidden: true }
      }
      return { el: <Blog />, title: 'Tyre tips', desc: 'Easy tips on tyre sizes, air pressure, tyre care and safety for cars, bikes and tractors.' }
    case 'contact': return { el: <Contact />, title: 'Contact', desc: `Call or WhatsApp ${SITE.name} on ${SITE.phone} for tyre prices, sizes and stock.` }
    case 'credits': return { el: <Credits />, title: 'Photo credits', desc: 'Credits and licences for the vehicle photos on this site.' }
    default: return { el: <NotFound />, title: 'Page not found', desc: 'This page does not exist.', hidden: true }
  }
}

// Title and description for Google and shared links. hidden = keep out of Google.
export function pageInfo(route) {
  const { title, desc, hidden } = resolve(route)
  return { title: title.includes(SITE.name) ? title : `${title} | ${SITE.name}`, description: desc, hidden }
}

export default function App() {
  const route = useRoute()
  const { el } = resolve(route)
  const { title, description } = pageInfo(route)

  useEffect(() => {
    document.title = title
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])

  return (
    <>
      <Header path={route.path} />
      <main key={route.path} className="page">{el}</main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
