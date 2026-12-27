import { useState } from 'react'
import { Link } from '../router.jsx'
import { RANGE, brandBySlug, vehicleBySlug, waLink } from '../data/site.js'
import { sizeKey, vehiclesForTyre } from '../data/vehicles.js'
import { PRODUCT } from '../data/images.js'
import { addItem } from '../data/list.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { BrandMark, Crumbs, SectionHead } from '../components/ui.jsx'
import { CallButton, ModelCard, TyreCard } from '../components/shop.jsx'

export function Qty({ value, onChange, label }) {
  return (
    <div className="qty" role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} aria-label="One less"><Icon name="minus" size={16} /></button>
      <output>{value}</output>
      <button type="button" onClick={() => onChange(Math.min(999, value + 1))} aria-label="One more"><Icon name="plus" size={16} /></button>
    </div>
  )
}

export default function Tyre({ id, query }) {
  const item = RANGE.find((r) => r.id === id)
  const b = brandBySlug(item.brand)
  const v = vehicleBySlug(item.vehicle)
  const [size, setSize] = useState(() => item.sizes.find((s) => query.size && sizeKey(s) === sizeKey(query.size)) || item.sizes[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const fits = vehiclesForTyre(item)
  const related = [
    ...RANGE.filter((r) => r !== item && r.vehicle === item.vehicle),
    ...RANGE.filter((r) => r.vehicle !== item.vehicle && r.brand === item.brand),
  ].slice(0, 4)
  const add = () => { addItem(item.id, size, qty); setAdded(true) }

  return (
    <>
      <section className="container">
        <Crumbs items={[{ label: v.plural, to: `/tyres?vehicle=${v.slug}` }, { label: `${b.name} ${item.title}` }]} />
        <div className="product">
          <div className="product__img"><img src={PRODUCT[item.id]} alt={`${b.name} ${item.title} tyre`} /></div>
          <div>
            <Link to={`/brands/${b.slug}`} className="product__brand" aria-label={`${b.name} tyres`}><BrandMark brand={b} /></Link>
            <h1>{b.name} {item.title}</h1>
            <p>{v.plural} · {item.type}</p>

            <h2 className="label">Choose your size</h2>
            <div className="chips" role="radiogroup" aria-label="Tyre size">
              {item.sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={s === size} className={`chip ${s === size ? 'is-active' : ''}`} onClick={() => { setSize(s); setAdded(false) }}>{s}</button>)}
            </div>

            <div className="price"><span>Price</span><strong>Call for price</strong></div>
            <div className="actions">
              <CallButton />
              <a className="btn btn--line" href={waLink(`Assalam o Alaikum SK Ellahi, I want a price for ${qty} x ${b.name} ${item.title}, size ${size}.`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
            </div>
            <div className="actions">
              <Qty value={qty} onChange={(n) => { setQty(n); setAdded(false) }} label="Number of tyres" />
              <button type="button" className="btn btn--line" onClick={add}><Icon name={added ? 'check' : 'list'} size={18} /> {added ? 'Added' : 'Add to my list'}</button>
            </div>
            <p role="status">{added && <>{qty} x {size} is in your list. <Link to="/list" className="link">See my list</Link></>}</p>

            <table className="spec">
              <tbody>
                <tr><th scope="row">Brand</th><td>{b.name}</td></tr>
                <tr><th scope="row">Best for</th><td>{item.use}</td></tr>
                <tr><th scope="row">Warranty</th><td>{b.authorised ? 'Company warranty' : 'Ask us when you call'}</td></tr>
              </tbody>
            </table>
            {item.title.includes('·') && <p className="small">These patterns come in different sizes. Tell us which one you want when you call.</p>}
          </div>
        </div>
      </section>
      {fits.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <SectionHead title="Vehicles that use these sizes" text="Please check the size on your old tyre before you buy." />
            <div className="grid grid--models">{fits.slice(0, 8).map(({ make, model }) => <ModelCard key={model.id} make={make} model={model} />)}</div>
          </div>
        </section>
      )}
      <section className="section">
        <div className="container">
          <SectionHead title="Similar tyres" to={`/tyres?vehicle=${v.slug}`} />
          <div className="grid grid--tyres">{related.map((r) => <TyreCard key={r.id} item={r} />)}</div>
        </div>
      </section>
    </>
  )
}
