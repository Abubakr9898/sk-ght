import { Link } from '../router.jsx'
import { RANGE, brandBySlug, waLink } from '../data/site.js'
import { PRODUCT } from '../data/images.js'
import { clearList, removeItem, setQty, useList } from '../data/list.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { PageHead } from '../components/ui.jsx'
import { CallButton } from '../components/shop.jsx'
import { Qty } from './Tyre.jsx'

export default function List() {
  const rows = useList()
    .map((x) => ({ ...x, item: RANGE.find((r) => r.id === x.id) }))
    .filter((x) => x.item)
  const name = (r) => `${brandBySlug(r.item.brand).name} ${r.item.title}`
  const message = ['Assalam o Alaikum SK Ellahi, I want a price for these tyres:', ...rows.map((r, i) => `${i + 1}. ${name(r)}, size ${r.size}, qty ${r.qty}`)].join('\n')

  return (
    <>
      <PageHead title="My list" crumbs={[{ label: 'My list' }]} />
      <section className="section section--first"><div className="container">
        {rows.length ? (
          <div className="list-grid">
            <ul className="list-rows">
              {rows.map((r) => (
                <li key={r.id + r.size}>
                  <Link to={`/tyre/${r.id}?size=${encodeURIComponent(r.size)}`} className="list-rows__img"><img src={PRODUCT[r.id]} alt="" /></Link>
                  <div className="list-rows__name">
                    <Link to={`/tyre/${r.id}?size=${encodeURIComponent(r.size)}`}>{name(r)}</Link>
                    <span>Size {r.size}</span>
                  </div>
                  <Qty value={r.qty} onChange={(n) => setQty(r.id, r.size, n)} label={`Number of ${name(r)} tyres`} />
                  <button type="button" className="icon-btn" onClick={() => removeItem(r.id, r.size)} aria-label={`Remove ${name(r)} ${r.size}`}><Icon name="close" size={18} /></button>
                </li>
              ))}
            </ul>
            <aside className="list-side">
              <h2>Get your prices</h2>
              <p>Send this list on WhatsApp or call us. We will tell you the price and stock for each tyre.</p>
              <a className="btn btn--primary" href={waLink(message)} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> Send list on WhatsApp</a>
              <CallButton className="btn--line" />
              <button type="button" className="link" onClick={clearList}>Clear list</button>
            </aside>
          </div>
        ) : (
          <div className="empty">
            <h3>Your list is empty</h3>
            <p>Add the tyres you want and send them to us in one message to get the prices.</p>
            <Link to="/tyres" className="btn btn--primary">See all tyres</Link>
          </div>
        )}
      </div></section>
    </>
  )
}
