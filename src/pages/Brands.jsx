import { Link } from '../router.jsx'
import { BRANDS, RANGE, vehicleBySlug, waLink } from '../data/site.js'
import { IMG, BRAND_IMG, BRAND_BANNER, HERO, LOGO } from '../data/images.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { Button, CtaBand, PageHero, Product, SectionHead } from '../components/ui.jsx'
import { RangeCard } from './Tyres.jsx'

export default function Brands() {
  return (
    <>
      <PageHero eyebrow="Authorised dealer" title={<>Brands we <span className="accent">deal in</span></>} text="SK Ellahi Tyre Shop is an official dealer of Servis, GTR and Panther in Gujrat. Genuine stock, full manufacturer warranty and the right advice for your vehicle." crumbs={[{ label: 'Brands' }]} image={IMG.tractorHay} />
      <section className="section">
        <div className="container brand-rows">
          {BRANDS.map((b, i) => (
            <div key={b.slug} className={`brand-row ${i % 2 ? 'brand-row--flip' : ''}`} style={{ '--c': b.color }}>
              <div className="brand-row__visual" data-reveal>
                <div className="brand-row__halo" />
                <Product src={BRAND_IMG[b.slug]} alt={`${b.name} tyre`} logo={LOGO[b.slug]} className="brand-row__photo" />
                <span className="brand-row__ghost">{b.name}</span>
              </div>
              <div className="brand-row__copy" data-reveal style={{ '--delay': '.1s' }}>
                <span className="eyebrow" style={{ color: b.color }}>{b.tagline}</span>
                <img src={LOGO[b.slug]} data-brand={b.slug} alt={b.name} className="brand-logo" />
                <h2 className="h2">{b.name} Tyres</h2>
                <p className="lead">{b.description}</p>
                <ul className="ticks">
                  {b.highlights.map((h) => <li key={h}><Icon name="check" size={18} strokeWidth={2.4} /> {h}</li>)}
                </ul>
                <div className="tags">
                  {b.categories.map((c) => <span key={c}><Icon name={vehicleBySlug(c).icon} size={15} /> {vehicleBySlug(c).name}</span>)}
                </div>
                <div className="row-actions">
                  <Button to={`/brands/${b.slug}`}>View {b.name} range</Button>
                  <Button href={waLink(`Hi SK Ellahi, I want a price for ${b.name} tyres.`)} variant="ghost" icon={null}><WhatsAppIcon size={18} /> Price on WhatsApp</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBand image={HERO.heroPickup} />
    </>
  )
}

export function BrandDetail({ slug }) {
  const b = BRANDS.find((x) => x.slug === slug)
  if (!b) return null
  const range = RANGE.filter((r) => r.brand === slug)
  const others = BRANDS.filter((x) => x.slug !== slug)
  return (
    <>
      <section className="brand-hero brand-hero--photo" style={{ '--c': b.color, '--photo': `url(${BRAND_BANNER[b.slug]})` }}>
        <div className="brand-hero__bg" aria-hidden="true">{b.name}</div>
        <div className="container brand-hero__inner">
          <div>
            <nav className="crumbs"><Link to="/">Home</Link><span><i>/</i><Link to="/brands">Brands</Link></span><span><i>/</i><b>{b.name}</b></span></nav>
            <img src={LOGO[b.slug]} data-brand={b.slug} alt={b.name} className="brand-logo brand-logo--lg" />
            <span className="eyebrow" style={{ color: b.color }}>Authorised {b.name} dealer · Gujrat</span>
            <h1 className="h1">{b.name} <span style={{ color: b.color }}>Tyres</span></h1>
            <p className="lead">{b.description}</p>
            <div className="row-actions">
              <Button href={waLink(`Hi SK Ellahi, I want a price for ${b.name} tyres. My size is: `)} icon={null}><WhatsAppIcon size={18} /> Get {b.name} price</Button>
              <Button to={`/tyres?brand=${b.slug}`} variant="ghost">Search sizes</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="highlight-strip" style={{ '--c': b.color }}>
            {b.highlights.map((h, i) => (
              <div key={h} data-reveal style={{ '--delay': `${i * 0.07}s` }}>
                <Icon name="check" size={20} strokeWidth={2.4} />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={`${b.name} range`} title={`Popular ${b.name} sizes we stock`} text="Here are the sizes most of our customers ask for. Many more are available, so message us if yours is not listed." />
          <div className="range-grid">
            {range.map((r, i) => <RangeCard key={r.id} item={r} delay={(i % 3) * 0.06} />)}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="We also sell" title="Other brands we deal in" center />
          <div className="mini-brands">
            {others.map((o) => (
              <Link key={o.slug} to={`/brands/${o.slug}`} className="mini-brand" style={{ '--c': o.color }} data-reveal>
                <span className="mini-brand__photo"><img src={LOGO[o.slug]} data-brand={o.slug} alt="" /></span>
                <div>
                  <strong>{o.name}</strong>
                  <span>{o.tagline}</span>
                </div>
                <Icon name="arrow" size={20} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand image={HERO.heroPickup} />
    </>
  )
}
