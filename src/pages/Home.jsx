import { useEffect, useRef, useState } from 'react'
import { Link, navigate } from '../router.jsx'
import { BRANDS, VEHICLES, SERVICES, WHY, STEPS, STATS, POSTS, SITE } from '../data/site.js'
import { IMG, BRAND_IMG, HERO, LOGO, SHOWCASE, PRODUCT, VEHICLE_TYRE } from '../data/images.js'
import Icon from '../components/Icon.jsx'
import { Button, Counter, CtaBand, Marquee, Photo, SectionHead, Tilt, Product } from '../components/ui.jsx'
import { PostCard } from './Blog.jsx'

const SLIDES = [
  { src: HERO.heroHilux, label: 'Toyota Hilux tyres', bright: 1.45 },
  { src: HERO.heroCorolla, label: 'Toyota Corolla tyres', pos: '100% 45%', msrc: HERO.heroCorollaMobile, mpos: '50% 50%' },
  { src: HERO.heroSportage, label: 'Kia Sportage tyres' },
  { src: HERO.heroTractor, label: 'Massey Ferguson tractor tyres' },
  { src: HERO.heroCar, label: 'Car tyres', flip: true },
]
const SLIDE_MS = 6500

function Hero() {
  const words = ['Grip', 'the', 'road.']
  const [active, setActive] = useState(0)
  // Download every slide photo up front so a slide never shows before its picture is ready.
  useEffect(() => {
    SLIDES.forEach((s) => { new Image().src = window.innerWidth <= 640 && s.msrc ? s.msrc : s.src })
  }, [])
  useEffect(() => {
    const t = setInterval(() => setActive((n) => (n + 1) % SLIDES.length), SLIDE_MS)
    return () => clearInterval(t)
  }, [active])

  // Finger swipe changes slide on phones and tablets only (desktop keeps bars + autoplay).
  const touch = useRef(null)
  const onTouchStart = (e) => {
    if (!window.matchMedia('(max-width: 1024px)').matches) return
    const p = e.touches[0]
    touch.current = { x: p.clientX, y: p.clientY }
  }
  const onTouchEnd = (e) => {
    const start = touch.current
    touch.current = null
    if (!start) return
    const p = e.changedTouches[0]
    const dx = p.clientX - start.x
    const dy = p.clientY - start.y
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.3) return
    const step = dx < 0 ? 1 : -1
    setActive((n) => (n + step + SLIDES.length) % SLIDES.length)
  }

  return (
    <section className="hero" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="hero__slides" aria-hidden="true">
        {SLIDES.map((s, k) => (
          <div key={s.label} className={`hero__slide ${k === active ? 'is-active' : ''}`} style={{ backgroundImage: `url(${s.src})`, backgroundPosition: s.pos, '--fx': s.flip ? -1 : 1, '--mpos': s.mpos, '--msrc': s.msrc ? `url(${s.msrc})` : undefined, filter: s.bright ? `brightness(${s.bright}) contrast(1.08)` : undefined }} />
        ))}
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__bg" aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => <span key={i} className="speedline" style={{ '--i': i }} />)}
      </div>
      <div className="hero__slash" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill" data-reveal>
            <span className="pill__dot" /> Authorised dealer in {SITE.city}
          </span>
          <h1 className="hero__title">
            {words.map((w, i) => (
              <span key={w} className="word" style={{ '--d': `${i * 0.12}s` }}>{w}&nbsp;</span>
            ))}
            <br />
            <span className="word word--accent" style={{ '--d': '.42s' }}>Own the field.</span>
          </h1>
          <p className="hero__lead" data-reveal style={{ '--delay': '.5s' }}>
            Genuine <b>Servis</b>, <b>GTR</b> and <b>Panther</b> tyres for tractors, cars, SUVs, motorcycles, rickshaws, loaders and trucks.
            Tractor and farm tyre specialists with fair dealer prices and stock you can take home today.
          </p>
          <div className="hero__actions" data-reveal style={{ '--delay': '.6s' }}>
            <Button to="/tyres">Find your tyres</Button>
            <Button to="/brands" variant="ghost" icon={null}>Explore brands</Button>
          </div>
          <div className="hero__trust" data-reveal style={{ '--delay': '.7s' }}>
            {['100% genuine stock', 'Manufacturer warranty', 'Retail & wholesale'].map((t) => (
              <span key={t}><Icon name="check" size={16} strokeWidth={2.4} /> {t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__nav">
        <div className="hero__bars">
          {SLIDES.map((s, k) => (
            <button key={s.label} className={`hero__bar ${k === active ? 'is-active' : ''} ${k < active ? 'is-done' : ''}`} style={{ '--ms': `${SLIDE_MS}ms` }} onClick={() => setActive(k)} aria-label={`Show ${s.label}`}>
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

function Finder() {
  const [vehicle, setVehicle] = useState('')
  const [brand, setBrand] = useState('')
  const [size, setSize] = useState('')
  const go = (e) => {
    e.preventDefault()
    const q = new URLSearchParams()
    if (vehicle) q.set('vehicle', vehicle)
    if (brand) q.set('brand', brand)
    if (size) q.set('size', size)
    navigate(`/tyres${q.toString() ? `?${q}` : ''}`)
  }
  return (
    <section id="finder" className="finder-wrap">
      <div className="container">
        <form className="finder" onSubmit={go} data-reveal>
          <div className="finder__title">
            <Icon name="search" size={26} />
            <div>
              <strong>Tyre finder</strong>
              <span>Search our range in seconds</span>
            </div>
          </div>
          <label className="field">
            <span>Vehicle</span>
            <select value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
              <option value="">Any vehicle</option>
              {VEHICLES.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Brand</span>
            <select value={brand} onChange={(e) => setBrand(e.target.value)}>
              <option value="">All brands</option>
              {BRANDS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
            </select>
          </label>
          <label className="field">
            <span>Size (optional)</span>
            <input value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 185/65 R15 or 2.75-17" />
          </label>
          <button className="btn btn--primary finder__btn" type="submit"><span>Search</span><Icon name="arrow" size={18} /></button>
        </form>
      </div>
    </section>
  )
}

function BrandsSection() {
  return (
    <>
      <section className="brand-band">
        <div className="brand-band__photo" style={{ '--photo': `url(${IMG.stackTread})` }} aria-hidden="true" />
        <div className="brand-band__slash" aria-hidden="true" />
        <div className="container brand-band__inner">
          <div data-reveal>
            <span className="eyebrow">Brands we sell</span>
            <h2 className="brand-band__title">Authorised<br /><span className="accent">dealer of</span></h2>
            <div className="brand-band__logos">
              {BRANDS.map((b) => (
                <Link key={b.slug} to={`/brands/${b.slug}`} style={{ '--c': b.color }} aria-label={`${b.name} tyres`}>
                  <img src={LOGO[b.slug]} data-brand={b.slug} alt={b.name} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section section--tight-top">
        <div className="container">
          <div className="brand-cards">
            {BRANDS.map((b, i) => (
              <Tilt key={b.slug} className="brand-card" style={{ '--c': b.color, '--delay': `${i * 0.1}s` }} data-reveal>
                <Link to={`/brands/${b.slug}`} className="brand-card__link">
                  <div className="brand-card__shine" />
                  <Product src={BRAND_IMG[b.slug]} alt={`${b.name} tyre`} className="brand-card__media" />
                  <img src={LOGO[b.slug]} data-brand={b.slug} alt={b.name} className="brand-card__logo" />
                  <span className="brand-card__tag">{b.tagline}</span>
                  <p>{b.summary}</p>
                  <span className="brand-card__more">View {b.name} range <Icon name="arrow" size={16} /></span>
                </Link>
              </Tilt>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function VehiclesSection() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="Shop by vehicle" title="Tyres for every ride" text="From tractors in the field to a daily motorcycle, we stock the sizes people in Gujrat use every day." center />
        <div className="vehicle-grid">
          {VEHICLES.map((v, i) => (
            <Link key={v.slug} to={`/tyres?vehicle=${v.slug}`} className="vehicle-tile" data-reveal style={{ '--delay': `${i * 0.07}s` }}>
              <span className="vehicle-tile__media">
                <img src={PRODUCT[VEHICLE_TYRE[v.slug]]} alt="" loading="lazy" decoding="async" />
                <span className="vehicle-tile__icon"><Icon name={v.icon} size={22} strokeWidth={1.8} /></span>
              </span>
              <strong>{v.name}</strong>
              <span>{v.blurb}</span>
              <Icon name="arrow" size={18} className="vehicle-tile__arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhySection() {
  return (
    <section className="section why">
      <div className="container why__inner">
        <div className="why__visual" data-reveal>
          <div className="why__stack">
            <div className="why__photo showcase">
              <span className="showcase__glow" aria-hidden="true" />
              {SHOWCASE.map((t, i) => (
                <img key={t.brand} src={t.src} alt={t.alt} className={`showcase__tyre showcase__tyre--${i + 1}`} loading="lazy" />
              ))}
              <span className="showcase__floor" aria-hidden="true" />
              <div className="showcase__logos">
                {BRANDS.map((b) => <img key={b.slug} src={LOGO[b.slug]} alt={b.name} data-brand={b.slug} />)}
              </div>
            </div>
            <div className="why__badge">
              <strong>Genuine</strong>
              <span>Dealer-direct stock</span>
            </div>
          </div>
        </div>
        <div>
          <SectionHead eyebrow="Why SK Ellahi" title={<>Tyres you can <span className="accent">trust</span>, advice you can count on.</>} />
          <div className="why__list">
            {WHY.map((w, i) => (
              <div key={w.title} className="why__item" data-reveal style={{ '--delay': `${i * 0.08}s` }}>
                <span className="why__num">0{i + 1}</span>
                <div>
                  <h3>{w.title}</h3>
                  <p>{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StatsSection() {
  return (
    <section className="stats" style={{ '--photo': `url(${IMG.treadDark})` }}>
      <div className="container stats__grid">
        {STATS.map((s, i) => (
          <div key={s.label} className="stat" data-reveal style={{ '--delay': `${i * 0.08}s` }}>
            <strong><Counter value={s.value} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="split-head">
          <SectionHead eyebrow="What we offer" title="Retail, wholesale & expert advice" />
          <Button to="/services" variant="ghost">What we offer</Button>
        </div>
        <div className="service-grid">
          {SERVICES.map((s, i) => (
            <div key={s.title} className="service-card" data-reveal style={{ '--delay': `${i * 0.06}s` }}>
              <span className="service-card__icon"><Icon name={s.icon} size={28} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StepsSection() {
  return (
    <section className="section section--alt">
      <div className="container">
        <SectionHead eyebrow="How it works" title="New tyres in three easy steps" center />
        <div className="steps">
          <div className="steps__road" aria-hidden="true"><span /></div>
          {STEPS.map((s, i) => (
            <div key={s.n} className="step" data-reveal style={{ '--delay': `${i * 0.15}s` }}>
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function BlogSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="split-head">
          <SectionHead eyebrow="Tyre talk" title="Tyre guides & tips" />
          <Button to="/blog" variant="ghost">Read the blog</Button>
        </div>
        <div className="post-grid">
          {POSTS.slice(0, 3).map((p, i) => <PostCard key={p.slug} post={p} delay={i * 0.08} />)}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Finder />
      <Marquee items={['Servis', 'GTR', 'Panther', 'Tractor tyres', 'Genuine stock', 'Gujrat']} />
      <BrandsSection />
      <VehiclesSection />
      <WhySection />
      <StatsSection />
      <ServicesSection />
      <StepsSection />
      <BlogSection />
      <CtaBand />
    </>
  )
}
