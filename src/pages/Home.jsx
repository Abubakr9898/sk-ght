import { useEffect, useState } from 'react'
import { Link } from '../router.jsx'
import { BRANDS, POSTS, RANGE, VEHICLES, WHY, brandBySlug } from '../data/site.js'
import { BRAND_IMG, HERO, HERO_BLUR, PRODUCT, TYPE_IMG } from '../data/images.js'
import { fullName, makesOf, mixBrands, modelById, tyresForSize } from '../data/vehicles.js'
import Icon from '../components/Icon.jsx'
import { BrandMark, CtaBand, SectionHead, TEL } from '../components/ui.jsx'
import { BrandTile, CallButton, MakeTile, ModelCard, TyreCard, TyreFinder, VehiclePhoto } from '../components/shop.jsx'
import { SliderNav, useSlider } from '../components/Slider.jsx'
import { PostCard } from './Blog.jsx'

const POPULAR_CARS = ['toyota-corolla', 'suzuki-alto', 'honda-civic', 'suzuki-mehran', 'honda-city', 'suzuki-cultus', 'kia-sportage', 'toyota-fortuner'].map(modelById)
const WHY_ICONS = ['shield', 'wholesale', 'car', 'check']

// Each slide's words must match its photo.
const SLIDES = [
  { id: 'haval', side: true, img: HERO.haval, small: HERO.havalMobile, blur: 'haval-h6', title: 'Tyres for Haval H6 and Jolion', text: 'Choose your Haval to see its tyre size and call us for the price.', to: '/vehicles/haval', cta: 'See Haval tyres' },
  { id: 'civic', img: HERO.civic, small: HERO.civicMobile, blur: 'civic', title: 'Tyres for every car', text: 'Mehran, Alto, City, Civic, Corolla and more. Choose your car to see its tyre size.', to: '/vehicles?kind=car', cta: 'Shop by car' },
  { id: 'corolla', img: HERO.corolla, small: HERO.corollaMobile, blur: 'corolla', title: 'Right size for your Corolla', text: 'See the tyre size and the tyres that fit your Toyota Corolla.', to: '/vehicles/toyota/corolla', cta: 'See Corolla tyres' },
  { id: 'fortuner', side: true, img: HERO.fortuner, small: HERO.fortunerMobile, blur: 'fortuner', title: 'Tyres for Fortuner and SUVs', text: 'Fortuner, Prado, Sportage, Tucson and more. Choose a tyre made for big cars.', to: '/tyres?vehicle=suv', cta: 'See SUV tyres' },
  { id: 'hilux', side: true, img: HERO.hilux, small: HERO.hiluxMobile, blur: 'hilux-rocco', title: 'Tyres for Hilux and pickups', text: 'Strong tyres for the city and rough roads. See the size for your Hilux.', to: '/vehicles/toyota/hilux-revo', cta: 'See Hilux tyres' },
  { id: 'mg', side: true, img: HERO.mg, small: HERO.mgMobile, blur: 'mg-hs', title: 'Tyres for MG HS, ZS and more', text: 'Choose your MG to see its tyre size and call us for the price.', to: '/vehicles/mg', cta: 'See MG tyres' },
]

function Hero() {
  const slider = useSlider(SLIDES.length, 4500)
  const { at, setWaiting } = slider
  // Load the first photo with the page, then the next one as soon as the current one is in.
  // The slider moves on only when the next photo is ready, so nobody sees an empty slide.
  const [done, setDone] = useState([])
  const finish = (i) => setDone((d) => (d.includes(i) ? d : [...d, i]))
  const wanted = (i) => i === at || done.includes(i) || (done.includes(at) && i === (at + 1) % SLIDES.length)
  const nextReady = done.includes((at + 1) % SLIDES.length)
  useEffect(() => setWaiting(!nextReady), [nextReady, setWaiting])
  return (
    <>
      <section className="hero" aria-roledescription="carousel" aria-label="Tyres for every vehicle" {...slider.bind}>
        <div className="hero__slides">
          {SLIDES.map((s, i) => (
            <div key={s.id} className={`hero__slide hero__slide--${s.id} ${s.side ? 'hero__slide--side' : ''} ${i === slider.at ? 'is-active' : ''}`} aria-hidden={i !== slider.at}>
              <picture style={{ backgroundImage: `url(${HERO_BLUR[s.blur]})` }}>
                {wanted(i) && <>
                  {s.small && <source media="(max-width: 760px)" srcSet={s.small} />}
                  <img src={s.img} alt="" fetchPriority="high" ref={(el) => { if (el?.complete && el.naturalWidth) finish(i) }} onLoad={() => finish(i)} onError={() => finish(i)} />
                </>}
              </picture>
              <div className="container hero__text">
                <h2>{s.title}</h2>
                <p>{s.text}</p>
                <div className="actions">
                  <Link to={s.to} className="btn btn--primary">{s.cta} <Icon name="arrow" size={18} /></Link>
                  <a href={TEL} className="btn btn--glass"><Icon name="phone" size={18} /> Call for price</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="container hero__nav"><SliderNav slider={slider} labels={SLIDES.map((s) => s.title)} /></div>
      </section>
      <section className="container finder-wrap">
        <h1>Find the right tyres for your car</h1>
        <TyreFinder />
      </section>
    </>
  )
}

const FEATURED = [['gtr-thunder-max', 'toyota-corolla'], ['michelin-primacy-5', 'honda-civic'], ['yokohama-ae61', 'kia-sportage'], ['dunlop-lm705', 'suzuki-swift'], ['yokohama-es32', 'suzuki-cultus'], ['continental-lx2', 'toyota-fortuner']]
  .map(([id, car]) => ({ item: RANGE.find((r) => r.id === id), ...modelById(car) }))

// One tyre at a time, big, with a car it fits.
function FeaturedTyres() {
  const slider = useSlider(FEATURED.length, 5000)
  return (
    <section className="section section--soft">
      <div className="container">
        <SectionHead title="Featured tyres" text="Good picks for popular cars." />
        <div className="featured" aria-roledescription="carousel" aria-label="Featured tyres" {...slider.bind}>
          <div className="featured__slides">
            {FEATURED.map(({ item, make, model }, i) => {
              const b = brandBySlug(item.brand)
              const size = model.sizes.map((s) => s.size).find((s) => tyresForSize(s, model.vehicle).includes(item))
              return (
                <div key={item.id} className={`featured__slide ${i === slider.at ? 'is-active' : i === slider.from ? 'is-leaving' : ''}`} style={{ '--dir': slider.dir }} aria-hidden={i !== slider.at}>
                  <Link to={`/tyre/${item.id}`} className="featured__tyre" tabIndex={-1} aria-label={`${b.name} ${item.title}`}><img src={PRODUCT[item.id]} alt="" /></Link>
                  <div className="featured__text">
                    <BrandMark brand={b} />
                    <h3>{item.title}</h3>
                    <p>{item.use}. {item.sizes.length > 1 ? `Comes in ${item.sizes.length} sizes.` : `Size ${item.sizes[0]}.`}</p>
                    <div className="actions">
                      <CallButton />
                      <Link to={`/tyre/${item.id}?size=${encodeURIComponent(size)}`} className="btn btn--line">See details</Link>
                    </div>
                  </div>
                  <Link to={`/vehicles/${make.slug}/${model.slug}`} className="featured__car">
                    <VehiclePhoto model={model} />
                    <span>Fits <b>{fullName(make, model)}</b><br />Size {size}</span>
                  </Link>
                </div>
              )
            })}
          </div>
          <SliderNav slider={slider} labels={FEATURED.map((f) => f.item.title)} />
        </div>
      </div>
    </section>
  )
}

function PopularTyres() {
  const [tab, setTab] = useState('car')
  const mixed = mixBrands(RANGE.filter((r) => r.vehicle === tab)).slice(0, 8)
  return (
    <section className="section">
      <div className="container">
        <SectionHead title="Popular tyres" to={`/tyres?vehicle=${tab}`} />
        <div className="chips">
          {VEHICLES.map((v) => <button key={v.slug} type="button" aria-pressed={tab === v.slug} className={`chip ${tab === v.slug ? 'is-active' : ''}`} onClick={() => setTab(v.slug)}>{v.name}</button>)}
        </div>
        <div className="grid grid--tyres">{mixed.map((r) => <TyreCard key={r.id} item={r} />)}</div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section">
        <div className="container">
          <SectionHead title="Shop by car company" text="Choose your company, then your car." to="/vehicles?kind=car" more="See all cars" />
          <div className="grid grid--makes">
            {makesOf('car').slice(0, 14).map((m) => <MakeTile key={m.slug} make={m} />)}
            <Link to="/vehicles?kind=car" className="make-tile make-tile--ask"><Icon name="car" size={30} /><strong>All {makesOf('car').length} companies</strong><span>Jetour, Peugeot, Isuzu and more</span></Link>
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="Popular cars" text="Tap your car to see its tyre size and tyres." />
          <div className="grid grid--models">{POPULAR_CARS.map(({ make, model }) => <ModelCard key={model.id} make={make} model={model} />)}</div>
        </div>
      </section>
      <FeaturedTyres />
      <PopularTyres />
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="Shop by tyre brand" to="/brands" more="All brands" />
          <div className="grid grid--brands">{BRANDS.map((b) => <BrandTile key={b.slug} brand={b} img={BRAND_IMG[b.slug]} />)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Bikes, trucks and tractors" text="We have tyres for other vehicles too." />
          <div className="grid grid--types">
            {VEHICLES.filter((v) => TYPE_IMG[v.slug]).map((v) => (
              <Link key={v.slug} to={`/tyres?vehicle=${v.slug}`} className="type-tile"><img src={TYPE_IMG[v.slug]} alt="" loading="lazy" decoding="async" /><strong>{v.plural}</strong></Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead title="Why buy from SK Ellahi?" />
          <div className="grid grid--why">{WHY.map((w, i) => <div key={w.title} className="info"><Icon name={WHY_ICONS[i]} size={28} /><h3>{w.title}</h3><p>{w.text}</p></div>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead title="Tyre tips" to="/blog" />
          <div className="grid grid--posts">{POSTS.slice(1, 4).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
