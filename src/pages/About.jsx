import { SITE, WHY } from '../data/site.js'
import { IMG } from '../data/images.js'
import Icon from '../components/Icon.jsx'
import { CtaBand, PageHead, SectionHead } from '../components/ui.jsx'

export default function About() {
  return (
    <>
      <PageHead title="About us" crumbs={[{ label: 'About us' }]} />
      <section className="section section--first">
        <div className="container about">
          <div>
            <h2>Your trusted tyre shop</h2>
            <p>{SITE.name} is run by two brothers, {SITE.owners.join(' and ')}. We sell tyres for cars, SUVs, motorcycles, rickshaws, pickups, trucks, buses and tractors. Families, farmers, transporters and other tyre shops can all buy from us.</p>
            <p>We are an authorised dealer of three brands made here in Pakistan: Servis, GTR (the old General Tyre) and Panther. These tyres come with company warranty and a proper bill.</p>
            <p>If you are not sure what to buy, tell us your car and your budget and we will help you choose. If a cheaper tyre will do the job, we will say so.</p>
          </div>
          <img src={IMG.stackGarage} alt="Stacks of new tyres" loading="lazy" />
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="Why buy from us?" />
          <div className="grid grid--why">{WHY.map((w) => <div key={w.title} className="info"><Icon name="check" size={28} /><h3>{w.title}</h3><p>{w.text}</p></div>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
