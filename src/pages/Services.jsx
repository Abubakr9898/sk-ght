import { SERVICES, STEPS, waLink } from '../data/site.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { IMG } from '../data/images.js'
import { Button, CtaBand, PageHero, Photo, SectionHead } from '../components/ui.jsx'

export default function Services() {
  return (
    <>
      <PageHero eyebrow="What we offer" title={<>One trusted <span className="accent">tyre dealer</span></>} text="From tractor and farm tyres to cars, SUVs, motorcycles and trucks, we supply genuine Servis, GTR and Panther tyres at retail and wholesale prices in Gujrat." crumbs={[{ label: 'Services' }]} image={IMG.tractorSunset} />
      <section className="section">
        <div className="container">
          <div className="service-list">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="service-row" data-reveal style={{ '--delay': `${(i % 2) * 0.08}s` }}>
                <span className="service-row__n">0{i + 1}</span>
                <span className="service-card__icon"><Icon name={s.icon} size={30} /></span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <a href={waLink(`Hi SK Ellahi, I'm interested in: ${s.title}.`)} target="_blank" rel="noreferrer" className="service-row__go" aria-label={`Ask about ${s.title} on WhatsApp`}>
                  <Icon name="arrow" size={20} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt wholesale">
        <div className="container wholesale__inner">
          <div data-reveal>
            <span className="eyebrow">For businesses</span>
            <h2 className="h2">Wholesale &amp; dealer supply</h2>
            <p className="lead">Run a tyre shop, workshop, fleet or farm? Get dealer prices on Servis, GTR and Panther with reliable supply across the Gujrat area.</p>
            <ul className="ticks">
              <li><Icon name="check" size={18} strokeWidth={2.4} /> Bulk pricing on popular sizes</li>
              <li><Icon name="check" size={18} strokeWidth={2.4} /> Genuine stock with warranty paperwork</li>
              <li><Icon name="check" size={18} strokeWidth={2.4} /> Regular supply for fleets and resellers</li>
            </ul>
            <Button href={waLink('Hi SK Ellahi, I am interested in wholesale / dealer prices.')} icon={null}><WhatsAppIcon size={18} /> Ask for dealer rates</Button>
          </div>
          <div className="wholesale__stack" data-reveal style={{ '--delay': '.1s' }}>
            <Photo src={IMG.stackGarage} alt="Stacks of new tyres" />
            <Photo src={IMG.tractorTread} alt="Tractor tyre tread" />
            <Photo src={IMG.stackAlloy} alt="Tyres stacked with an alloy wheel" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How to buy" title="Simple from start to finish" center />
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
      <CtaBand image={IMG.tractorHay} />
    </>
  )
}
