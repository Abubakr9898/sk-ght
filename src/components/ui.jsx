import { useEffect, useRef, useState } from 'react'
import { Link } from '../router.jsx'
import { waLink } from '../data/site.js'
import { IMG } from '../data/images.js'
import Icon, { WhatsAppIcon } from './Icon.jsx'

// Scroll-reveal: any element with [data-reveal] fades/slides in when visible.
export function useReveal(dep) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}

export function Counter({ value, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

// Card that tilts toward the cursor.
export function Tilt({ children, className = '', max = 8, ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${-y * max}deg`)
    el.style.setProperty('--ry', `${x * max}deg`)
    el.style.setProperty('--mx', `${(x + 0.5) * 100}%`)
    el.style.setProperty('--my', `${(y + 0.5) * 100}%`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave} {...rest}>
      {children}
    </div>
  )
}

export function Button({ to, href, variant = 'primary', icon = 'arrow', children, ...rest }) {
  const cls = `btn btn--${variant}`
  const inner = (
    <>
      <span>{children}</span>
      {icon && <Icon name={icon} size={18} />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return (
    <a href={href} className={cls} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" {...rest}>
      {inner}
    </a>
  )
}

export function SectionHead({ eyebrow, title, text, center = false }) {
  return (
    <div className={`section-head ${center ? 'section-head--center' : ''}`} data-reveal>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="h2">{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, text, crumbs = [], image = IMG.tractorTread, mobileImage, mobileHeight, children }) {
  const style = { '--photo': `url(${image})` }
  if (mobileImage) style['--photo-m'] = `url(${mobileImage})`
  if (mobileHeight) style['--mh'] = `${mobileHeight}vw`
  return (
    <section className="page-hero" style={style}>
      <div className="page-hero__lines" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => <span key={i} style={{ '--i': i }} />)}
      </div>
      <div className="container page-hero__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i>/</i>
              {c.to ? <Link to={c.to}>{c.label}</Link> : <b>{c.label}</b>}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="h1 page-hero__title">{title}</h1>
        {text && <p className="lead page-hero__text">{text}</p>}
        {children}
      </div>
    </section>
  )
}

export function CtaBand({ image = IMG.stackGarage }) {
  return (
    <section className="cta-split">
      <div className="cta-split__photo" style={{ '--photo': `url(${image})` }} aria-hidden="true" />
      <div className="cta-split__slash" aria-hidden="true" />
      <div className="container cta-split__inner">
        <div className="cta-split__content" data-reveal>
          <span className="eyebrow">Ready to roll?</span>
          <h2 className="h2">Get the right tyres today.<br /><span className="accent">Retail &amp; wholesale prices.</span></h2>
          <p className="lead">Send your tyre size or vehicle on WhatsApp. We reply with options, prices and stock, usually within minutes.</p>
          <div className="cta-split__actions">
            <Button href={waLink('Hi SK Ellahi, I need a tyre quote.')} variant="primary" icon={null}>
              <WhatsAppIcon size={18} /> WhatsApp quote
            </Button>
            <Button to="/contact" variant="ghost">Visit the shop</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((t, i) => (
          <span key={i} className="marquee__item">
            {t}
            <svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="3 2.2" /></svg>
          </span>
        ))}
      </div>
    </div>
  )
}

// Real photo with lazy loading and a slow zoom on hover (via .photo CSS).
// Official product shot on a light "studio" stage (white backgrounds blend away).
export function Product({ src, alt = '', className = '', logo, brand, children }) {
  return (
    <div className={`stage ${className}`}>
      <span className="stage__ring" aria-hidden="true" />
      <img src={src} alt={alt} loading="lazy" decoding="async" className="stage__tyre" />
      {logo && <img src={logo} alt="" className="stage__logo" data-brand={brand} />}
      {children}
    </div>
  )
}

export function Photo({ src, alt = '', className = '', eager = false, children, ...rest }) {
  return (
    <div className={`photo ${className}`} {...rest}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      {children}
    </div>
  )
}
