import { Link } from '../router.jsx'
import { waLink } from '../data/site.js'
import { KINDS, fullName, kindBySlug, makeBySlug, makeTitle, makesOf, mixBrands, modelTitle, shortName, tyresForSize } from '../data/vehicles.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { CtaBand, PageHead, SectionHead } from '../components/ui.jsx'
import { CallButton, MakeMark, MakeTile, ModelCard, TyreCard, VehiclePhoto } from '../components/shop.jsx'

export default function Vehicles({ query }) {
  const one = kindBySlug(query.kind)
  return (
    <>
      <PageHead title={one ? `Choose your ${one.one} company` : 'Choose your vehicle'} text={`Pick the company, then your ${one ? one.one : 'model'}. We will show you the tyre size and the tyres that fit.`} crumbs={[{ label: one ? one.name : 'Shop by vehicle' }]}>
        <div className="chips">
          <Link to="/vehicles" className={`chip ${!one ? 'is-active' : ''}`}>All</Link>
          {KINDS.map((k) => <Link key={k.slug} to={`/vehicles?kind=${k.slug}`} className={`chip ${one === k ? 'is-active' : ''}`}>{k.name}</Link>)}
        </div>
      </PageHead>
      {(one ? [one] : KINDS).map((k) => (
        <section key={k.slug} className="section section--first">
          <div className="container">
            {!one && <SectionHead title={k.name} />}
            <div className="grid grid--makes">{makesOf(k.slug).map((m) => <MakeTile key={m.slug} make={m} />)}</div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  )
}

const kindCrumb = (make) => ({ label: kindBySlug(make.kind).name, to: `/vehicles?kind=${make.kind}` })

export function MakePage({ slug }) {
  const make = makeBySlug(slug)
  const kind = kindBySlug(make.kind)
  return (
    <>
      <PageHead title={makeTitle(make)} text={`Choose your ${shortName(make)} ${kind.one} to see its tyre size.`} crumbs={[kindCrumb(make), { label: shortName(make) }]} />
      <section className="section section--first">
        <div className="container">
          <div className="grid grid--models">{make.models.map((m) => <ModelCard key={m.id} make={make} model={m} />)}</div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title={`Other ${kind.one} companies`} />
          <div className="make-links">
            {makesOf(make.kind).filter((m) => m !== make).map((m) => <Link key={m.slug} to={`/vehicles/${m.slug}`} aria-label={makeTitle(m)}><MakeMark make={m} /></Link>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}

export function ModelPage({ slug, modelSlug }) {
  const make = makeBySlug(slug)
  const model = make.models.find((m) => m.slug === modelSlug)
  const name = fullName(make, model)
  const others = make.models.filter((m) => m !== model)
  return (
    <>
      <PageHead title={modelTitle(make, model)} crumbs={[kindCrumb(make), { label: shortName(make), to: `/vehicles/${make.slug}` }, { label: model.name }]} />
      <section className="section section--first">
        <div className="container">
          <div className="model-top">
            <VehiclePhoto model={model} />
            <div>
              <h2>{name} tyre size</h2>
              <ul className="size-list">{model.sizes.map((s) => <li key={s.size + s.pos}>{s.pos && <span>{s.pos}</span>}<b>{s.size}</b></li>)}</ul>
              <p>The size can change with the year and variant. Please check the number on the side of your old tyre before you buy.</p>
              <div className="actions">
                <CallButton />
                <a className="btn btn--line" href={waLink(`Assalam o Alaikum SK Ellahi, I need tyres for ${name}.`)} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
              </div>
            </div>
          </div>
          {model.sizes.map((s) => {
            const tyres = mixBrands(tyresForSize(s.size, model.vehicle, s.pos))
            return (
              <div key={s.size + s.pos} className="size-block">
                <h2>{s.pos ? `${s.pos} tyres in ${s.size}` : `Tyres in ${s.size}`}</h2>
                {tyres.length
                  ? <div className="grid grid--tyres">{tyres.map((r) => <TyreCard key={r.id} item={r} size={s.size} />)}</div>
                  : <p className="note"><Icon name="phone" size={20} /> <span>This size is not in our online list. Call us and we will check which tyres we can get for you.</span></p>}
              </div>
            )
          })}
        </div>
      </section>
      {others.length > 0 && (
        <section className="section section--soft">
          <div className="container">
            <SectionHead title={`Other ${shortName(make)} ${kindBySlug(make.kind).one}s`} to={`/vehicles/${make.slug}`} />
            <div className="grid grid--models">{others.slice(0, 4).map((m) => <ModelCard key={m.id} make={make} model={m} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  )
}
