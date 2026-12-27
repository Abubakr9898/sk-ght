import { useState } from 'react'
import { BRANDS, FAQ, SITE, VEHICLES, waLink } from '../data/site.js'
import Icon, { WhatsAppIcon } from '../components/Icon.jsx'
import Select from '../components/Select.jsx'
import { PageHead, SectionHead, TEL } from '../components/ui.jsx'

function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {FAQ.map((f, i) => (
        <div key={f.q} className={`faq__item ${open === i ? 'is-open' : ''}`} style={{ '--delay': `${i * 0.05}s` }}>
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
      `Assalam o Alaikum SK Ellahi, I need a tyre price.`,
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
      <PageHead title="Contact us" text="Call, send a WhatsApp message or visit our shop." crumbs={[{ label: 'Contact' }]} />
      <section className="section section--first">
        <div className="container contact">
          <div className="contact__info">
            <a className="contact-card contact-card--wa" href={waLink('Assalam o Alaikum SK Ellahi, I need a tyre price.')} target="_blank" rel="noreferrer">
              <span className="contact-card__icon"><WhatsAppIcon size={26} /></span>
              <div><strong>WhatsApp</strong><span>Tap to chat with us</span></div>
              <Icon name="arrow" size={18} />
            </a>
            <a className="contact-card" href={TEL}>
              <span className="contact-card__icon"><Icon name="phone" size={22} /></span>
              <div><strong>Call us</strong><span>{SITE.phone}</span><span>Talk to {SITE.owners.join(' or ')}</span></div>
            </a>
            {SITE.email && <a className="contact-card" href={`mailto:${SITE.email}`}>
              <span className="contact-card__icon"><Icon name="mail" size={22} /></span>
              <div><strong>Email</strong><span>{SITE.email}</span></div>
            </a>}
            {SITE.address
              ? <a className="contact-card" href={SITE.mapLink} target="_blank" rel="noreferrer"><span className="contact-card__icon"><Icon name="pin" size={22} /></span><div><strong>Visit the shop</strong><span>{SITE.address}</span></div></a>
              : <a className="contact-card" href={TEL}><span className="contact-card__icon"><Icon name="pin" size={22} /></span><div><strong>Visit the shop</strong><span>Call us and we will send you the location</span></div></a>}
            <div className="hours">
              <h3><Icon name="clock" size={18} /> Shop timings</h3>
              {SITE.hours.map((h) => (
                <div key={h.day}><span>{h.day}</span><b>{h.time}</b></div>
              ))}
            </div>
          </div>

          <form className="quote-form" onSubmit={submit}>
            <h2>Ask for a price</h2>
            <p>Fill in the form and press the button. WhatsApp will open with your message ready to send.</p>
            <div className="form-grid">
              <label className="field"><span>Your name *</span><input required value={form.name} onChange={set('name')} placeholder="Full name" /></label>
              <label className="field"><span>Phone</span><input value={form.phone} onChange={set('phone')} placeholder="03XX XXXXXXX" /></label>
              <Select label="Vehicle" value={form.vehicle} placeholder="Choose vehicle" options={VEHICLES.map((v) => ({ value: v.slug, label: v.name }))} onChange={(v) => setForm({ ...form, vehicle: v })} />
              <Select label="Brand" value={form.brand} options={[{ value: '', label: 'Any brand' }, ...BRANDS.map((b) => ({ value: b.slug, label: b.name }))]} onChange={(v) => setForm({ ...form, brand: v })} />
              <label className="field field--full"><span>Tyre size</span><input value={form.size} onChange={set('size')} placeholder="e.g. 185/65 R15" /></label>
              <label className="field field--full"><span>Message</span><textarea rows="4" value={form.message} onChange={set('message')} placeholder="Vehicle model, how many tyres, or any question" /></label>
            </div>
            <button type="submit" className="btn btn--primary"><WhatsAppIcon size={18} /> Send on WhatsApp</button>
          </form>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container faq-wrap">
          <SectionHead title="Common questions" text="Have another question? Call us or send a message on WhatsApp." />
          <Faq />
        </div>
      </section>
    </>
  )
}
