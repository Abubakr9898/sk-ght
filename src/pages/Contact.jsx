import { useState } from 'react'
import { BRANDS, FAQ, SITE, VEHICLES, waLink } from '../data/site.js'
import { IMG } from '../data/images.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import { PageHero, SectionHead } from '../components/ui.jsx'

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {FAQ.map((f, i) => (
        <div key={f.q} className={`faq__item ${open === i ? 'is-open' : ''}`} data-reveal style={{ '--delay': `${i * 0.05}s` }}>
          <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{f.q}</span>
            <Icon name="plus" size={20} />
          </button>
          <div className="faq__a"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', vehicle: '', brand: '', size: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No backend: the form builds a WhatsApp message and opens the chat.
  const submit = (e) => {
    e.preventDefault()
    const lines = [
      `Hi SK Ellahi, I'd like a tyre quote.`,
      `Name: ${form.name}`,
      form.phone && `Phone: ${form.phone}`,
      form.vehicle && `Vehicle: ${VEHICLES.find((v) => v.slug === form.vehicle)?.name}`,
      form.brand && `Brand: ${BRANDS.find((b) => b.slug === form.brand)?.name}`,
      form.size && `Tyre size: ${form.size}`,
      form.message && `Message: ${form.message}`,
    ].filter(Boolean)
    window.open(waLink(lines.join('\n')), '_blank', 'noopener')
  }

  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let's get you <span className="accent">rolling</span></>} text="Send your tyre size or vehicle model and we'll reply with options and prices, usually within minutes." crumbs={[{ label: 'Contact' }]} image={IMG.tractorPlough} />
      <section className="section section--tight">
        <div className="container contact">
          <div className="contact__info">
            <a className="contact-card contact-card--wa" href={waLink('Hi SK Ellahi, I need a tyre quote.')} target="_blank" rel="noreferrer" data-reveal>
              <span className="contact-card__icon"><WhatsAppIcon size={26} /></span>
              <div><strong>WhatsApp</strong><span>Fastest reply — tap to chat</span></div>
              <Icon name="arrow" size={18} />
            </a>
            <a className="contact-card" href={`tel:${SITE.phone.replace(/\s/g, '')}`} data-reveal style={{ '--delay': '.05s' }}>
              <span className="contact-card__icon"><Icon name="phone" size={22} /></span>
              <div><strong>Call us</strong><span>{SITE.phone}</span></div>
            </a>
            <a className="contact-card" href={`mailto:${SITE.email}`} data-reveal style={{ '--delay': '.1s' }}>
              <span className="contact-card__icon"><Icon name="mail" size={22} /></span>
              <div><strong>Email</strong><span>{SITE.email}</span></div>
            </a>
            <a className="contact-card" href={SITE.mapLink} target="_blank" rel="noreferrer" data-reveal style={{ '--delay': '.15s' }}>
              <span className="contact-card__icon"><Icon name="pin" size={22} /></span>
              <div><strong>Visit the shop</strong><span>{SITE.address}</span></div>
            </a>
            <div className="hours" data-reveal style={{ '--delay': '.2s' }}>
              <h4><Icon name="clock" size={18} /> Opening hours</h4>
              {SITE.hours.map((h) => (
                <div key={h.day}><span>{h.day}</span><b>{h.time}</b></div>
              ))}
            </div>
          </div>

          <form className="quote-form" onSubmit={submit} data-reveal style={{ '--delay': '.1s' }}>
            <h2 className="h3">Request a quote</h2>
            <p className="muted">Fill this in and it opens WhatsApp with your details ready to send.</p>
            <div className="form-grid">
              <label className="field"><span>Your name *</span><input required value={form.name} onChange={set('name')} placeholder="Full name" /></label>
              <label className="field"><span>Phone</span><input value={form.phone} onChange={set('phone')} placeholder="03XX XXXXXXX" /></label>
              <label className="field"><span>Vehicle</span>
                <select value={form.vehicle} onChange={set('vehicle')}>
                  <option value="">Select vehicle</option>
                  {VEHICLES.map((v) => <option key={v.slug} value={v.slug}>{v.name}</option>)}
                </select>
              </label>
              <label className="field"><span>Preferred brand</span>
                <select value={form.brand} onChange={set('brand')}>
                  <option value="">No preference</option>
                  {BRANDS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
                </select>
              </label>
              <label className="field field--full"><span>Tyre size</span><input value={form.size} onChange={set('size')} placeholder="e.g. 185/65 R15 or 2.75-17" /></label>
              <label className="field field--full"><span>Message</span><textarea rows="4" value={form.message} onChange={set('message')} placeholder="Car model, quantity, anything else…" /></label>
            </div>
            <button type="submit" className="btn btn--primary btn--block"><WhatsAppIcon size={18} /> <span>Send on WhatsApp</span></button>
          </form>
        </div>
      </section>

      <section className="section">
        <div className="container map-block" data-reveal>
          <div className="map-block__art" aria-hidden="true">
            <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
              <path d="M-20 220 C 120 180, 200 260, 320 200 S 520 120, 640 160" stroke="#2a2a30" strokeWidth="28" fill="none" />
              <path d="M-20 220 C 120 180, 200 260, 320 200 S 520 120, 640 160" stroke="#ffb81c" strokeWidth="2" strokeDasharray="14 12" fill="none" className="map-dash" />
              <path d="M180 -20 C 220 80, 160 160, 260 320" stroke="#2a2a30" strokeWidth="20" fill="none" />
              <path d="M420 -20 C 380 100, 460 200, 400 320" stroke="#232328" strokeWidth="14" fill="none" />
            </svg>
            <span className="map-pin"><Icon name="pin" size={30} /></span>
          </div>
          <div className="map-block__copy">
            <span className="eyebrow">Find us</span>
            <h3 className="h3">{SITE.name}</h3>
            <p>{SITE.address}</p>
            <a className="btn btn--primary btn--sm" href={SITE.mapLink} target="_blank" rel="noreferrer"><span>Open in Google Maps</span><Icon name="arrow" size={16} /></a>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container faq-wrap">
          <SectionHead eyebrow="FAQ" title="Questions we hear a lot" text="Can't find your answer? Message us on WhatsApp, we're happy to help." />
          <Faq />
        </div>
      </section>
    </>
  )
}
