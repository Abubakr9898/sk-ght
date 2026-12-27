import { useMemo } from 'react'
import { navigate } from '../router.jsx'
import { BRANDS, RANGE, VEHICLES, brandBySlug, vehicleBySlug, waLink } from '../data/site.js'
import { rimOf, searchModels, searchTyres } from '../data/vehicles.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { CtaBand, PageHead } from '../components/ui.jsx'
import Select from '../components/Select.jsx'
import { ModelCard, TyreGroups } from '../components/shop.jsx'

const RIMS = [...new Set(RANGE.flatMap((r) => r.sizes.map(rimOf)))].sort((a, b) => a - b)

function Filter({ label, value, options, onPick }) {
  return (
    <fieldset className="side-filter">
      <legend>{label}</legend>
      {[{ value: '', label: 'All' }, ...options].map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} className={value === o.value ? 'is-active' : ''} onClick={() => onPick(o.value)}>
          <span>{o.label}</span>{o.count !== undefined && <em>{o.count}</em>}
        </button>
      ))}
    </fieldset>
  )
}

export default function Tyres({ query }) {
  const vehicle = query.vehicle || ''
  const brand = query.brand || ''
  const rim = query.rim || ''
  const q = query.q || ''
  const v = vehicle ? vehicleBySlug(vehicle) : null
  const b = brand ? brandBySlug(brand) : null

  const setQ = (patch) => {
    const p = new URLSearchParams({ vehicle, brand, rim, q, ...patch })
    ;[...p.keys()].forEach((k) => !p.get(k) && p.delete(k))
    const s = p.toString()
    navigate(`/tyres${s ? `?${s}` : ''}`, { replace: true })
  }

  const match = (r, skip) =>
    (skip === 'vehicle' || !vehicle || r.vehicle === vehicle) &&
    (skip === 'brand' || !brand || r.brand === brand) &&
    (skip === 'rim' || !rim || r.sizes.some((s) => String(rimOf(s)) === rim))
  const found = useMemo(() => searchTyres(RANGE, q), [q])
  const count = (skip, test) => found.filter((r) => match(r, skip) && test(r)).length
  const list = found.filter((r) => match(r))
  const models = useMemo(() => searchModels(q).slice(0, 8), [q])
  const active = [
    v && { k: 'vehicle', label: v.name },
    b && { k: 'brand', label: b.name },
    rim && { k: 'rim', label: `${rim} inch rim` },
    q && { k: 'q', label: `"${q}"` },
  ].filter(Boolean)
  const title = b ? (v ? `${b.name} ${v.plural.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())}` : `${b.name} tyres`) : v ? v.plural : 'All tyres'

  return (
    <>
      <PageHead title={title} text="Choose your vehicle, brand or rim size. Call us for today's price." crumbs={v || b ? [{ label: 'All tyres', to: '/tyres' }, { label: title }] : [{ label: 'All tyres' }]} />
      <section className="section section--first">
        <div className="container catalog">
          <details className="catalog__side" open={(typeof window !== 'undefined' && window.innerWidth > 960) || undefined}>
            <summary><Icon name="filter" size={18} /> Filters{active.length ? ` (${active.length})` : ''}</summary>
            <Filter label="Vehicle" value={vehicle} onPick={(x) => setQ({ vehicle: x })} options={VEHICLES.map((x) => ({ value: x.slug, label: x.name, count: count('vehicle', (r) => r.vehicle === x.slug) }))} />
            <Filter label="Brand" value={brand} onPick={(x) => setQ({ brand: x })} options={BRANDS.map((x) => ({ value: x.slug, label: x.name, count: count('brand', (r) => r.brand === x.slug) }))} />
            <Select label="Rim size" value={rim} options={[{ value: '', label: 'All rim sizes' }, ...RIMS.map((x) => ({ value: String(x), label: `${x} inch` }))]} onChange={(x) => setQ({ rim: x })} />
          </details>

          <div className="catalog__main">
            <label className="search">
              <Icon name="search" size={18} />
              <input value={q} onChange={(e) => setQ({ q: e.target.value })} placeholder="Search car, tyre size or brand" aria-label="Search tyres" />
            </label>
            {models.length > 0 && (
              <div className="model-hits">
                <h2>Vehicles that match "{q}"</h2>
                <div className="grid grid--models">{models.map(({ make, model }) => <ModelCard key={model.id} make={make} model={model} />)}</div>
              </div>
            )}
            <div className="catalog__bar">
              <p className="results-count" role="status">{list.length} {list.length === 1 ? 'tyre' : 'tyres'} found</p>
              {active.map((a) => <button key={a.k} type="button" className="tag-x" onClick={() => setQ({ [a.k]: '' })} aria-label={`Remove filter ${a.label}`}>{a.label} <Icon name="close" size={14} /></button>)}
            </div>
            {list.length ? (
              <TyreGroups list={list} by={vehicle ? 'brand' : 'vehicle'} limit={rim || q || (vehicle && brand) ? undefined : vehicle ? 12 : 8} query={{ ...(vehicle && { vehicle }), ...(brand && { brand }) }} />
            ) : (
              <div className="empty">
                <h3>{models.length ? 'Choose your vehicle above to see its tyres' : "Can't find your size?"}</h3>
                <p>Not every size is listed here. Send us your size on WhatsApp and we will check it for you.</p>
                <div className="actions">
                  <a className="btn btn--primary" href={waLink(`Assalam o Alaikum SK Ellahi, do you have this tyre? ${q}`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> Ask on WhatsApp</a>
                  <button className="btn btn--line" onClick={() => navigate('/tyres')}>Clear filters</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
