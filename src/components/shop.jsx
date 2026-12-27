import { useState } from 'react'
import { Link, navigate } from '../router.jsx'
import { BRANDS, VEHICLES, brandBySlug, vehicleBySlug, waLink } from '../data/site.js'
import { KINDS, fullName, kindBySlug, makeBySlug, makeTitle, makesOf, mixBrands, shortName } from '../data/vehicles.js'
import { MAKE_LOGO, PRODUCT, VEHICLE } from '../data/images.js'
import Icon, { WhatsAppIcon } from './Icon.jsx'
import Select from './Select.jsx'
import { BrandMark, TEL } from './ui.jsx'

// Prices are never shown on the site: customers call or message for them.
export function CallButton({ small = false, className = '' }) {
  return (
    <a className={`btn btn--primary ${small ? 'btn--sm' : ''} ${className}`} href={TEL}>
      <Icon name="phone" size={small ? 16 : 18} /> Call for price
    </a>
  )
}

export function TyreCard({ item, size }) {
  const b = brandBySlug(item.brand)
  const to = `/tyre/${item.id}${size ? `?size=${encodeURIComponent(size)}` : ''}`
  const more = item.sizes.length - 3
  return (
    <article className="tyre-card">
      <Link to={to} className="tyre-card__img" aria-label={`${b.name} ${item.title}`} tabIndex={-1}>
        <img src={PRODUCT[item.id]} alt="" loading="lazy" decoding="async" />
      </Link>
      <span className="tyre-card__brand">{b.name} · {vehicleBySlug(item.vehicle).name}</span>
      <h3><Link to={to}>{item.title}</Link></h3>
      <p>{size ? `Size ${size}` : <>{item.sizes.slice(0, 3).join(', ')}{more > 0 && ` +${more} more`}</>}</p>
      <div className="tyre-card__buy">
        <CallButton small />
        <a className="icon-btn icon-btn--wa" href={waLink(`Assalam o Alaikum SK Ellahi, I want a price for ${b.name} ${item.title}. Size: ${size || ''}`)} target="_blank" rel="noreferrer" aria-label={`Ask for ${b.name} ${item.title} price on WhatsApp`}><WhatsAppIcon size={20} /></a>
      </div>
    </article>
  )
}

// Tyres under headings. by: 'brand' or 'vehicle'. limit: cards per heading before "See all".
export function TyreGroups({ list, by, limit = Infinity, query = {} }) {
  const groups = (by === 'brand' ? BRANDS.map((b) => ({ slug: b.slug, name: b.name })) : VEHICLES.map((v) => ({ slug: v.slug, name: v.plural })))
    .map((g) => ({ ...g, tyres: list.filter((r) => r[by] === g.slug) })).filter((g) => g.tyres.length)
  return groups.map((g) => {
    const tyres = by === 'vehicle' ? mixBrands(g.tyres) : g.tyres
    const cut = tyres.length > limit
    return (
      <section key={g.slug} className="tyre-group">
        <div className="tyre-group__head">
          <h2>{by === 'brand' ? `${g.name} tyres` : g.name} <span>({tyres.length})</span></h2>
          {cut && <Link to={`/tyres?${new URLSearchParams({ ...query, [by]: g.slug })}`} className="more">See all {tyres.length} <Icon name="arrow" size={16} /></Link>}
        </div>
        <div className="grid grid--tyres">{(cut ? tyres.slice(0, limit) : tyres).map((r) => <TyreCard key={r.id} item={r} />)}</div>
      </section>
    )
  })
}

export function VehiclePhoto({ model, className = '' }) {
  const src = VEHICLE[model.id]
  return (
    <span className={`vehicle-photo ${className}`}>
      {src
        ? <img src={src} alt="" loading="lazy" decoding="async" />
        : <Icon name={vehicleBySlug(model.vehicle).icon} size={84} strokeWidth={0.9} />}
    </span>
  )
}

export function ModelCard({ make, model }) {
  return (
    <Link to={`/vehicles/${make.slug}/${model.slug}`} className="model-card">
      <VehiclePhoto model={model} />
      <strong>{fullName(make, model)}</strong>
      <span className="model-card__body">{model.body}</span>
      <span className="model-card__size">{model.sizes.map((s) => (s.pos ? `${s.pos} ${s.size}` : s.size)).join(' · ')}</span>
      <span className="more">See tyres <Icon name="arrow" size={16} /></span>
    </Link>
  )
}

export function MakeMark({ make }) {
  const logo = make.kind === 'car' && MAKE_LOGO[make.slug]
  return logo ? <img className="make-mark" src={logo} alt="" /> : <span className="make-mark make-mark--text" aria-hidden="true">{shortName(make)}</span>
}

// Car company tile: logo, name and a photo of one of its own cars.
export function MakeTile({ make }) {
  const kind = kindBySlug(make.kind)
  const n = make.models.length
  const shown = make.models.find((m) => VEHICLE[m.id]) || make.models[0]
  return (
    <Link to={`/vehicles/${make.slug}`} className="make-tile" aria-label={makeTitle(make)}>
      <MakeMark make={make} />
      <VehiclePhoto model={shown} />
      <strong>{makeTitle(make)}</strong>
      <span>{n} {make.kind === 'tractor' ? 'model' : kind.one}{n > 1 ? 's' : ''}</span>
    </Link>
  )
}

const TABS = [
  { id: 'vehicle', label: 'By car' },
  { id: 'size', label: 'By size' },
  { id: 'brand', label: 'By brand' },
]

export function TyreFinder() {
  const [tab, setTab] = useState('vehicle')
  const [kind, setKind] = useState('car')
  const [make, setMake] = useState('')
  const [model, setModel] = useState('')
  const [size, setSize] = useState('')
  const [brand, setBrand] = useState('')
  const mk = makeBySlug(make)

  const go = (e) => {
    e.preventDefault()
    if (tab === 'vehicle') navigate(make ? `/vehicles/${make}${model ? `/${model}` : ''}` : `/vehicles?kind=${kind}`)
    else if (tab === 'size') navigate(size.trim() ? `/tyres?q=${encodeURIComponent(size.trim())}` : '/tyres')
    else navigate(brand ? `/brands/${brand}` : '/brands')
  }

  return (
    <form className="finder" onSubmit={go}>
      <div className="finder__tabs" role="tablist" aria-label="Find your tyre">
        {TABS.map((t) => <button type="button" key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>{t.label}</button>)}
      </div>
      <div className="finder__fields">
        {tab === 'vehicle' && (
          <>
            <Select label="Vehicle" value={kind} options={KINDS.map((k) => ({ value: k.slug, label: k.name }))} onChange={(v) => { setKind(v); setMake(''); setModel('') }} />
            <Select key={kind} label="Company" value={make} placeholder="Choose company" options={makesOf(kind).map((m) => ({ value: m.slug, label: shortName(m), note: `${m.models.length} ${kind === 'tractor' ? 'model' : kindBySlug(kind).one}${m.models.length > 1 ? 's' : ''}`, img: kind === 'car' ? MAKE_LOGO[m.slug] : undefined }))} onChange={(v) => { setMake(v); setModel('') }} />
            <Select key={make} className="select--photos" label="Model" value={model} placeholder={mk ? 'Choose model' : 'Company first'} disabled={!mk} options={(mk?.models || []).map((m) => ({ value: m.slug, label: m.name, note: m.sizes.map((x) => x.size).join(' · '), img: VEHICLE[m.id] }))} onChange={setModel} />
          </>
        )}
        {tab === 'size' && (
          <label className="field"><span>Tyre size (written on the side of your tyre)</span>
            <input value={size} onChange={(e) => setSize(e.target.value)} placeholder="e.g. 195/65 R15" />
          </label>
        )}
        {tab === 'brand' && (
          <Select label="Tyre brand" value={brand} options={[{ value: '', label: 'All brands' }, ...BRANDS.map((b) => ({ value: b.slug, label: b.name, note: b.tagline }))]} onChange={setBrand} />
        )}
        <button className="btn btn--primary" type="submit"><Icon name="search" size={18} /> Find tyres</button>
      </div>
    </form>
  )
}

export function SearchBox({ onDone }) {
  const [q, setQ] = useState('')
  const go = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    navigate(`/tyres?q=${encodeURIComponent(q.trim())}`)
    setQ('')
    onDone?.()
  }
  return (
    <form className="searchbox" role="search" onSubmit={go}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search car, tyre size or brand" aria-label="Search tyres" />
      <button type="submit" aria-label="Search"><Icon name="search" size={20} /></button>
    </form>
  )
}

export function BrandTile({ brand, img }) {
  return (
    <Link to={`/brands/${brand.slug}`} className="brand-tile">
      <img className="brand-tile__tyre" src={img} alt="" loading="lazy" decoding="async" />
      <BrandMark brand={brand} />
      <span>{brand.tagline}</span>
    </Link>
  )
}
