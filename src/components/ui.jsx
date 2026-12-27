import { Link } from '../router.jsx'
import { SITE, waLink } from '../data/site.js'
import { LOGO } from '../data/images.js'
import Icon, { WhatsAppIcon } from './Icon.jsx'

export const TEL = `tel:${SITE.phone.replace(/\s/g, '')}`

export function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {items.map((c) => <span key={c.label}><i>/</i>{c.to ? <Link to={c.to}>{c.label}</Link> : <b>{c.label}</b>}</span>)}
    </nav>
  )
}

// Plain page title: no background photo, so it can never show the wrong vehicle.
export function PageHead({ title, text, crumbs, children }) {
  return (
    <header className="page-head">
      <div className="container">
        <Crumbs items={crumbs} />
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </header>
  )
}

export function SectionHead({ title, text, to, more = 'See all' }) {
  return (
    <div className="section-head">
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {to && <Link to={to} className="more">{more} <Icon name="arrow" size={16} /></Link>}
    </div>
  )
}

export function BrandMark({ brand }) {
  const src = LOGO[brand.slug]
  return src
    ? <img className="brand-mark" data-brand={brand.slug} src={src} alt={brand.name} />
    : <span className="brand-mark brand-mark--text">{brand.name}</span>
}

export function CtaBand() {
  return (
    <section className="container">
      <div className="cta">
        <div>
          <h2>Get today's tyre price</h2>
          <p>Send your tyre size or car name on WhatsApp, or call us. We will tell you the price and what is in stock.</p>
        </div>
        <div className="cta__actions">
          <a className="btn btn--dark" href={TEL}><Icon name="phone" size={18} /> Call for price</a>
          <a className="btn btn--wa" href={waLink('Assalam o Alaikum SK Ellahi, I need a tyre price.')} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
