// ---------------------------------------------------------------------------
// SK Ellahi Tyre Shop — all site content lives here.
// Replace every value marked TODO with the client's real details.
// ---------------------------------------------------------------------------

export const SITE = {
  name: 'SK Ellahi Tyre Shop',
  short: 'SK Ellahi',
  domain: 'sk-gth.com', // TODO: confirm final domain extension
  tagline: 'Car, bike, truck & tractor tyres',
  phone: '+92 333 8087008',
  whatsapp: '923338087008', // WhatsApp chat number, digits only
  owners: ['Ubaid Sethi', 'Fazal Sethi'], // two brothers
  email: 'info@sk-gth.com', // TODO: real email
  address: '', // TODO: full street address from client. While empty, the site asks customers to call for the location.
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

// authorised: true = SK Ellahi is an official dealer (warranty text is shown only for these).
// TODO: shop to confirm which of the other brands it sells before going live.
export const BRANDS = [
  {
    slug: 'servis',
    authorised: true,
    name: 'Servis',
    tagline: 'Tractor, bike & rickshaw tyres',
    description:
      "Servis makes tyres in Pakistan and exports them to more than 40 countries. We are an authorised Servis dealer. Get Champion, Rustam, King, Zameendar, Gold and Hercules Plus rear tractor tyres, Longlife front tyres and trolley tyres, along with sizes for motorcycles, rickshaws and Suzuki loaders.",
    categories: ['tractor', 'motorcycle', 'rickshaw', 'lcv'],
    highlights: [
      'Rear tractor tyres 12.4-28 to 18.4-30 and 15.5-38',
      'Longlife front tyres 6.00-16, 7.50-16, 7.50-20',
      'Motorcycle, rickshaw and loader sizes',
      'Original tyres with company warranty',
    ],
  },
  {
    slug: 'gtr',
    authorised: true,
    name: 'GTR',
    tagline: 'Car, SUV, truck & tractor tyres',
    description:
      "GTR is the new name of General Tyre, a company that has been making tyres in Karachi since 1964. Get BG Thunder Max and Euro Kruze for cars, BG Velotrak and Raptor for SUVs, Euro Load and BG Cargo for pickups and vans, Super Tiger for trucks and buses, and Power Lug and Double Bull for tractors.",
    categories: ['car', 'suv', 'lcv', 'truck', 'tractor', 'motorcycle'],
    highlights: [
      'Car radials 145/70 R12 to 215/50 R17',
      'SUV sizes up to 265/60 R18 (Fortuner, Revo)',
      'Pickup, van, truck & bus tyres',
      'Power Lug & Double Bull tractor tyres',
    ],
  },
  {
    slug: 'panther',
    authorised: true,
    name: 'Panther',
    tagline: 'Strong grip for farm & road',
    description:
      "Panther has been making tyres in Pakistan since 1983 and is a popular choice with farmers and bike riders. Its tractor tyres have deep lugs for strong grip in soft soil. We also sell Panther tyres for motorcycles, rickshaws, loaders, trucks and buses.",
    categories: ['tractor', 'motorcycle', 'rickshaw', 'lcv', 'truck'],
    highlights: [
      'Rear tractor tyres 12.4/11-28 to 18.4/15-30 and 15.5-38',
      'Haryali & Tractor Front 6.00-16, 7.50-16',
      'Trekker motorcycle and Mazboot rickshaw tyres',
      'Sultan truck and Loha loader tyres',
    ],
  },
  {
    slug: 'yokohama',
    name: 'Yokohama',
    tagline: 'Japanese car & SUV tyres',
    description:
      "Yokohama is a Japanese tyre company. Choose BluEarth tyres for daily driving, ADVAN dB for a quiet ride and BluEarth-XT for SUVs.",
    categories: ['car', 'suv'],
    highlights: [
      "Sizes from 155/70 R12 to 235/55 R19",
      "BluEarth for daily city driving",
      "ADVAN dB for a quiet, comfortable ride",
      "BluEarth-XT for SUVs like Sportage and Tucson",
    ],
  },
  {
    slug: 'michelin',
    name: 'Michelin',
    tagline: 'French car & 4x4 tyres',
    description:
      "Michelin is a French tyre company. Choose Energy XM2+ for small cars and sedans, Primacy 5 for bigger sedans and LTX Trail for 4x4s.",
    categories: ['car', 'suv'],
    highlights: [
      "Energy XM2+ for City, Corolla and Yaris sizes",
      "Primacy 5 for 16 and 17 inch rims",
      "Primacy SUV+ and LTX Trail for 18 inch SUV rims",
    ],
  },
  {
    slug: 'bridgestone',
    name: 'Bridgestone',
    tagline: 'Japanese car tyres',
    description:
      "Bridgestone is a Japanese tyre company. Choose Ecopia EP150 for small cars and Turanza T001 for sedans.",
    categories: ['car'],
    highlights: [
      "Ecopia EP150 from 12 to 15 inch rims",
      "Turanza T001 in 195/65 R15",
    ],
  },
  {
    slug: 'dunlop',
    name: 'Dunlop',
    tagline: 'Car & 4x4 tyres',
    description:
      "Dunlop makes tyres for cars and 4x4s. Choose SP Sport LM705 for sedans, Enasave EC300 for daily driving and Grandtrek for 4x4s.",
    categories: ['car', 'suv'],
    highlights: [
      "SP Sport LM705 for Civic, Swift and Elantra sizes",
      "Enasave EC300 for daily driving",
      "Grandtrek AT5 and AT25 for 4x4s",
    ],
  },
  {
    slug: 'continental',
    name: 'Continental',
    tagline: 'German car & SUV tyres',
    description:
      "Continental is a German tyre company. Choose EcoContact 6 for sedans and CrossContact LX2 for SUVs like Fortuner.",
    categories: ['car', 'suv'],
    highlights: [
      "EcoContact 6 in 215/55 R16",
      "CrossContact LX2 for 18 inch SUV rims",
      "PremiumContact 6 for large SUVs",
    ],
  },
]

// Order used everywhere on the site: cars first, tractors last.
export const VEHICLES = [
  { slug: 'car', name: 'Car', plural: 'Car tyres', icon: 'car' },
  { slug: 'suv', name: 'SUV & 4x4', plural: 'SUV & 4x4 tyres', icon: 'suv' },
  { slug: 'motorcycle', name: 'Motorcycle', plural: 'Motorcycle tyres', icon: 'bike' },
  { slug: 'rickshaw', name: 'Rickshaw', plural: 'Rickshaw tyres', icon: 'rickshaw' },
  { slug: 'lcv', name: 'Pickup & van', plural: 'Pickup & van tyres', icon: 'truck' },
  { slug: 'truck', name: 'Truck & bus', plural: 'Truck & bus tyres', icon: 'truck' },
  { slug: 'tractor', name: 'Tractor', plural: 'Tractor tyres', icon: 'tractor' },
]

// Tyre range by vehicle type. Stock varies, so the site always asks customers to confirm.
// Servis, GTR and Panther: patterns & sizes from their official websites. Other brands: sizes sold in Pakistan (Dec 2026).
export const RANGE = [
  { id: 'yokohama-es32', vehicle: 'car', brand: 'yokohama', title: 'BluEarth-Es ES32', sizes: ['155/70 R12', '165/65 R14', '175/65 R15', '185/60 R15', '185/65 R15', '195/65 R15', '205/65 R15', '195/60 R16', '215/55 R16', '215/60 R16', '215/50 R17', '215/55 R17'], type: 'Tubeless radial', use: 'Daily city driving' },
  { id: 'michelin-xm2', vehicle: 'car', brand: 'michelin', title: 'Energy XM2+', sizes: ['165/65 R14', '175/65 R15', '185/60 R15', '185/65 R15', '195/65 R15', '205/65 R15'], type: 'Tubeless radial', use: 'City and long drives' },
  { id: 'dunlop-lm705', vehicle: 'car', brand: 'dunlop', title: 'SP Sport LM705', sizes: ['185/55 R15', '185/60 R15', '195/65 R15', '205/65 R15', '185/55 R16', '195/60 R16', '205/55 R16', '215/55 R16', '215/60 R17'], type: 'Tubeless radial', use: 'Comfort on the highway' },
  { id: 'bridgestone-ep150', vehicle: 'car', brand: 'bridgestone', title: 'Ecopia EP150', sizes: ['155/70 R12', '165/70 R13', '165/65 R14', '165/70 R14', '185/65 R14', '195/65 R15'], type: 'Tubeless radial', use: 'Small cars and sedans' },
  { id: 'continental-ec6', vehicle: 'car', brand: 'continental', title: 'EcoContact 6', sizes: ['215/55 R16'], type: 'Tubeless radial', use: 'Sedans' },
  { id: 'yokohama-v553', vehicle: 'car', brand: 'yokohama', title: 'ADVAN dB V553', sizes: ['175/65 R15', '185/65 R15', '195/65 R15', '205/55 R16', '205/60 R16', '215/50 R17', '215/55 R17', '215/60 R17', '225/45 R18', '225/55 R18', '235/45 R18', '235/50 R18', '235/55 R19'], type: 'Tubeless radial', use: 'Quiet, comfortable drive' },
  { id: 'michelin-primacy-5', vehicle: 'car', brand: 'michelin', title: 'Primacy 5', sizes: ['205/55 R16', '215/50 R17', '215/55 R17', '215/60 R17'], type: 'Tubeless radial', use: 'Sedans and crossovers' },
  { id: 'yokohama-ae51', vehicle: 'car', brand: 'yokohama', title: 'BluEarth-GT AE51', sizes: ['185/65 R15', '195/65 R15', '205/65 R15', '215/50 R17', '215/55 R17'], type: 'Tubeless radial', use: 'Highway driving' },
  { id: 'bridgestone-t001', vehicle: 'car', brand: 'bridgestone', title: 'Turanza T001', sizes: ['195/65 R15'], type: 'Tubeless radial', use: 'Sedans like Corolla' },
  { id: 'dunlop-ec300', vehicle: 'car', brand: 'dunlop', title: 'Enasave EC300', sizes: ['175/65 R15', '215/55 R16', '205/60 R17'], type: 'Tubeless radial', use: 'Daily driving' },
  { id: 'yokohama-ae61', vehicle: 'suv', brand: 'yokohama', title: 'BluEarth-XT AE61', sizes: ['225/50 R18', '225/55 R18', '235/50 R18', '235/55 R18', '235/60 R18'], type: 'Tubeless radial', use: 'SUVs like Sportage and Tucson' },
  { id: 'michelin-ltx-trail', vehicle: 'suv', brand: 'michelin', title: 'LTX Trail', sizes: ['265/60 R18', '285/60 R18'], type: 'Tubeless radial', use: 'Road and off-road' },
  { id: 'continental-lx2', vehicle: 'suv', brand: 'continental', title: 'CrossContact LX2', sizes: ['265/60 R18', '285/60 R18'], type: 'Tubeless radial', use: '4x4s on road and track' },
  { id: 'michelin-primacy-suv', vehicle: 'suv', brand: 'michelin', title: 'Primacy SUV+', sizes: ['265/60 R18', '285/60 R18'], type: 'Tubeless radial', use: 'Highway driving in 4x4s' },
  { id: 'dunlop-at25', vehicle: 'suv', brand: 'dunlop', title: 'Grandtrek AT25', sizes: ['265/60 R18'], type: 'Tubeless radial', use: 'Fortuner and Revo' },
  { id: 'dunlop-at5', vehicle: 'suv', brand: 'dunlop', title: 'Grandtrek AT5', sizes: ['285/60 R18'], type: 'Tubeless radial', use: 'Large 4x4s' },
  { id: 'continental-pc6', vehicle: 'suv', brand: 'continental', title: 'PremiumContact 6', sizes: ['285/50 R20'], type: 'Tubeless radial', use: 'Large SUVs' },
  { id: 'servis-champion', vehicle: 'tractor', brand: 'servis', title: 'Champion · Rustam · King (Rear)', sizes: ['12.4-28', '13.6-28', '14.9-28'], type: 'Bias, tube type', use: 'Massey & Fiat tractors' },
  { id: 'servis-gold', vehicle: 'tractor', brand: 'servis', title: 'Gold · Hercules Plus (Rear)', sizes: ['16.9-30', '18.4-30', '15.5-38'], type: 'Bias, tube type', use: 'Big tractors & Belarus' },
  { id: 'servis-longlife-front', vehicle: 'tractor', brand: 'servis', title: 'Longlife (Front)', sizes: ['6.00-16', '7.50-16', '7.50-20', '9.00-20 HD'], type: 'Bias, tube type', use: 'Easy steering in the field' },
  { id: 'servis-trolley', vehicle: 'tractor', brand: 'servis', title: 'Long Life Trolley', sizes: ['3.00-8', '3.50-8', '4.00-8'], type: 'Bias, tube type', use: 'Trolleys & wheel barrows' },
  { id: 'servis-cheetah', vehicle: 'motorcycle', brand: 'servis', title: 'Cheetah · Winner · Longlife', sizes: ['2.25-17', '2.50-17', '2.75-17', '3.00-17', '2.50-18', '2.75-18', '90/90-18'], type: 'Tube & tubeless', use: '70cc to 150cc bikes' },
  { id: 'servis-rickshaw', vehicle: 'rickshaw', brand: 'servis', title: 'Champion · Longlife', sizes: ['4.00-8', '135-10', '135-10 HP'], type: 'Bias, tube type', use: 'Rickshaw & CNG' },
  { id: 'servis-champion-dg', vehicle: 'lcv', brand: 'servis', title: 'Champion CG / DG · Bazuka', sizes: ['4.50-12', '5.00-12', '6.50-14', '7.50-16'], type: 'Bias, tube type', use: 'Suzuki pickup & loader' },
  { id: 'panther-kisaan-dost', vehicle: 'tractor', brand: 'panther', title: 'Supreme · Kisaan Dost · Fateh (Rear)', sizes: ['12.4/11-28', '13.6-28', '14.9/13-28', '16.9/14-30', '18.4/15-30'], type: 'Bias, tube type', use: 'Deep grip, heavy loads' },
  { id: 'panther-rhino', vehicle: 'tractor', brand: 'panther', title: 'Rhino (Rear)', sizes: ['15.5-38'], type: 'Bias, tube type', use: 'Large tractors' },
  { id: 'panther-haryali', vehicle: 'tractor', brand: 'panther', title: 'Haryali · Tractor Front', sizes: ['6.00-16', '7.50-16', '12.4-24 (4x4)'], type: 'Bias, tube type', use: 'Easy steering in the field' },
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
  { id: 'gtr-agri-gold', vehicle: 'tractor', brand: 'gtr', title: 'Agri Trac · Agri Gold (Front)', sizes: ['6.00-16', '7.50-16', '7.50-20', '9.00-20'], type: 'Bias, tube type', use: 'Easy steering in the field' },
  { id: 'gtr-black-cobra', vehicle: 'motorcycle', brand: 'gtr', title: 'Black Cobra · Hyper Sonic', sizes: ['2.25-17', '2.50-17', '3.00-17', '2.50-18', '2.75-18'], type: 'Bias, tube type', use: 'Daily use bikes' },
].sort((a, b) => VEHICLES.findIndex((v) => v.slug === a.vehicle) - VEHICLES.findIndex((v) => v.slug === b.vehicle))

// The shop sells tyres only (no fitting on site).
export const SERVICES = [
  { icon: 'car', title: 'Car & SUV tyres', text: 'Buy one tyre or a full set for your car, SUV or 4x4. Tell us your car and your budget and we will show you the options.' },
  { icon: 'bike', title: 'Bike, rickshaw & pickup tyres', text: 'Strong tyres for daily use, in common sizes for motorcycles, rickshaws, loaders and pickups.' },
  { icon: 'tractor', title: 'Tractor & truck tyres', text: 'Front, rear and trolley tyres for Massey, New Holland and Belarus tractors, plus truck and bus tyres.' },
  { icon: 'wholesale', title: 'Wholesale tyres', text: 'Special rates on bulk orders for tyre shops, workshops, transporters and farm owners.' },
  { icon: 'search', title: 'Help with tyre size', text: 'Not sure about your size? Send us your vehicle name or a photo of your old tyre and we will tell you the right one.' },
  { icon: 'shield', title: 'Company warranty', text: 'Servis, GTR and Panther tyres come with company warranty and a proper bill. Keep the bill safe, you will need it for any claim.' },
  { icon: 'phone', title: 'Prices on WhatsApp', text: 'Send your tyre size on WhatsApp to get today\'s price. We can also check stock before you come to the shop.' },
]

export const WHY = [
  { title: 'Original tyres', text: 'We are an authorised dealer of Servis, GTR and Panther. These tyres come with company warranty.' },
  { title: 'Dealer prices', text: 'Buy one tyre or a hundred at dealer rates. Ask for the price on WhatsApp before you come.' },
  { title: 'The right tyre for you', text: 'Tell us your vehicle, your load and the roads you drive on. We will suggest a tyre that suits your work and your budget.' },
  { title: 'Popular sizes in stock', text: 'We keep common car, bike, rickshaw and tractor sizes at the shop, so you can buy and take them home the same day.' },
]

export const STEPS = [
  { n: '01', title: 'Send your tyre size', text: 'The size is written on the side of your tyre. You can also send a photo or your vehicle name.' },
  { n: '02', title: 'Get the price', text: 'We send you the brands, prices and stock for your size on WhatsApp or on call.' },
  { n: '03', title: 'Pick up your tyres', text: 'Visit our shop, check the tyres yourself and take them home with a proper bill.' },
]

export const FAQ = [
  { q: 'Are your tyres original?', a: 'Yes, we sell new, original tyres. We are an authorised dealer of Servis, GTR and Panther.' },
  { q: 'Do I get a warranty?', a: 'Yes, you get the company warranty on Servis, GTR and Panther tyres. Terms are different for each brand, so ask us when you buy. For other brands, ask us about the warranty before you order. Please keep your bill, as you will need it for a claim.' },
  { q: 'What is the price of a tyre?', a: 'The price depends on the brand, size and pattern, and company rates change from time to time. Send us your size on WhatsApp and we will tell you today\'s price.' },
  { q: 'How do I find my tyre size?', a: 'Look at the side of your old tyre. Car sizes look like 185/65 R15, bike sizes look like 2.75-17 and tractor sizes look like 13.6-28. You can also send us a photo on WhatsApp.' },
  { q: 'Do you have tractor tyres?', a: 'Yes. We have front, rear and trolley tyres from Servis, GTR and Panther. Message us to check your size.' },
  { q: 'Do you fit tyres at the shop?', a: 'No, we only sell tyres. You can take them to your nearest tyre shop or workshop for fitting.' },
  { q: 'Do you give wholesale rates?', a: 'Yes. Tyre shops, workshops, transporters and farm owners can get special rates on bulk orders. Send us your sizes and quantity.' },
]

export const POSTS = [
  {
    slug: 'choosing-tractor-tyres',
    title: 'How to Choose the Right Tractor Tyre',
    category: 'Farm',
    date: '2026-12-02',
    read: '2 min',
    excerpt: 'Which size, which pattern and how many ply? Read this before you buy new tyres for your tractor.',
    body: [
      'A tractor tyre has a hard life. It pulls the plough in soft soil, carries a loaded trolley on the road and stands in the sun all day. The right tyre gives you better grip and saves diesel.',
      '## Rear tyres',
      'Rear tyres do the pulling, so look for deep lugs that hold the soil and throw off the mud. 13.6-28 and 14.9-28 are common sizes for medium tractors. Bigger tractors use sizes like 18.4-30 and 15.5-38.',
      '## Front tyres',
      'Front tyres have straight ribs, which keep the steering easy in the field. The common sizes are 6.00-16 and 7.50-16.',
      '## How many ply?',
      'A higher ply rating means the tyre can carry more weight. If you mostly pull loaded trolleys, buy a higher ply. For normal field work, follow your tractor manual.',
      '## Change both together',
      'Try to change both rear tyres at the same time. If one is new and the other is worn out, the tractor pulls unevenly and the new tyre wears faster.',
      'Still not sure? Send us a photo of your old tyre on WhatsApp. We will tell you the right size and the price in Servis, GTR and Panther.',
    ],
  },
  {
    slug: 'how-to-read-tyre-size',
    title: 'How to Read Your Tyre Size',
    category: 'Guides',
    date: '2026-11-28',
    read: '2 min',
    excerpt: 'What does 185/65 R15 mean? Learn to read the numbers on your tyre so you always buy the right size.',
    body: [
      'Every tyre has its size written on the side. On a car tyre you will see something like 185/65 R15 88H. Here is what each part means.',
      '## 185/65 R15',
      '185 is the width of the tyre in millimetres. 65 means the side of the tyre is 65% as high as the width. R means it is a radial tyre, and 15 is the size of the rim in inches.',
      '## 88H',
      '88 is the load index. It tells you how much weight the tyre can carry. H is the speed rating. Do not buy a tyre with a lower load or speed rating than your vehicle needs.',
      '## Motorcycle and tractor sizes',
      'On a bike tyre marked 2.75-17, the tyre is 2.75 inches wide and fits a 17 inch rim. Tractor sizes work the same way. A 13.6-28 tyre is 13.6 inches wide and fits a 28 inch rim.',
      'If the numbers are hard to read, send us a photo on WhatsApp and we will find your size.',
    ],
  },
  {
    slug: 'when-to-replace-tyres',
    title: 'When Should You Change Your Tyres?',
    category: 'Safety',
    date: '2026-11-20',
    read: '2 min',
    excerpt: 'Worn tyres slip on wet roads and can burst in the heat. Check your tyres for these five signs.',
    body: [
      'Many people wait for a burst or a puncture before they buy new tyres. That is dangerous, mostly on the motorway and in the rain. Check your tyres once a month for these signs.',
      '## 1. The tread is worn out',
      'Look inside the grooves for small raised bars. When the tread is level with these bars, the tyre is finished.',
      '## 2. Cracks on the side',
      'Our strong sun and heat dry out the rubber. If you see cracks on the side of the tyre, get it checked.',
      '## 3. A bulge',
      'A bulge usually comes from hitting a pothole or a speed breaker too fast. The tyre is damaged inside and can burst. Change it straight away.',
      '## 4. Shaking at speed',
      'If the steering shakes, the tyre may be worn unevenly or the wheel may need balancing. Have it checked at a workshop.',
      '## 5. The tyre is old',
      'Rubber gets hard with age, even if the tread looks fine. Find the four-digit date code on the side. For example, 2321 means the tyre was made in week 23 of 2021. Have tyres older than five years checked every year.',
    ],
  },
  {
    slug: 'tyre-pressure-summer',
    title: 'Tyre Pressure Tips for Summer',
    category: 'Maintenance',
    date: '2026-11-12',
    read: '1 min',
    excerpt: 'Hot roads are hard on tyres. Keep the right air pressure in summer to save petrol and avoid a burst.',
    body: [
      'In May and June our roads get very hot. The air inside the tyre expands and the pressure goes up. Low air is dangerous too, because a soft tyre gets hotter as it runs.',
      '## Check in the morning',
      'Check the air when the tyres are cold, before you start driving. After a long drive the reading will be higher than normal, so do not let air out of a hot tyre.',
      '## How much air?',
      'On most cars the right pressure is on a sticker inside the driver door. You can also find it in the owner manual. The number on the tyre itself is the maximum, so do not fill up to that.',
      '## Going on a long trip?',
      'Check all the tyres before you leave, and the spare one too. If your car is fully loaded, use the full-load pressure given on the sticker.',
    ],
  },
  {
    slug: 'motorcycle-tyre-care',
    title: 'How to Make Your Bike Tyres Last Longer',
    category: 'Two Wheels',
    date: '2026-11-04',
    read: '1 min',
    excerpt: 'Ride to work every day? These simple habits will help your bike tyres last longer and keep you safe.',
    body: [
      'A bike has only two tyres, so both need to be in good condition. Looking after them takes a few minutes a week.',
      '## Check the air every week',
      'Low air makes the bike heavy to turn, uses more petrol and wears out the tyre quickly. Check the front and rear tyres once a week.',
      '## Do not overload',
      'If you carry a passenger or goods, set the rear pressure given in your bike manual. For heavy daily use, ask us for a stronger tyre with a higher ply.',
      '## Change the tube too',
      'When you buy a new tube-type tyre, put in a new tube as well. An old tube can leak or tear, and a new one costs very little.',
    ],
  },
  {
    slug: 'tube-vs-tubeless',
    title: 'Tube or Tubeless Tyres: Which Is Better?',
    category: 'Guides',
    date: '2026-10-26',
    read: '1 min',
    excerpt: 'Tubeless tyres are now common on cars and new bikes. See which type is right for your vehicle.',
    body: [
      'A tube tyre has a separate rubber tube inside that holds the air. A tubeless tyre has no tube. It sits tight on the rim and holds the air itself.',
      '## Why people like tubeless',
      'With a nail puncture, a tubeless tyre usually loses air slowly, so you often have time to reach a puncture shop. The repair is quicker too.',
      '## When you need a tube',
      'Most spoke wheels on bikes cannot hold air without a tube. Many rickshaw, tractor and truck tyres are also tube type. They cost less and any puncture shop can repair them.',
      '## What should you buy?',
      'It depends on your rim. If the rim is made for tubeless, buy tubeless. If it is a tube-type rim, buy a good tube tyre and a new tube with it.',
    ],
  },
]

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/tyres', label: 'All tyres' },
  { to: '/vehicles', label: 'Shop by car' },
  { to: '/brands', label: 'Tyre brands' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export const waLink = (text = '') =>
  `https://wa.me/${SITE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const brandBySlug = (slug) => BRANDS.find((b) => b.slug === slug)
export const vehicleBySlug = (slug) => VEHICLES.find((v) => v.slug === slug)
