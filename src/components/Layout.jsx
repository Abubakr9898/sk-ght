import { useEffect, useState } from 'react'
import { Link } from '../router.jsx'
import { NAV, SITE, BRANDS, waLink } from '../data/site.js'
import Logo from './Logo.jsx'
import Icon, { WhatsAppIcon } from './Icon.jsx'

const YEAR = new Date().getFullYear()

export function Header({ path }) {
  const [scrolled, setScrolled] = useState(false)
  // Menu stays open only on the page it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState(null)
  const open = openAt === path
  const setOpen = (fn) => setOpenAt(fn(open) ? path : null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  const isActive = (to) => (to === '/' ? path === '/' : path.startsWith(to))

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span><Icon name="pin" size={15} /> {SITE.city}, Pakistan</span>
          <span className="topbar__mid"><Icon name="shield" size={15} /> Authorised dealer — Servis · GTR · Panther</span>
          <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}><Icon name="phone" size={15} /> {SITE.phone}</a>
        </div>
      </div>
      <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
        <div className="container header__inner">
          <Link to="/" className="header__logo" aria-label={`${SITE.name} home`}>
            <Logo />
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`nav__link ${isActive(n.to) ? 'is-active' : ''}`}>
                {n.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn--primary btn--sm header__cta" href={waLink('Hi SK Ellahi, I need a tyre quote.')} target="_blank" rel="noreferrer">
            <span>Get a quote</span>
          </a>
          <button className="burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </header>
      <div className={`drawer ${open ? 'is-open' : ''}`}>
        <nav>
          {NAV.map((n, i) => (
            <Link key={n.to} to={n.to} style={{ '--i': i }} className={isActive(n.to) ? 'is-active' : ''}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a className="btn btn--primary" href={waLink('Hi SK Ellahi, I need a tyre quote.')} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={18} /> <span>WhatsApp quote</span>
        </a>
      </div>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>
            {SITE.name} is an authorised dealer of Servis, GTR and Panther tyres in {SITE.city}. Genuine stock, honest advice and fair
            prices on tractor, car, motorcycle, rickshaw and light-truck tyres.
          </p>
          <div className="socials">
            <a href={SITE.social.facebook} aria-label="Facebook"><Icon name="facebook" size={18} /></a>
            <a href={SITE.social.instagram} aria-label="Instagram"><Icon name="instagram" size={18} /></a>
            <a href={SITE.social.tiktok} aria-label="TikTok"><Icon name="tiktok" size={18} /></a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {NAV.slice(1).map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Brands we sell</h4>
          <ul>
            {BRANDS.map((b) => (
              <li key={b.slug}><Link to={`/brands/${b.slug}`}>{b.name} Tyres</Link></li>
            ))}
            <li><Link to="/services">Wholesale supply</Link></li>
          </ul>
        </div>
        <div>
          <h4>Visit us</h4>
          <ul className="footer__contact">
            <li><Icon name="pin" size={17} /> {SITE.address}</li>
            <li><Icon name="phone" size={17} /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></li>
            <li><Icon name="mail" size={17} /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            {SITE.hours.map((h) => (
              <li key={h.day}><Icon name="clock" size={17} /> {h.day}: {h.time}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {YEAR} {SITE.name}. All rights reserved.</span>
        <span className="footer__domain">{SITE.domain}</span>
      </div>
      <div className="footer__word" aria-hidden="true">SK-GTH</div>
    </footer>
  )
}

export function WhatsAppFab() {
  return (
    <a className="wa-fab" href={waLink('Hi SK Ellahi, I need a tyre quote.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={28} />
      <span className="wa-fab__label">Chat with us</span>
    </a>
  )
}
