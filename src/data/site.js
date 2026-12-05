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
    { day: 'Sunday', time: 'Closed' },
  ], // TODO: confirm opening times (days confirmed: Mon–Sat, Sunday closed)
  social: {
    facebook: '#', // TODO
    instagram: '#', // TODO
    tiktok: '#', // TODO
  },
}

// TODO: confirm these figures with the client before going live
export const STATS = [
  { value: 3, suffix: '', label: 'Authorised dealerships' },
  { value: 150, suffix: '+', label: 'Tyre sizes in stock' },
  { value: 7, suffix: '', label: 'Vehicle types covered' },
  { value: 6, suffix: ' days', label: 'Open Monday to Saturday' },
]

export const BRANDS = [
  {
    slug: 'servis',
    name: 'Servis',
    color: '#ff3b30',
    tagline: 'Tractor & farm tyre specialist',
    summary:
      'Pakistan\'s trusted name for tractor tyres: Champion, Rustam, Gold and Hercules rear tyres, Longlife fronts, plus motorcycle, rickshaw and loader sizes.',
    description:
      'Servis Long March tyres are built for the fields and roads of Pakistan. As an authorised Servis dealer we stock rear tractor tyres (Champion, Rustam, King, Zameendar, Gold, Hercules Plus), Longlife front tyres, trolley tyres, and a wide range of motorcycle, rickshaw and Suzuki/loader sizes.',
    categories: ['tractor', 'motorcycle', 'rickshaw', 'lcv'],
    highlights: [
      'Rear tractor tyres 12.4-28 to 18.4-30 and 15.5-38',
      'Longlife front tyres 6.00-16, 7.50-16, 7.50-20',
      'Motorcycle, rickshaw and loader sizes',
      'Genuine stock with manufacturer warranty',
    ],
  },
  {
    slug: 'gtr',
    name: 'GTR',
    color: '#d9dde4',
    tagline: 'Car, SUV, truck & tractor tyres',
    summary:
      'Made in Karachi since 1963. Tubeless radials for cars and SUVs (BG and EURO patterns), light-truck, truck & bus, and Power Lug tractor tyres.',
    description:
      'GTR tyres are made by Ghandhara Tyre and Rubber Company (formerly General Tyre & Rubber Company of Pakistan) in Karachi since 1963. We stock BG Thunder Max, Euro Kruze and other car radials, BG Velotrak and Raptor SUV tyres, Euro Load and BG Cargo for pickups, Super Tiger truck tyres, and Power Lug and Double Bull tractor tyres.',
    categories: ['car', 'suv', 'lcv', 'truck', 'tractor', 'motorcycle'],
    highlights: [
      'Car radials 145/70 R12 to 215/50 R17',
      'SUV sizes up to 265/60 R18 (Fortuner, Revo)',
      'Pickup, truck & bus tyres',
      'Power Lug & Double Bull tractor tyres',
    ],
  },
  {
    slug: 'panther',
    name: 'Panther',
    color: '#f5b82e',
    tagline: 'Tough tyres for farm & road',
    summary:
      'Deep-grip tractor tyres (Supreme, Kisaan Dost, Fateh, Rhino), Haryali fronts, plus Trekker motorcycle, Mazboot rickshaw and Sultan truck tyres.',
    description:
      'Panther Tyres is the go-to choice for farmers and riders who need strength and long life. Their tractor tyres give deep grip in soft soil and carry heavy loads, while their motorcycle, rickshaw and truck tyres handle rough roads and daily commercial use. We keep popular Panther sizes in stock all year round.',
    categories: ['tractor', 'motorcycle', 'rickshaw', 'lcv', 'truck'],
    highlights: [
      'Rear tractor tyres 12.4/11-28 to 18.4/15-30 and 15.5-38',
      'Haryali & Tractor Front 6.00-16, 7.50-16',
      'Trekker motorcycle and Mazboot rickshaw tyres',
      'Sultan truck and Loha loader tyres',
    ],
  },
]

export const VEHICLES = [
  { slug: 'tractor', name: 'Tractor', icon: 'tractor', blurb: 'Front, rear & trolley' },
  { slug: 'car', name: 'Car', icon: 'car', blurb: 'Hatchbacks & sedans' },
  { slug: 'suv', name: 'SUV & 4x4', icon: 'suv', blurb: 'Crossovers & off-road' },
  { slug: 'motorcycle', name: 'Motorcycle', icon: 'bike', blurb: 'Bikes & scooters' },
  { slug: 'rickshaw', name: 'Rickshaw', icon: 'rickshaw', blurb: 'Three-wheelers & loaders' },
  { slug: 'lcv', name: 'Pickup & Loader', icon: 'truck', blurb: 'Suzuki, loaders & vans' },
  { slug: 'truck', name: 'Truck & Bus', icon: 'truck', blurb: 'Heavy trucks & buses' },
]

// Tyre range by vehicle type. Stock varies, so the site always asks customers to confirm.
// Real patterns & sizes from the official Servis, GTR and Panther websites (Dec 2026).
export const RANGE = [
  { id: 'servis-champion', vehicle: 'tractor', brand: 'servis', title: 'Champion · Rustam · King (Rear)', sizes: ['12.4-28', '13.6-28', '14.9-28'], type: 'Bias, tube type', use: 'Massey & Fiat tractors' },
  { id: 'servis-gold', vehicle: 'tractor', brand: 'servis', title: 'Gold · Hercules Plus (Rear)', sizes: ['16.9-30', '18.4-30', '15.5-38'], type: 'Bias, tube type', use: 'Big tractors & Belarus' },
  { id: 'servis-longlife-front', vehicle: 'tractor', brand: 'servis', title: 'Longlife (Front)', sizes: ['6.00-16', '7.50-16', '7.50-20', '9.00-20 HD'], type: 'Bias, tube type', use: 'Steering & control' },
  { id: 'servis-trolley', vehicle: 'tractor', brand: 'servis', title: 'Long Life Trolley', sizes: ['3.00-8', '3.50-8', '4.00-8'], type: 'Bias, tube type', use: 'Trolleys & wheel barrows' },
  { id: 'servis-cheetah', vehicle: 'motorcycle', brand: 'servis', title: 'Cheetah · Winner · Longlife', sizes: ['2.25-17', '2.50-17', '2.75-17', '3.00-17', '2.50-18', '2.75-18', '90/90-18'], type: 'Tube & tubeless', use: '70cc to 150cc bikes' },
  { id: 'servis-rickshaw', vehicle: 'rickshaw', brand: 'servis', title: 'Champion · Longlife', sizes: ['4.00-8', '135-10', '135-10 HP'], type: 'Bias, tube type', use: 'Rickshaw & CNG' },
  { id: 'servis-champion-dg', vehicle: 'lcv', brand: 'servis', title: 'Champion CG / DG · Bazuka', sizes: ['4.50-12', '5.00-12', '6.50-14', '7.50-16'], type: 'Bias, tube type', use: 'Suzuki pickup & loader' },
  { id: 'panther-kisaan-dost', vehicle: 'tractor', brand: 'panther', title: 'Supreme · Kisaan Dost · Fateh (Rear)', sizes: ['12.4/11-28', '13.6-28', '14.9/13-28', '16.9/14-30', '18.4/15-30'], type: 'Bias, tube type', use: 'Deep grip, heavy loads' },
  { id: 'panther-rhino', vehicle: 'tractor', brand: 'panther', title: 'Rhino (Rear)', sizes: ['15.5-38'], type: 'Bias, tube type', use: 'Large tractors' },
  { id: 'panther-haryali', vehicle: 'tractor', brand: 'panther', title: 'Haryali · Tractor Front', sizes: ['6.00-16', '7.50-16', '12.4-24 (4x4)'], type: 'Bias, tube type', use: 'Steering & control' },
  { id: 'panther-trekker', vehicle: 'motorcycle', brand: 'panther', title: 'Trekker · Power Plus · Zoro', sizes: ['2.50-17', '2.75-17', '3.00-17', '2.50-18', '2.75-18', '90/90-18', '90/90-12 TL'], type: 'Tube & tubeless', use: 'Bikes & scooters' },
  { id: 'panther-mazboot', vehicle: 'rickshaw', brand: 'panther', title: 'Mazboot · Josh · Dabang', sizes: ['4.00-8', '135-10'], type: 'Bias, tube type', use: 'Rickshaw & loader' },
  { id: 'panther-captain', vehicle: 'lcv', brand: 'panther', title: 'Loha · Captain · Hulk', sizes: ['4.50-12', '5.00-12', '6.50-14', '6.00-16'], type: 'Bias, tube type', use: 'Loaders & jeeps' },
  { id: 'panther-sultan', vehicle: 'truck', brand: 'panther', title: 'Sultan (Truck)', sizes: ['7.50-16', '9.00-20', '10.00-20', '11.00-20'], type: 'Bias, tube type', use: 'Trucks & buses' },
  { id: 'gtr-thunder-max', vehicle: 'car', brand: 'gtr', title: 'BG Thunder Max · Euro Star', sizes: ['175/65 R15', '195/65 R15', '205/55 R16', '215/50 R17'], type: 'Tubeless radial', use: 'Sedans: Civic, Corolla' },
  { id: 'gtr-euro-kruze', vehicle: 'car', brand: 'gtr', title: 'Euro Kruze · Euro Kompact · BG Traker', sizes: ['145/80 R12', '155/70 R12', '165/70 R12', '165/65 R13', '185/65 R14'], type: 'Tubeless radial', use: 'Hatchbacks & small cars' },
  { id: 'gtr-velotrak', vehicle: 'suv', brand: 'gtr', title: 'BG Velotrak Plus · Raptor · Max Sport', sizes: ['215/60 R17', '225/55 R18', '265/60 R18'], type: 'Tubeless radial', use: 'SUVs: Fortuner, Sportage' },
  { id: 'gtr-euro-load', vehicle: 'lcv', brand: 'gtr', title: 'Euro Load · BG Cargo · Vano Plus', sizes: ['145 R12 C', '185 R14 C', '195 R15 C', '205/70 R15 C'], type: 'Light-truck radial', use: 'Pickups, vans & Hiace' },
  { id: 'gtr-super-tiger', vehicle: 'truck', brand: 'gtr', title: 'Super Tiger · HCT (Truck & Bus)', sizes: ['9.00-20', '10.00-20', '11.00-20', '12.00-20'], type: 'Bias, tube type', use: 'Trucks & buses' },
  { id: 'gtr-double-bull', vehicle: 'tractor', brand: 'gtr', title: 'Power Lug · Double Bull Power (Rear)', sizes: ['12.4/11-28', '13.6-28', '14.9-28', '18.4-30', '15.5-38'], type: 'Bias, tube type', use: 'Massey & New Holland' },
  { id: 'gtr-agri-gold', vehicle: 'tractor', brand: 'gtr', title: 'Agri Trac · Agri Gold (Front)', sizes: ['6.00-16', '7.50-16', '7.50-20', '9.00-20'], type: 'Bias, tube type', use: 'Steering & control' },
  { id: 'gtr-black-cobra', vehicle: 'motorcycle', brand: 'gtr', title: 'Black Cobra · Hyper Sonic', sizes: ['2.25-17', '2.50-17', '3.00-17', '2.50-18', '2.75-18'], type: 'Bias, tube type', use: 'Daily bikes' },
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
