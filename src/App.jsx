import { useEffect } from 'react'
import { useRoute, Link } from './router.jsx'
import { Header, Footer, WhatsAppFab } from './components/Layout.jsx'
import { useReveal } from './components/ui.jsx'
import { IMG } from './data/images.js'
import { BRANDS, POSTS, SITE } from './data/site.js'
import Home from './pages/Home.jsx'
import Tyres from './pages/Tyres.jsx'
import Brands, { BrandDetail } from './pages/Brands.jsx'
import Services from './pages/Services.jsx'
import About from './pages/About.jsx'
import Blog, { BlogPost } from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'

function NotFound() {
  return (
    <section className="notfound" style={{ '--photo': `url(${IMG.treadDark})` }}>
      <span className="notfound__code">404</span>
      <h1 className="h1">Flat tyre!</h1>
      <p className="lead">This page has gone off-road. Let's get you back on track.</p>
      <Link to="/" className="btn btn--primary"><span>Back to home</span></Link>
    </section>
  )
}

function resolve({ path, query }) {
  const parts = path.split('/').filter(Boolean)
  switch (parts[0]) {
    case undefined: return { el: <Home />, title: `${SITE.name} | Servis, GTR & Panther Tyres in Gujrat` }
    case 'tyres': return { el: <Tyres query={query} />, title: 'Tyres' }
    case 'brands':
      if (parts[1]) {
        const b = BRANDS.find((x) => x.slug === parts[1])
        return b ? { el: <BrandDetail slug={b.slug} />, title: `${b.name} Tyres` } : { el: <NotFound />, title: 'Not found' }
      }
      return { el: <Brands />, title: 'Brands We Sell' }
    case 'services': return { el: <Services />, title: 'Services' }
    case 'about': return { el: <About />, title: 'About Us' }
    case 'blog':
      if (parts[1]) {
        const p = POSTS.find((x) => x.slug === parts[1])
        return p ? { el: <BlogPost slug={p.slug} />, title: p.title } : { el: <NotFound />, title: 'Not found' }
      }
      return { el: <Blog />, title: 'Blog' }
    case 'contact': return { el: <Contact />, title: 'Contact' }
    default: return { el: <NotFound />, title: 'Not found' }
  }
}

export default function App() {
  const route = useRoute()
  const { el, title } = resolve(route)
  const key = route.path + JSON.stringify(route.query)

  useEffect(() => {
    document.title = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`
  }, [title])

  useReveal(key)

  return (
    <>
      <Header path={route.path} />
      <main key={route.path} className="page">{el}</main>
      <Footer />
      <WhatsAppFab />
    </>
  )
}
