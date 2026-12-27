import { CREDITS } from '../data/credits.js'
import { modelById, fullName } from '../data/vehicles.js'
import { PageHead } from '../components/ui.jsx'

export default function Credits() {
  return (
    <>
      <PageHead title="Photo credits" text="These vehicle photos are from Wikimedia Commons. We cropped them and removed the background. The edited photos are shared under the same licences." crumbs={[{ label: 'Photo credits' }]} />
      <section className="section section--first">
        <div className="container">
          <ul className="credits">
            {CREDITS.map((c) => {
              const m = modelById(c.id)
              return <li key={c.id}><b>{m ? fullName(m.make, m.model) : c.name || c.id}</b>: <a href={c.source} target="_blank" rel="noreferrer">{c.title}</a> by {c.by}, {c.licenseUrl ? <a href={c.licenseUrl} target="_blank" rel="noreferrer">{c.license}</a> : c.license}</li>
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
