// ---------------------------------------------------------------------------
// SK Ellahi Tyre Shop — all site content lives here.
// Replace every value marked TODO with the client's real details.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'SK Ellahi Tyre Shop',
  short: 'SK Ellahi',
  domain: 'sk-gth.com', // TODO: confirm final domain extension
  tagline: 'Authorised dealer of Servis, GTR & Panther tyres in Gujrat',
  phone: '+92 333 80087008', // TODO: confirm — looks like one digit too many
  whatsapp: '9233380087008', // WhatsApp chat number, digits only (confirm with client)
  email: 'info@sk-gth.com', // TODO: real email
  city: 'Gujrat',
  address: 'Gujrat, Punjab, Pakistan', // TODO: full street address from client
  mapLink: 'https://maps.google.com', // TODO: Google Maps link to the shop
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '11:00 AM – 6:00 PM' },
  ], // TODO: confirm opening hours
  social: {
    facebook: '#', // TODO
    instagram: '#', // TODO
    tiktok: '#', // TODO
  },
}

// TODO: confirm these figures with the client before going live
export const STATS = [
  { value: 3, suffix: '', label: 'Authorised brands' },
  { value: 150, suffix: '+', label: 'Tyre sizes in stock' },
  { value: 6, suffix: '', label: 'Vehicle types covered' },
  { value: 7, suffix: ' days', label: 'Open every week' },
]

export const BRANDS = [
  {
    slug: 'servis',
    name: 'Servis',
    color: '#ff4d2e',
    tagline: 'Tractor & farm tyre specialist',
    summary:
      'Trusted across Pakistan for tractor and farm tyres, plus motorcycle, rickshaw and car sizes. Tough construction and strong value for local fields and roads.',
    description:
      'Servis tyres are built for the fields and roads of Pakistan: heavy farm work, rough village tracks and busy city streets. As an authorised Servis dealer we stock front and rear tractor tyres, trolley tyres, and a wide range of motorcycle, rickshaw and car sizes.',
    categories: ['tractor', 'motorcycle', 'rickshaw', 'car', 'lcv'],
    highlights: [
      'Front & rear tractor tyres',
      'Trolley and trailer tyres',
      'Motorcycle, rickshaw and car sizes',
      'Genuine stock with manufacturer warranty',
    ],
  },
  {
    slug: 'gtr',
    name: 'GTR',
    color: '#ffb81c',
    tagline: 'Performance with every turn',
    summary:
      'Car, SUV and light-truck tyres tuned for confident braking, quiet cruising and long tread life on motorway and city drives alike.',
    description:
      'GTR tyres focus on cars, SUVs and light trucks. Expect sharper handling, short wet braking and a comfortable, quiet ride. We help you choose the right GTR pattern for how you drive, whether that is a daily commute, family trips or heavy commercial loads.',
    categories: ['car', 'suv', 'lcv'],
    highlights: [
      'Passenger car, SUV and 4x4 sizes',
      'Light-truck and commercial tyres',
      'Balanced grip in dry and wet conditions',
      'Expert advice on the right size and pattern',
    ],
  },
  {
    slug: 'panther',
    name: 'Panther',
    color: '#38d39f',
    tagline: 'Tough tyres for farm & road',
    summary:
      'Hard-wearing tractor tyres built for deep grip in the field, plus strong motorcycle and rickshaw tyres for daily heavy use.',
    description:
      'Panther is the go-to choice for farmers and riders who need strength and long life. Their tractor tyres give deep grip in soft soil and carry heavy loads, while their motorcycle and rickshaw tyres handle rough roads and daily commercial use. We keep popular Panther sizes in stock all year round.',
    categories: ['tractor', 'motorcycle', 'rickshaw'],
    highlights: [
      'Deep-lug tractor tyres for field grip',
      'Strong casing for heavy farm loads',
      'Motorcycle & rickshaw tyres and tubes',
      'Great value for daily hard use',
    ],
  },
]

export const VEHICLES = [
  { slug: 'tractor', name: 'Tractor', icon: 'tractor', blurb: 'Front, rear & trolley' },
  { slug: 'car', name: 'Car', icon: 'car', blurb: 'Hatchbacks & sedans' },
  { slug: 'suv', name: 'SUV & 4x4', icon: 'suv', blurb: 'Crossovers & off-road' },
  { slug: 'motorcycle', name: 'Motorcycle', icon: 'bike', blurb: 'Bikes & scooters' },
  { slug: 'rickshaw', name: 'Rickshaw', icon: 'rickshaw', blurb: 'Three-wheelers & loaders' },
  { slug: 'lcv', name: 'Light Truck', icon: 'truck', blurb: 'Pickups, vans & LCVs' },
]

// Tyre range by vehicle type. Stock varies, so the site always asks customers to confirm.
// TODO: confirm tractor and trolley sizes with the client's actual stock
export const RANGE = [
  { id: 13, vehicle: 'tractor', brand: 'servis', title: 'Tractor — Rear Drive', sizes: ['12.4-28', '13.6-28', '14.9-28', '16.9-28'], type: 'Bias, tube type', use: 'Field & haulage' },
  { id: 14, vehicle: 'tractor', brand: 'panther', title: 'Tractor — Deep Lug Rear', sizes: ['13.6-28', '14.9-28', '16.9-30'], type: 'Bias, tube type', use: 'Soft soil & heavy loads' },
  { id: 15, vehicle: 'tractor', brand: 'servis', title: 'Tractor — Front', sizes: ['6.00-16', '6.50-16', '7.50-16'], type: 'Bias, tube type', use: 'Steering & control' },
  { id: 16, vehicle: 'tractor', brand: 'panther', title: 'Trolley & Trailer', sizes: ['7.50-16', '7.50-20'], type: 'Bias, tube type', use: 'Farm trolleys' },
  { id: 1, vehicle: 'motorcycle', brand: 'servis', title: 'Motorcycle — Front & Rear', sizes: ['2.25-17', '2.50-17', '2.75-17', '3.00-17', '3.00-18'], type: 'Tube & Tubeless', use: 'City & highway' },
  { id: 2, vehicle: 'motorcycle', brand: 'panther', title: 'Motorcycle — Heavy Duty', sizes: ['2.50-17', '2.75-17', '3.00-17', '3.00-18'], type: 'Tube type', use: 'Loaded & commercial' },
  { id: 3, vehicle: 'motorcycle', brand: 'servis', title: 'Scooter Tyres', sizes: ['90/90-10', '3.50-10', '90/90-12'], type: 'Tubeless', use: 'Urban riding' },
  { id: 4, vehicle: 'rickshaw', brand: 'panther', title: 'Rickshaw — Load Master', sizes: ['4.00-8', '4.50-10', '4.50-12'], type: 'Tube type', use: 'Passenger & loader' },
  { id: 5, vehicle: 'rickshaw', brand: 'servis', title: 'Rickshaw — All Road', sizes: ['4.00-8', '4.00-12'], type: 'Tube type', use: 'Daily commercial' },
  { id: 6, vehicle: 'car', brand: 'gtr', title: 'Passenger Car — Touring', sizes: ['145/80 R12', '155/65 R13', '165/65 R14', '175/70 R14'], type: 'Tubeless radial', use: 'Comfort & economy' },
  { id: 7, vehicle: 'car', brand: 'gtr', title: 'Sedan — Performance', sizes: ['185/65 R15', '195/65 R15', '205/55 R16', '215/55 R17'], type: 'Tubeless radial', use: 'Grip & handling' },
  { id: 8, vehicle: 'car', brand: 'servis', title: 'Passenger Car — City', sizes: ['145/70 R12', '155/70 R13', '165/70 R14'], type: 'Tubeless radial', use: 'City driving' },
  { id: 9, vehicle: 'suv', brand: 'gtr', title: 'SUV — Highway Terrain', sizes: ['215/65 R16', '225/65 R17', '235/60 R18'], type: 'Tubeless radial', use: 'On-road comfort' },
  { id: 10, vehicle: 'suv', brand: 'gtr', title: '4x4 — All Terrain', sizes: ['245/70 R16', '265/65 R17', '265/60 R18'], type: 'Tubeless radial', use: 'On & off-road' },
  { id: 11, vehicle: 'lcv', brand: 'gtr', title: 'Light Truck — Cargo', sizes: ['185 R14C', '195 R15C', '205/70 R15C'], type: 'Reinforced', use: 'Heavy loads' },
  { id: 12, vehicle: 'lcv', brand: 'servis', title: 'Pickup & Van', sizes: ['155 R12C', '165 R13C', '185 R14C'], type: 'Reinforced', use: 'Commercial' },
]

// The shop sells tyres only (no fitting on site).
export const SERVICES = [
  { icon: 'tractor', title: 'Tractor & Farm Tyres', text: 'Front and rear tractor tyres, plus trolley and trailer tyres, for farms across Gujrat and nearby villages.' },
  { icon: 'car', title: 'Retail Tyre Sales', text: 'Single tyres or full sets for tractors, cars, motorcycles, rickshaws and light trucks at fair prices.' },
  { icon: 'wholesale', title: 'Wholesale & Dealers', text: 'Bulk supply for tyre shops, workshops, fleets and farm owners with dealer pricing on Servis, GTR and Panther.' },
  { icon: 'search', title: 'Right Size, Every Time', text: 'Tell us your vehicle or send a photo of your old tyre and we will match the exact size and pattern.' },
  { icon: 'shield', title: 'Genuine Warranty', text: 'Every tyre is genuine stock with the manufacturer warranty and a proper bill for any claim.' },
  { icon: 'phone', title: 'Order on WhatsApp', text: 'Send your size, get prices and confirm stock before you visit. Bulk orders are welcome.' },
]

export const WHY = [
  { title: '100% Genuine Stock', text: 'Every tyre comes straight from the brand with full manufacturer warranty. No grey imports, no old stock.' },
  { title: 'Honest Advice', text: 'We recommend what your vehicle actually needs, not the most expensive tyre on the rack.' },
  { title: 'Fair Dealer Prices', text: 'As an authorised dealer we get better rates, and we pass those savings straight to you.' },
  { title: 'Big Stock, Ready to Go', text: 'Popular tractor, motorcycle and car sizes are kept in stock, so you can take your tyres home the same day.' },
]

export const STEPS = [
  { n: '01', title: 'Find your size', text: 'Check the numbers on your tyre sidewall, or just tell us your vehicle model.' },
  { n: '02', title: 'Get a quick quote', text: 'Message us on WhatsApp or call. We reply with options and prices within minutes.' },
  { n: '03', title: 'Visit & collect', text: 'Come to the shop and take your new tyres home the same day. Bulk orders can be arranged.' },
]

export const FAQ = [
  { q: 'Do your tyres come with a warranty?', a: 'Yes. All Servis, GTR and Panther tyres we sell are genuine and carry the manufacturer warranty. Keep your bill, as it is needed for any claim.' },
  { q: 'How do I know my tyre size?', a: 'Look at the side of your current tyre. You will see a code like 185/65 R15 for cars or 2.75-17 for motorcycles. You can also send us a photo on WhatsApp and we will tell you.' },
  { q: 'Do you stock tractor tyres?', a: 'Yes. Tractor tyres are our speciality. We stock Servis and Panther front and rear tractor tyres, plus trolley tyres. Send your size on WhatsApp to check stock.' },
  { q: 'Do you fit tyres at the shop?', a: 'No. We sell tyres only and do not offer fitting at the shop, so please have them fitted at your usual workshop.' },
  { q: 'Do you supply workshops and dealers?', a: 'Yes. We offer wholesale prices for fleets, workshops and resellers. Contact us with the sizes and quantities you need.' },
  { q: 'Can I get a price before visiting?', a: 'Of course. Send your tyre size or vehicle model on WhatsApp and we will reply with options and prices.' },
]

export const POSTS = [
  {
    slug: 'choosing-tractor-tyres',
    title: 'Choosing the Right Tractor Tyre for Your Farm',
    category: 'Farm',
    date: '2026-12-02',
    read: '5 min',
    excerpt: 'Rear lugs, front ribs, ply rating and size: a simple guide to picking tractor tyres that last through every season.',
    body: [
      'Tractor tyres work harder than almost any other tyre. They pull heavy loads through soft soil, run on village roads and sit in the sun for months. Picking the right one saves fuel, protects your soil and lasts longer.',
      '## Rear tyres: grip is everything',
      'Rear tyres do the pulling. Look for deep, angled lugs that bite into the soil and clear mud as they turn. Common sizes include 13.6-28 and 14.9-28. Always match the size on your old tyre or in your tractor manual.',
      '## Front tyres: steering and control',
      'Front tyres on most two-wheel-drive tractors have ribs that help you steer straight in the field. Sizes like 6.00-16 and 7.50-16 are common.',
      '## Check the ply rating',
      'A higher ply rating means a stronger tyre that can carry more weight. If your tractor does a lot of heavy trolley work, choose a higher ply rating.',
      '## Replace in pairs',
      'Replace rear tyres as a pair so both sides pull evenly. Mixing a new tyre with a worn one puts extra strain on your tractor.',
      'Not sure which tyre you need? Send us a photo of your old tyre on WhatsApp and we will find the right Servis or Panther match.',
    ],
  },
  {
    slug: 'how-to-read-tyre-size',
    title: 'How to Read Your Tyre Size in 60 Seconds',
    category: 'Guides',
    date: '2026-11-28',
    read: '4 min',
    excerpt: 'Those numbers on your sidewall tell you everything: width, height, rim size and load. Here is how to read them like a pro.',
    body: [
      'Every tyre has a code printed on its side. On a car it looks like 185/65 R15 88H. It seems confusing, but each part has a simple meaning.',
      '## Width, profile and rim',
      '185 is the width of the tyre in millimetres. 65 is the profile: the sidewall height as a percentage of the width. R means radial construction, and 15 is the rim diameter in inches. When you buy new tyres, these three numbers must match what your vehicle maker recommends.',
      '## Load and speed',
      '88 is the load index, which tells you how much weight each tyre can safely carry. H is the speed rating. Never fit a tyre with a lower load or speed rating than the original.',
      '## Motorcycle sizes',
      'Bike tyres often use a simpler code like 2.75-17. The first number is the width in inches and the second is the rim size. Newer bikes may use metric sizes like 90/90-17.',
      'Not sure? Send us a photo of your sidewall on WhatsApp and we will find the right match for you.',
    ],
  },
  {
    slug: 'when-to-replace-tyres',
    title: 'Five Signs It Is Time to Replace Your Tyres',
    category: 'Safety',
    date: '2026-11-20',
    read: '5 min',
    excerpt: 'Worn tyres double your braking distance in the rain. Learn the five warning signs before they become a problem.',
    body: [
      'Tyres are the only part of your vehicle that touches the road. When they wear out, braking, steering and grip all suffer.',
      '## 1. Low tread depth',
      'Most tyres have small wear bars inside the grooves. When the tread is level with these bars, the tyre is finished. A simple test: insert a coin into the groove. If you can see the whole edge, it is time.',
      '## 2. Cracks in the sidewall',
      'Sun and heat dry out rubber over time. Small cracks on the sidewall mean the tyre is ageing and could fail.',
      '## 3. Bulges or bubbles',
      'A bulge means the inner structure is damaged, usually from a pothole. Replace the tyre straight away.',
      '## 4. Vibration while driving',
      'Shaking at speed can mean uneven wear or a balance problem. Get it checked before it damages your suspension.',
      '## 5. Age over five years',
      'Even with good tread, rubber hardens with age. Check the four-digit date code on the sidewall. 2321 means week 23 of 2021.',
    ],
  },
  {
    slug: 'tyre-pressure-summer',
    title: 'The Right Tyre Pressure for Hot Summer Roads',
    category: 'Maintenance',
    date: '2026-11-12',
    read: '3 min',
    excerpt: 'Summer heat raises tyre pressure fast. Here is how to keep it right for safety, comfort and fuel savings.',
    body: [
      'In peak summer, road surfaces can get extremely hot. Heat makes the air inside your tyres expand, and pressure goes up.',
      '## Check when cold',
      'Always check pressure in the morning or after the vehicle has been parked for a few hours. Readings taken after a long drive will be higher than normal.',
      '## Follow the sticker',
      'The correct pressure is on a sticker inside the driver door or in the owner manual. Do not use the maximum number printed on the tyre itself.',
    ],
  },
  {
    slug: 'motorcycle-tyre-care',
    title: 'Motorcycle Tyre Care: Ride Longer, Ride Safer',
    category: 'Two Wheels',
    date: '2026-11-04',
    read: '4 min',
    excerpt: 'Your bike rides on two small patches of rubber. A few simple habits keep them gripping and lasting longer.',
    body: [
      'On a motorcycle, tyre condition is even more important than on a car. You have only two contact patches, each about the size of a credit card.',
      '## Check pressure weekly',
      'Under-inflated bike tyres wear fast, overheat and make steering heavy. Check front and rear every week.',
      '## Watch the load',
      'Carrying a passenger or heavy goods? Increase the rear pressure slightly as your manual advises. For daily heavy loads, a heavy-duty tyre like Panther is a smart choice.',
      '## Replace tubes with tyres',
      'Old tubes can split or leak. When you fit a new tube-type tyre, fit a new tube too. It costs little and prevents roadside trouble.',
    ],
  },
  {
    slug: 'tube-vs-tubeless',
    title: 'Tube vs Tubeless: Which Should You Choose?',
    category: 'Guides',
    date: '2026-10-26',
    read: '4 min',
    excerpt: 'Tubeless tyres are now common on cars and many bikes. Here is what changes and whether it suits your vehicle.',
    body: [
      'A tube-type tyre has a separate rubber tube inside that holds the air. A tubeless tyre seals directly against the rim.',
      '## Why tubeless wins',
      'When a tubeless tyre gets a puncture, air escapes slowly, so you usually have time to reach a shop safely. They also run cooler and repairs are quicker.',
      '## When tubes still make sense',
      'Spoked wheels on many motorcycles and rickshaws cannot seal air, so they need a tube. Tube tyres are also cheaper to buy.',
      '## Our advice',
      'If your rims support tubeless, go tubeless. If not, choose a quality tube tyre and replace the tube along with it.',
    ],
  },
]

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/tyres', label: 'Tyres' },
  { to: '/brands', label: 'Brands' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export const waLink = (text = '') =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const brandBySlug = (slug) => BRANDS.find((b) => b.slug === slug)
export const vehicleBySlug = (slug) => VEHICLES.find((v) => v.slug === slug)
