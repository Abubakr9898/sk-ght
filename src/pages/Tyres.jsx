import { useMemo } from 'react'
import { navigate } from '../router.jsx'
import { BRANDS, RANGE, VEHICLES, brandBySlug, vehicleBySlug, waLink } from '../data/site.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { IMG, PRODUCT, LOGO, VEHICLE_PHOTO, VEHICLE_PHOTO_MOBILE } from '../data/images.js'
import { CtaBand, PageHero, Product } from '../components/ui.jsx'

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')

export function RangeCard({ item, delay = 0 }) {
  const b = brandBySlug(item.brand)
  const v = vehicleBySlug(item.vehicle)
  return (
    <article className="range-card" style={{ '--c': b.color, '--delay': `${delay}s` }} data-reveal>
      <Product src={PRODUCT[item.id]} alt={`${b.name} ${item.title} tyre`} className="range-card__media">
        <span className="range-card__brand"><img src={LOGO[b.slug]} data-brand={b.slug} alt={b.name} /></span>
      </Product>
      <div className="range-card__body">
        <span className="range-card__vehicle"><Icon name={v.icon} size={16} /> {v.name}</span>
        <h3>{item.title}</h3>
        <dl>
          <div><dt>Type</dt><dd>{item.type}</dd></div>
          <div><dt>Best for</dt><dd>{item.use}</dd></div>
        </dl>
        <div className="sizes">
          {item.sizes.map((s) => <span key={s}>{s}</span>)}
        </div>
        <a className="btn btn--outline btn--sm" href={waLink(`Hi SK Ellahi, I want a price for ${b.name} ${item.title}. Size: `)} target="_blank" rel="noreferrer">
          <WhatsAppIcon size={16} /> <span>Ask for price</span>
        </a>
      </div>
    </article>
  )
}

export default function Tyres({ query }) {
  const vehicle = query.vehicle || ''
  const brand = query.brand || ''
  const size = query.size || ''
  const v = vehicle ? vehicleBySlug(vehicle) : null

  const setQ = (patch) => {
    const q = new URLSearchParams({ vehicle, brand, size, ...patch })
    ;[...q.keys()].forEach((k) => !q.get(k) && q.delete(k))
    const s = q.toString()
    history.replaceState(null, '', `#/tyres${s ? `?${s}` : ''}`)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  }

  const list = useMemo(
    () =>
      RANGE.filter(
        (r) =>
          (!vehicle || r.vehicle === vehicle) &&
          (!brand || r.brand === brand) &&
          (!size || r.sizes.some((s) => norm(s).includes(norm(size)))),
      ),
    [vehicle, brand, size],
  )

  return (
    <>
      <PageHero key={vehicle || 'all'} eyebrow={v ? 'Shop by vehicle' : 'Our range'} title={v ? `${v.name} tyres` : 'Find your tyres'} text="Browse Servis, GTR and Panther tyres by vehicle, brand or size. Stock changes daily, so message us to confirm your size and price." crumbs={[{ label: 'Tyres' }]} image={VEHICLE_PHOTO[vehicle] || IMG.stackTread} mobileImage={VEHICLE_PHOTO_MOBILE[vehicle]?.src} mobileHeight={VEHICLE_PHOTO_MOBILE[vehicle]?.height} />
      <section className="section section--tight">
        <div className="container">
          <div className="filters" data-reveal>
            <div className="filters__group">
              <span className="filters__label">Vehicle</span>
              <div className="chips">
                <button className={`chip ${!vehicle ? 'is-active' : ''}`} onClick={() => setQ({ vehicle: '' })}>All</button>
                {VEHICLES.map((v) => (
                  <button key={v.slug} className={`chip ${vehicle === v.slug ? 'is-active' : ''}`} onClick={() => setQ({ vehicle: v.slug })}>
                    <Icon name={v.icon} size={16} /> {v.name}
                  </button>
                ))}
              </div>
            </div>
            <div className="filters__row">
              <div className="filters__group">
                <span className="filters__label">Brand</span>
                <div className="chips">
                  <button className={`chip ${!brand ? 'is-active' : ''}`} onClick={() => setQ({ brand: '' })}>All</button>
                  {BRANDS.map((b) => (
                    <button key={b.slug} style={{ '--c': b.color }} className={`chip chip--brand ${brand === b.slug ? 'is-active' : ''}`} onClick={() => setQ({ brand: b.slug })}>{b.name}</button>
                  ))}
                </div>
              </div>
              <label className="search">
                <Icon name="search" size={18} />
                <input value={size} onChange={(e) => setQ({ size: e.target.value })} placeholder="Search size, e.g. 185/65 R15" />
              </label>
            </div>
          </div>

          <p className="results-count">{list.length} {list.length === 1 ? 'range' : 'ranges'} found</p>

          {list.length ? (
            <div className="range-grid">
              {list.map((r, i) => <RangeCard key={`${r.id}-${vehicle}-${brand}`} item={r} delay={(i % 3) * 0.06} />)}
            </div>
          ) : (
            <div className="empty" data-reveal>
              <span className="empty__icon"><Icon name="search" size={34} /></span>
              <h3>Can't see your size?</h3>
              <p>We carry many more sizes than listed here. Send your size on WhatsApp and we'll check stock for you.</p>
              <div className="empty__actions">
                <a className="btn btn--primary" href={waLink(`Hi SK Ellahi, do you have size ${size}?`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> <span>Check on WhatsApp</span></a>
                <button className="btn btn--ghost" onClick={() => navigate('/tyres')}><span>Clear filters</span></button>
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  )
}
