import { BRANDS, STATS, WHY, SITE } from '../data/site.js'
import { IMG } from '../data/images.js'
import Icon from '../components/Icon.jsx'
import { Counter, CtaBand, Marquee, PageHero, Photo, SectionHead } from '../components/ui.jsx'
import { Link } from '../router.jsx'

const VALUES = [
  { icon: 'shield', title: 'Safety first', text: 'Tyres keep families safe. We never sell a tyre we would not put on our own vehicles.' },
  { icon: 'check', title: 'Honesty always', text: 'Clear prices, real advice and no pressure. If you do not need new tyres, we will tell you.' },
  { icon: 'clock', title: 'Respect your time', text: 'Popular sizes always in stock and quick answers on WhatsApp, so you get the right tyre without the wait.' },
]

export default function About() {
  return (
    <>
      <PageHero eyebrow="About us" title={<>Gujrat's home of <span className="accent">genuine tyres</span></>} text={`${SITE.name} helps drivers and riders across Gujrat find the right tyre at a fair price, as an authorised dealer of Servis, GTR and Panther, with honest service.`} crumbs={[{ label: 'About' }]} image={IMG.stackGarage} />

      <section className="section">
        <div className="container about-intro">
          <div className="about-intro__visual" data-reveal>
            <Photo src={IMG.tractorRear} alt="Tractor on deep-lug rear tyres in a field" className="about-intro__frame" />
            <div className="about-intro__tag">
              <strong>SK-GTH</strong>
              <span>Gujrat · Pakistan</span>
            </div>
          </div>
          <div data-reveal style={{ '--delay': '.1s' }}>
            <span className="eyebrow">Our story</span>
            <h2 className="h2">Built on trust, one tyre at a time</h2>
            <p className="lead">
              SK Ellahi Tyre Shop started with a simple promise: give every customer genuine tyres, honest advice and a fair price. That promise
              is why people across Gujrat keep coming back, and why they send their friends and family to us too.
            </p>
            <p>
              Today we are an authorised dealer for Servis, GTR and Panther. That means every tyre we sell comes straight from the brand, with
              full warranty and the right paperwork. Whether you farm with a tractor, ride a motorcycle to work, drive a family car, run a rickshaw or
              manage a fleet of pickups, we have the right tyre and the know-how to match it properly.
            </p>
            <div className="about-brands">
              {BRANDS.map((b) => (
                <Link key={b.slug} to={`/brands/${b.slug}`} style={{ '--c': b.color }}>{b.name}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container stats__grid">
          {STATS.map((s, i) => (
            <div key={s.label} className="stat" data-reveal style={{ '--delay': `${i * 0.08}s` }}>
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="What we stand for" title="Our values" center />
          <div className="values">
            {VALUES.map((v, i) => (
              <div key={v.title} className="value" data-reveal style={{ '--delay': `${i * 0.1}s` }}>
                <span className="value__icon"><Icon name={v.icon} size={30} /></span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee items={['Genuine stock', 'Honest advice', 'Fair prices', 'Tractor tyres', 'Servis', 'GTR', 'Panther']} />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="The SK Ellahi difference" title="Why customers choose us" />
          <div className="service-grid">
            {WHY.map((w, i) => (
              <div key={w.title} className="service-card" data-reveal style={{ '--delay': `${i * 0.06}s` }}>
                <span className="why__num">0{i + 1}</span>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand image={IMG.tractorPlough} />
    </>
  )
}
