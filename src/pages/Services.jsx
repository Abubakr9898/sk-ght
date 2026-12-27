import { SERVICES, STEPS, waLink } from '../data/site.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { CtaBand, PageHead, SectionHead } from '../components/ui.jsx'

export default function Services() {
  return (
    <>
      <PageHead title="Our services" text="Retail and wholesale tyres. Buy one tyre for your car or a full order for your shop." crumbs={[{ label: 'Services' }]} />
      <section className="section section--first">
        <div className="container">
          <div className="grid grid--cards">{SERVICES.map((s) => <div key={s.title} className="info"><Icon name={s.icon} size={28} /><h3>{s.title}</h3><p>{s.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="How to buy" />
          <ol className="grid grid--cards steps">{STEPS.map((s, i) => <li key={s.n} className="info"><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <h2>Wholesale tyre rates</h2>
          <p>Do you have a tyre shop, workshop, transport business or farm? Send us your sizes and quantity and we will give you our best rate.</p>
          <a className="btn btn--primary" href={waLink('Assalam o Alaikum SK Ellahi, I want wholesale rates. My sizes and quantity: ')} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> Get wholesale rates</a>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
