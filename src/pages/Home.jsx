import { useState } from 'react'
import { Link, navigate } from '../router.jsx'
import { BRANDS, VEHICLES, SERVICES, WHY, STEPS, STATS, POSTS, SITE } from '../data/site.js'
import { IMG, BRAND_IMG } from '../data/images.js'
import Icon from '../components/Icon.jsx'
import { Button, Counter, CtaBand, Marquee, Photo, SectionHead, Tilt } from '../components/ui.jsx'
import { PostCard } from './Blog.jsx'

function Hero() {
  const words = ['Grip', 'the', 'road.']
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        {Array.from({ length: 9 }, (_, i) => <span key={i} className="speedline" style={{ '--i': i }} />)}
      </div>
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
            Genuine <b>Servis</b>, <b>GTR</b> and <b>Panther</b> tyres for tractors, cars, motorcycles, rickshaws and light trucks.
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

        <div className="hero__visual">
          <div className="hero__glow" />
          <div className="hero__frame" aria-hidden="true" />
          <Photo src={IMG.tractorTyre} alt="Tractor tyre with deep lugs on a farm" className="hero__photo" eager />
          <Photo src={IMG.tractorPlough} alt="Tractor ploughing a field" className="hero__photo-sm" eager />
          <div className="float-card float-card--a">
            <span className="float-card__k">3</span>
            <span>Authorised<br />brands</span>
          </div>
          <div className="float-card float-card--b">
            <Icon name="shield" size={22} />
            <span>Genuine &amp;<br />warranted</span>
          </div>
        </div>
      </div>
      <a href="#finder" className="scroll-cue" onClick={(e) => { e.preventDefault(); document.getElementById('finder')?.scrollIntoView({ behavior: 'smooth' }) }} aria-label="Scroll down">
        <span />
      </a>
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
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Authorised dealer" title={<>Three brands. <span className="accent">One trusted shop.</span></>} text="We are an official dealer for three of the most trusted tyre names on Pakistani roads. Every tyre is genuine and carries the full manufacturer warranty." />
        <div className="brand-cards">
          {BRANDS.map((b, i) => (
            <Tilt key={b.slug} className="brand-card" style={{ '--c': b.color, '--delay': `${i * 0.1}s` }} data-reveal>
              <Link to={`/brands/${b.slug}`} className="brand-card__link">
                <div className="brand-card__shine" />
                <Photo src={BRAND_IMG[b.slug]} alt={`${b.name} tyres`} className="brand-card__media" />
                <span className="brand-card__word">{b.name}</span>
                <span className="brand-card__tag">{b.tagline}</span>
                <p>{b.summary}</p>
                <span className="brand-card__more">View {b.name} range <Icon name="arrow" size={16} /></span>
              </Link>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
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
              <span className="vehicle-tile__icon"><Icon name={v.icon} size={40} strokeWidth={1.4} /></span>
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
            <Photo src={IMG.shopMechanic} alt="Tyre shop with wheels on the wall and a mechanic at work" className="why__photo" />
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
    <section className="stats">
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
