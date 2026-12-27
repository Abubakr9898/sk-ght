import { useEffect, useState } from 'react'
import { Link } from '../router.jsx'
import { SITE, BRANDS, VEHICLES, waLink } from '../data/site.js'
import { LOGO } from '../data/images.js'
import { KINDS, makeTitle, makesOf, shortName } from '../data/vehicles.js'
import { useList } from '../data/list.js'
import { CallButton, MakeMark, SearchBox } from './shop.jsx'
import { TEL } from './ui.jsx'
import Logo from './Logo.jsx'
import Icon, { WhatsAppIcon } from './Icon.jsx'

const YEAR = new Date().getFullYear()
const PAGES = [
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About us' },
  { to: '/blog', label: 'Tyre tips' },
  { to: '/contact', label: 'Contact' },
]

// Desktop dropdown: opens on hover or keyboard focus (CSS), closes after a click.
function Drop({ label, to, active, children, className = '' }) {
  const close = (e) => { if (e.target.closest('a')) document.activeElement?.blur() }
  return (
    <div className="drop" onClick={close}>
      <Link to={to} className={active ? 'is-active' : ''}>{label} <Icon name="down" size={14} strokeWidth={2.4} /></Link>
      <div className={`drop__panel ${className}`}>{children}</div>
    </div>
  )
}

function ListLink() {
  const n = useList().length
  return (
    <Link to="/list" className="icon-btn list-link" aria-label={`My list, ${n} ${n === 1 ? 'tyre' : 'tyres'}`}>
      <Icon name="list" size={22} />{n > 0 && <b>{n}</b>}
    </Link>
  )
}

function Group({ label, children }) {
  return <details><summary>{label} <Icon name="down" size={20} /></summary>{children}</details>
}

export function Header({ path }) {
  // Menu stays open only on the page it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState(null)
  const open = openAt === path
  const close = () => setOpenAt(null)
  const [, sec, make] = path.split('/')
  const kindOf = (k) => sec === 'vehicles' && makesOf(k).some((m) => m.slug === make)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>Tyres for cars, bikes, trucks and tractors</span>
          <a href={TEL}><Icon name="phone" size={14} /> {SITE.phone}</a>
        </div>
      </div>
      <header className="header">
        <div className="container header__row">
          <Link to="/" className="header__logo" aria-label={`${SITE.name} home`}><Logo /></Link>
          <SearchBox />
          <div className="header__right">
            <a className="wa-number" href={waLink('Assalam o Alaikum SK Ellahi, I need a tyre price.')} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${SITE.phone}`}>
              <WhatsAppIcon size={30} /><span><small>WhatsApp us</small><b>{SITE.phone}</b></span>
            </a>
            <CallButton small />
            <ListLink />
            <button className="icon-btn burger" onClick={() => setOpenAt(open ? null : path)} aria-label="Menu" aria-expanded={open}><Icon name={open ? 'close' : 'menu'} size={24} /></button>
          </div>
        </div>
        <nav className="nav" aria-label="Main">
          <div className="container">
            <Drop label="Shop by car" to="/vehicles?kind=car" active={kindOf('car')} className="drop__panel--makes">
              {makesOf('car').map((m) => <Link key={m.slug} to={`/vehicles/${m.slug}`}><MakeMark make={m} /><span>{makeTitle(m)}</span></Link>)}
            </Drop>
            <Drop label="Tyre brands" to="/brands" active={sec === 'brands'} className="drop__panel--makes drop__panel--brands">
              {BRANDS.map((b) => <Link key={b.slug} to={`/brands/${b.slug}`}><img src={LOGO[b.slug]} alt="" /><span>{b.name} tyres</span></Link>)}
            </Drop>
            <Drop label="All tyres" to="/tyres" active={sec === 'tyres' || sec === 'tyre'}>
              {VEHICLES.map((v) => <Link key={v.slug} to={`/tyres?vehicle=${v.slug}`}><Icon name={v.icon} size={20} /> {v.plural}</Link>)}
            </Drop>
            {KINDS.slice(1).map((k) => (
              <Drop key={k.slug} label={k.slug === 'tractor' ? 'Tractors' : 'Bikes'} to={`/vehicles?kind=${k.slug}`} active={kindOf(k.slug)} className={k.slug === 'motorcycle' ? 'drop__panel--bikes' : ''}>
                {makesOf(k.slug).map((m) => (
                  <div key={m.slug} className="drop__group">
                    <Link to={`/vehicles/${m.slug}`}>{makeTitle(m)}</Link>
                    <div>{m.models.map((x) => <Link key={x.slug} to={`/vehicles/${m.slug}/${x.slug}`}>{x.name}</Link>)}</div>
                  </div>
                ))}
              </Drop>
            ))}
            {PAGES.map((n) => <Link key={n.to} to={n.to} className={path.startsWith(n.to) ? 'is-active' : ''}>{n.label}</Link>)}
          </div>
        </nav>
      </header>
      {open && (
        <div className="drawer">
          <SearchBox onDone={close} />
          <nav onClick={(e) => { if (e.target.closest('a')) close() }}>
            <Link to="/">Home</Link>
            {KINDS.map((k) => (
              <Group key={k.slug} label={k.slug === 'car' ? 'Shop by car' : k.name}>
                {makesOf(k.slug).map((m) => <Link key={m.slug} to={`/vehicles/${m.slug}`}>{k.slug === 'car' ? shortName(m) : makeTitle(m)}</Link>)}
              </Group>
            ))}
            <Group label="Tyre brands">{BRANDS.map((b) => <Link key={b.slug} to={`/brands/${b.slug}`}>{b.name}</Link>)}</Group>
            <Group label="All tyres">{VEHICLES.map((v) => <Link key={v.slug} to={`/tyres?vehicle=${v.slug}`}>{v.plural}</Link>)}</Group>
            {PAGES.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </nav>
          <CallButton />
        </div>
      )}
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p>Tyres for cars, SUVs, bikes, rickshaws, pickups, trucks and tractors. Authorised dealer of Servis, GTR and Panther.</p>
          <div className="socials">
            {['facebook', 'instagram', 'tiktok'].filter((s) => SITE.social[s]).map((s) => <a key={s} href={SITE.social[s]} className="icon-btn" aria-label={s}><Icon name={s} size={18} /></a>)}
          </div>
        </div>
        <div>
          <h2>Shop by car</h2>
          <ul>{makesOf('car').slice(0, 7).map((m) => <li key={m.slug}><Link to={`/vehicles/${m.slug}`}>{makeTitle(m)}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Tyre brands</h2>
          <ul>{BRANDS.map((b) => <li key={b.slug}><Link to={`/brands/${b.slug}`}>{b.name} tyres</Link></li>)}</ul>
        </div>
        <div>
          <h2>Visit us</h2>
          <ul>
            {SITE.address && <li>{SITE.address}</li>}
            <li><a href={TEL}>{SITE.phone}</a></li>
            {SITE.email && <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>}
            {SITE.hours.map((h) => <li key={h.day}>{h.day}: {h.time}</li>)}
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {YEAR} {SITE.name}</span>
        <span>{PAGES.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}<Link to="/credits">Photo credits</Link></span>
      </div>
    </footer>
  )
}

export function WhatsAppFab() {
  return (
    <a className="wa-fab" href={waLink('Assalam o Alaikum SK Ellahi, I need a tyre price.')} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon size={28} /></a>
  )
}
