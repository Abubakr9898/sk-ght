import { BRANDS, RANGE, brandBySlug, waLink } from '../data/site.js'
import { BRAND_IMG } from '../data/images.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { BrandMark, CtaBand, PageHead, SectionHead } from '../components/ui.jsx'
import { BrandTile, CallButton, SwitchRow, TyreGroups } from '../components/shop.jsx'

export default function Brands() {
  return (
    <>
      <PageHead title="Tyre brands" text="Choose a brand to see its tyres and sizes." crumbs={[{ label: 'Tyre brands' }]} />
      <section className="section section--first">
        <div className="container">
          <div className="grid grid--brands">{BRANDS.map((b) => <BrandTile key={b.slug} brand={b} img={BRAND_IMG[b.slug]} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function BrandDetail({ slug }) {
  const b = brandBySlug(slug)
  return (
    <>
      <PageHead title={`${b.name} tyres`} crumbs={[{ label: 'Tyre brands', to: '/brands' }, { label: b.name }]}>
        <SwitchRow label="Other brands" current={slug} items={BRANDS.map((x) => ({ slug: x.slug, name: x.name, to: `/brands/${x.slug}` }))} />
      </PageHead>
      <section className="section section--first">
        <div className="container">
          <div className="brand-top">
            <div className="brand-top__logo"><BrandMark brand={b} /></div>
            <div>
              {b.authorised && <span className="badge"><Icon name="shield" size={16} /> Authorised {b.name} dealer</span>}
              <p>{b.description}</p>
              <ul className="ticks">{b.highlights.map((h) => <li key={h}><Icon name="check" size={18} strokeWidth={2.4} /> {h}</li>)}</ul>
              <div className="actions">
                <CallButton />
                <a className="btn btn--line" href={waLink(`Assalam o Alaikum SK Ellahi, I want a price for ${b.name} tyres. My size is: `)} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
              </div>
            </div>
          </div>
          <SectionHead title={`All ${b.name} tyres`} />
          <TyreGroups list={RANGE.filter((r) => r.brand === slug)} by="vehicle" limit={12} query={{ brand: slug }} />
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="Other brands" to="/brands" />
          <div className="grid grid--brands">{BRANDS.filter((x) => x !== b).slice(0, 4).map((x) => <BrandTile key={x.slug} brand={x} img={BRAND_IMG[x.slug]} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
