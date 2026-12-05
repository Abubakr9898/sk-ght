// Site photography. Current files are free-licence Unsplash photos (unsplash.com/license).
// Replace any of them with the client's own shop/stock photos by dropping a new file in
// src/assets/img/ with the same name.
import motoSunset from '../assets/img/moto-sunset.jpg'
import stackAlloy from '../assets/img/stack-alloy.jpg'
import stackGarage from '../assets/img/stack-garage.jpg'
import stackTread from '../assets/img/stack-tread.jpg'
import treadMacro from '../assets/img/tread-macro.jpg'
import treadSide from '../assets/img/tread-side.jpg'
import treadDark from '../assets/img/tread-dark.jpg'
import tractorPlough from '../assets/img/tractor-plough.jpg'
import tractorRear from '../assets/img/tractor-rear.jpg'
import tractorTread from '../assets/img/tractor-tread.jpg'
import tractorFront from '../assets/img/tractor-front.jpg'
import tractorHay from '../assets/img/tractor-hay.jpg'
import tractorSunset from '../assets/img/tractor-sunset.jpg'
// Pakistani truck art — Pexels licence (plate letters painted out; whole truck over a blurred backdrop).
import truckArt from '../assets/img/truck-art.jpg'
import truckArtMobile from '../assets/img/truck-art-mobile.jpg'
// Studio banner made from the official Servis rickshaw tyre shot.
import rickshawTyre from '../assets/img/rickshaw-tyre.jpg'

export const IMG = {
  motoSunset,
  stackAlloy, stackGarage, stackTread, treadMacro, treadSide, treadDark,
  tractorPlough, tractorRear, tractorTread, tractorFront, tractorHay, tractorSunset,
  truckArt, truckArtMobile, rickshawTyre,
}

// Official brand logos and product shots (from servistyres.com, gtr.com.pk, panthertyres.com).
import servisLogo from '../assets/brands/servis-logo.png'
import gtrLogo from '../assets/brands/gtr-logo.png'
import pantherLogo from '../assets/brands/panther-logo.png'
import pantherJandaar from '../assets/brands/panther-jandaar.webp'
import gtrCutout from '../assets/brands/gtr-thunder-max-cutout.webp'
import heroCar from '../assets/hero/gtr-honda.webp'
// Pakistani Massey Ferguson 240 (Millat) — Pexels licence.
import heroTractor from '../assets/hero/tractor-pk-mf240.webp'
// Massey Ferguson 275 — Pexels licence (photo mirrored, badge kept readable).
import pantherTractor from '../assets/hero/tractor-mf275.webp'
import heroPickup from '../assets/hero/gtr-jac.webp'
import gtrCarRight from '../assets/hero/gtr-honda-flip.webp'
// Car photos: Hilux & Sportage from Pexels/Unsplash (plates blurred); Corolla Altis photo from Toyota Ravi (toyotaravi.com), edges extended to fit the slide.
import heroHilux from '../assets/hero/hilux.webp'
import heroCorolla from '../assets/hero/corolla.webp'
import heroCorollaMobile from '../assets/hero/corolla-mobile.webp'
import heroSportage from '../assets/hero/sportage.webp'
// Hyundai Porter (Shehzore successor) loader — official Hyundai Nishat banner, background worker removed.
import porter from '../assets/hero/porter.webp'
import porterMobile from '../assets/hero/porter-mobile.webp'

export const HERO = { heroCar, heroTractor, heroPickup, heroHilux, heroCorolla, heroCorollaMobile, heroSportage }

export const LOGO = { servis: servisLogo, gtr: gtrLogo, panther: pantherLogo }


// Product shot for each RANGE id (file name = id).
const products = import.meta.glob('../assets/products/*.webp', { eager: true, import: 'default' })
export const PRODUCT = Object.fromEntries(
  Object.entries(products).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]),
)

export const SHOWCASE = [
  { src: PRODUCT['servis-champion'], brand: 'servis', alt: 'Servis Champion tractor tyre' },
  { src: pantherJandaar, brand: 'panther', alt: 'Panther Jaandar tyre' },
  { src: gtrCutout, brand: 'gtr', alt: 'GTR BG Thunder Max car tyre on an alloy rim' },
]

// Main product tyre shown for each brand.
export const BRAND_IMG = {
  servis: PRODUCT['servis-champion'],
  gtr: PRODUCT['gtr-thunder-max'],
  panther: PRODUCT['panther-kisaan-dost'],
}

// Big lifestyle banner per brand (brand pages).
// Vehicle sits on the right so it isn't hidden behind the text.
export const BRAND_BANNER = { servis: tractorRear, gtr: gtrCarRight, panther: pantherTractor }

export const POST_IMG = {
  'how-to-read-tyre-size': treadSide,
  'when-to-replace-tyres': treadMacro,
  'tyre-pressure-summer': stackAlloy,
  'motorcycle-tyre-care': motoSunset,
  'tube-vs-tubeless': stackTread,
  'choosing-tractor-tyres': tractorSunset,
}

// Shop-by-vehicle: the real tyre shown on each tile, and the photo at the top of the
// Tyres page when that vehicle is picked.
export const VEHICLE_TYRE = {
  tractor: 'servis-champion', car: 'gtr-thunder-max', suv: 'gtr-velotrak', motorcycle: 'servis-cheetah',
  rickshaw: 'servis-rickshaw', lcv: 'gtr-euro-load', truck: 'gtr-super-tiger',
}
export const VEHICLE_PHOTO = {
  tractor: HERO.heroTractor, car: HERO.heroCar, suv: HERO.heroSportage, motorcycle: IMG.motoSunset,
  rickshaw: IMG.rickshawTyre, lcv: porter, truck: IMG.truckArt,
}

// Phone-only header photo + band height (vw) where the wide banner doesn't suit a phone.
export const VEHICLE_PHOTO_MOBILE = {
  truck: { src: IMG.truckArtMobile, height: 115 },
  lcv: { src: porterMobile },
}
