// Shop by vehicle: makes, models and their common tyre sizes.
// Car sizes checked on pakwheels.com (Ravi, X70, MG3 and Omoda 7 on other tyre sites, because PakWheels looked wrong), Honda bikes on atlashonda.com.pk, other bikes on pakwheels.com and gari.pk, tractors in the Millat and Al-Ghazi product guides (Dec 2026).
// Sizes can differ by year and variant, so every page asks customers to check their old tyre.
// TODO: shop to confirm these sizes before going live.
import { BRANDS, RANGE } from './site.js'

// noun: used in titles, e.g. "Honda car tyres", "Honda bike tyres".
export const KINDS = [
  { slug: 'car', name: 'Cars', one: 'car', noun: 'car tyres' },
  { slug: 'motorcycle', name: 'Motorcycles', one: 'bike', noun: 'bike tyres' },
  { slug: 'tractor', name: 'Tractors', one: 'tractor', noun: 'tractor tyres' },
]
export const kindBySlug = (slug) => KINDS.find((k) => k.slug === slug)

// vehicle = which tyre category the model belongs to (see VEHICLES in site.js). body = shown under the name.
const model = (vehicle) => (name, body, ...sizes) => ({ name, body, vehicle, sizes: sizes.map((s) => ({ size: s })) })
const car = model('car')
const suv = (name, ...sizes) => model('suv')(name, 'SUV', ...sizes)
const van = model('lcv')
const pair = (vehicle, body) => (name, front, rear) => ({ name, body, vehicle, sizes: [{ size: front, pos: 'Front' }, { size: rear, pos: 'Rear' }] })
const bike = pair('motorcycle', 'Motorcycle')
const tractor = pair('tractor', 'Tractor')

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const MAKES = [
  { kind: 'car', name: 'Suzuki', models: [
    car('Alto', 'Small car', '145/80 R13'), car('Cultus', 'Small car', '165/65 R14'), car('Wagon R', 'Small car', '145/80 R13'), car('Swift', 'Small car', '185/55 R16'),
    car('Mehran', 'Small car', '145/70 R12'), van('Every Van', 'Van', '145/80 R12'), van('Bolan Van', 'Van', '145 R12'),
    van('Ravi', 'Pickup', '145 R12'), suv('Fronx', '195/60 R16'), suv('Jimny', '195/80 R15'),
  ] },
  { kind: 'car', name: 'Toyota', models: [
    car('Corolla', 'Sedan', '195/65 R15', '205/55 R16'), car('Yaris', 'Sedan', '185/60 R15'), suv('Fortuner', '265/65 R17', '265/60 R18'),
    model('suv')('Hilux Revo', 'Pickup 4x4', '265/65 R17', '265/60 R18'), car('Aqua', 'Small car', '175/65 R15', '185/65 R15'), car('Vitz', 'Small car', '165/70 R14', '185/60 R15'),
    car('Passo', 'Small car', '165/65 R14'), car('Prius', 'Hybrid car', '195/65 R15'),
    suv('Corolla Cross', '215/60 R17'), suv('Raize', '195/60 R17', '205/60 R17'), suv('Rush', '215/65 R16'), suv('C-HR', '215/60 R17', '225/50 R18'),
    suv('Prado', '265/65 R17', '265/60 R20'), suv('Land Cruiser', '285/60 R18', '265/55 R20'), car('Camry', 'Sedan', '215/55 R17'),
  ] },
  { kind: 'car', name: 'Honda', models: [
    car('City', 'Sedan', '175/65 R15'), car('Civic', 'Sedan', '215/55 R16', '215/50 R17'), suv('BR-V', '195/60 R16'),
    suv('HR-V', '215/60 R17'), suv('Vezel', '215/60 R16'),
    suv('CR-V', '235/65 R17'), car('Fit', 'Small car', '175/65 R15', '185/55 R16'), car('N-WGN', 'Small car', '155/65 R14'),
  ] },
  { kind: 'car', name: 'Kia', models: [
    suv('Sportage', '225/55 R18'), car('Picanto', 'Small car', '165/60 R14'), suv('Stonic', '195/55 R16'), suv('Sorento', '235/60 R18'),
    suv('Sportage L', '235/60 R18'), model('suv')('Carnival', 'Family van', '235/55 R19'), suv('EV5', '225/60 R18'),
  ] },
  { kind: 'car', name: 'Hyundai', models: [
    suv('Tucson', '225/55 R18', '235/60 R18'), car('Elantra', 'Sedan', '205/55 R16'), car('Sonata', 'Sedan', '235/45 R18'), van('Porter H-100', 'Pickup', '205/70 R15'),
    suv('Santa Fe', '235/55 R19'),
  ] },
  { kind: 'car', name: 'Changan', models: [
    car('Alsvin', 'Sedan', '185/55 R15'), van('Karvaan', 'Van', '165/70 R14'), suv('Oshan X7', '225/55 R19'),
    suv('UNI-T', '245/45 R20'), suv('CS75 Plus', '235/50 R20'),
  ] },
  { kind: 'car', name: 'MG', models: [
    suv('HS', '235/50 R18', '225/55 R19'), suv('ZS', '215/50 R17', '215/55 R17'), suv('ZS EV', '215/55 R17'), car('MG3', 'Small car', '195/55 R16'),
    car('MG4 EV', 'Electric car', '205/50 R17'), car('MG5', 'Sedan', '195/65 R15'), car('Binguo EV', 'Electric car', '185/60 R15'),
    model('suv')('U9', 'Pickup 4x4', '275/55 R20'), model('suv')('Extender', 'Pickup', '215/70 R15'),
  ] },
  // Haval and Tank are both GWM (Great Wall Motor) brands, so they share one page. brand = the name shown before the model.
  { kind: 'car', name: 'Haval / GWM', slug: 'haval', models: [
    { ...suv('H6', '225/55 R19', '235/55 R19'), brand: 'Haval' }, { ...suv('Jolion', '225/55 R18'), brand: 'Haval' },
    { ...suv('Tank 300', '265/65 R17'), brand: 'GWM' }, { ...suv('Tank 500', '265/60 R18', '265/50 R20'), brand: 'GWM' },
  ] },
  { kind: 'car', name: 'Chery', models: [suv('Tiggo 4 Pro', '215/60 R17'), suv('Tiggo 7 Pro', '235/55 R18'), suv('Tiggo 8 Pro', '235/55 R18'), suv('Tiggo 9', '245/50 R20')] },
  { kind: 'car', name: 'BYD', models: [
    suv('Atto 2', '215/60 R17'), suv('Atto 3', '215/60 R17'), car('Seal', 'Electric car', '225/50 R18'), suv('Sealion 7', '235/50 R19'), model('suv')('Shark 6', 'Pickup 4x4', '265/65 R18'),
  ] },
  { kind: 'car', name: 'Deepal', models: [suv('S05', '225/60 R18'), suv('S07', '255/45 R20'), car('L07', 'Electric car', '245/45 R19')] },
  { kind: 'car', name: 'Proton', models: [car('Saga', 'Sedan', '185/60 R14'), suv('X50', '215/55 R18'), suv('X70', '225/60 R18', '225/55 R19')] },
  { kind: 'car', name: 'Daihatsu', models: [car('Mira', 'Small car', '155/65 R14', '155/70 R13'), car('Move', 'Small car', '155/65 R14')] },
  { kind: 'car', name: 'Jaecoo', models: [suv('J5', '235/55 R18'), suv('J6', '225/60 R18'), suv('J7', '235/50 R19')] },
  { kind: 'car', name: 'Omoda', models: [suv('E5', '215/55 R18'), suv('Omoda 7', '235/50 R19', '235/45 R20')] },
  { kind: 'car', name: 'Jetour', models: [suv('Dashing', '235/55 R19'), suv('X70 Plus', '235/55 R19'), suv('T1', '235/60 R19'), suv('T2', '255/60 R19', '255/60 R20')] },
  { kind: 'car', name: 'Peugeot', models: [suv('2008', '215/60 R17')] },
  { kind: 'car', name: 'Isuzu', models: [model('suv')('D-Max', 'Pickup 4x4', '265/60 R18', '285/60 R18')] },
  { kind: 'car', name: 'BAIC', models: [suv('BJ40 Plus', '265/65 R17')] },
  { kind: 'car', name: 'JAC', models: [model('suv')('T9', 'Pickup 4x4', '265/60 R18')] },
  { kind: 'car', name: 'Nissan', models: [car('Dayz', 'Small car', '155/65 R14', '165/55 R15')] },
  { kind: 'car', name: 'DFSK', models: [suv('Glory 580', '225/60 R17')] },
  { kind: 'car', name: 'Seres', models: [suv('Seres 3', '225/55 R18')] },

  { kind: 'motorcycle', name: 'Honda Bikes', models: [
    bike('CD 70', '2.25-17', '2.50-17'), bike('CD 70 Dream', '2.25-17', '2.50-17'), bike('Pridor', '2.75-18', '2.75-18'),
    bike('CG 125', '2.50-18', '3.00-17'), bike('CG 125 Self', '2.50-18', '3.00-17'), bike('CG 125S Gold', '2.50-18', '3.00-17'),
    bike('CB 125F', '2.75-18', '90/90-18'), bike('CG 150', '2.75-18', '90/90-18'), bike('CB 150F', '80/100-18', '90/90-18'),
  ] },
  { kind: 'motorcycle', name: 'Yamaha', models: [
    bike('YBR 125', '2.75-18', '90/90-18'), bike('YBR 125G', '3.00-18', '90/90-18'), bike('YB 125Z', '2.75-18', '3.00-18'), bike('YB 125Z-DX', '2.75-18', '90/90-18'),
  ] },
  { kind: 'motorcycle', name: 'Suzuki Bikes', models: [
    bike('GD 110S', '2.50-17', '2.75-17'), bike('GS 150', '2.75-18', '3.00-18'), bike('GSX 125', '2.75-18', '90/90-18'), bike('GR 150', '2.75-18', '90/90-18'),
  ] },
  { kind: 'motorcycle', name: 'United', models: [bike('US 70', '2.25-17', '2.50-17'), bike('US 100', '2.50-17', '3.00-17'), bike('US 125', '2.50-18', '3.00-17')] },
  { kind: 'motorcycle', name: 'Road Prince', models: [bike('RP 70', '2.25-17', '2.50-17'), bike('110 Power Plus', '2.50-17', '2.50-17')] },
  { kind: 'motorcycle', name: 'Unique', models: [bike('Xtreme UD 70', '2.25-17', '2.50-17'), bike('UD 100', '2.75-17', '3.00-17'), bike('UD 125', '2.50-18', '3.00-17')] },
  { kind: 'motorcycle', name: 'Super Power', models: [bike('SP 70', '2.25-17', '2.50-17'), bike('SP 125', '2.50-18', '3.00-17')] },

  { kind: 'tractor', name: 'Massey Ferguson', models: [
    tractor('MF 240', '6.00-16', '12.4-28'), tractor('MF 260', '7.50-16', '14.9-28'),
    tractor('MF 360', '7.50-16', '14.9-28'), tractor('MF 375', '7.50-16', '16.9-30'),
    tractor('MF 385', '7.50-16', '18.4-30'),
  ] },
  { kind: 'tractor', name: 'New Holland (Fiat)', models: [
    tractor('NH 480', '6.00-16', '12.4-28'), tractor('NH Ghazi', '6.00-16', '14.9-28'),
    tractor('NH 640', '7.50-16', '16.9-30'), tractor('NH 850', '7.50-16', '18.4-30'),
  ] },
].map((m) => ({ ...m, slug: m.slug || slugify(m.name) }))
  .map((m) => ({ ...m, models: m.models.map((x) => ({ ...x, slug: slugify(x.name), id: `${m.slug}-${slugify(x.name)}` })) }))

export const makeBySlug = (slug) => MAKES.find((m) => m.slug === slug)
export const makesOf = (kind) => MAKES.filter((m) => m.kind === kind)
// "Honda Bikes" -> "Honda", so names read "Honda CG 125".
export const shortName = (make) => make.name.replace(/ Bikes$| \(Fiat\)$/, '')
// "MG5" and "Omoda 7" already say the company name.
export const fullName = (make, m) => (m.name.startsWith(shortName(make)) ? m.name : `${m.brand || shortName(make)} ${m.name}`)
export const makeTitle = (make) => `${shortName(make)} ${kindBySlug(make.kind).noun}`
export const modelTitle = (make, m) => `${fullName(make, m)} ${m.vehicle === 'lcv' ? 'tyres' : kindBySlug(make.kind).noun}`
export const modelById = (id) => MAKES.flatMap((make) => make.models.map((m) => ({ make, model: m }))).find((x) => x.model.id === id)

// "12.4/11-28", "12.4-28 (4x4)" and "12.4-28" are the same size written differently.
export const sizeKey = (s) => {
  const m = s.toUpperCase().replace(/^(\d+\.\d+)\/\d+(?=-)/, '$1').match(/^([\d./]+)\s*(?:Z?R|-)\s*(\d+)/)
  return m ? `${m[1]}-${m[2]}` : s.toUpperCase().replace(/\s/g, '')
}
export const rimOf = (s) => Number(sizeKey(s).split('-').pop())

// pos: 'Front' or 'Rear', so a rear-only tyre is not shown for the front wheel.
export const tyresForSize = (size, vehicle, pos) =>
  RANGE.filter((r) => (!pos || !r.pos || r.pos === pos) && r.sizes.some((s) => sizeKey(s) === sizeKey(size)) && (!vehicle || r.vehicle === vehicle || (vehicle !== 'tractor' && vehicle !== 'motorcycle' && ['car', 'suv', 'lcv'].includes(r.vehicle))))

// Vehicles in our list that use one of this tyre's sizes.
export const vehiclesForTyre = (item) =>
  MAKES.flatMap((make) => make.models
    .filter((model) => model.sizes.some((s) => tyresForSize(s.size, model.vehicle, s.pos).includes(item) && item.sizes.some((x) => sizeKey(x) === sizeKey(s.size))))
    .map((model) => ({ make, model })))

// All of one brand together, in the BRANDS order.
export const byBrand = (list) => BRANDS.flatMap((b) => list.filter((r) => r.brand === b.slug))

// One tyre from each brand in turn, so one brand does not fill the row.
export const mixBrands = (list) => {
  const rows = BRANDS.map((b) => list.filter((r) => r.brand === b.slug))
  return Array.from({ length: Math.max(0, ...rows.map((r) => r.length)) }, (_, n) => rows.map((r) => r[n])).flat().filter(Boolean)
}

const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
// Search box: matches size, tyre name, brand or vehicle type.
export const searchTyres = (list, q) => {
  const n = norm(q)
  if (!n) return list
  return list.filter((r) => r.sizes.some((s) => norm(s).includes(n) || norm(sizeKey(s)).includes(n)) || norm(`${r.brand}${r.title}`).includes(n) || norm(r.title).includes(n) || norm(`${r.vehicle}tyres`).includes(n))
}
// Vehicle models whose name matches the search box ("corolla", "honda city").
export const searchModels = (q) => {
  const n = norm(q)
  if (n.length < 2 || /^\d+$/.test(n)) return []
  return MAKES.flatMap((make) => make.models.filter((m) => norm(fullName(make, m)).includes(n)).map((model) => ({ make, model })))
}
