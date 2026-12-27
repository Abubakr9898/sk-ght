// Blog and About photos: free-licence Unsplash photos (unsplash.com/license).
// Replace any of them with the shop's own photos by dropping a new file in src/assets/img/ with the same name.
import motoSunset from '../assets/img/moto-sunset.webp'
import stackAlloy from '../assets/img/stack-alloy.webp'
import stackGarage from '../assets/img/stack-garage.webp'
import stackTread from '../assets/img/stack-tread.webp'
import treadMacro from '../assets/img/tread-macro.webp'
import treadSide from '../assets/img/tread-side.webp'
import tractorSunset from '../assets/img/tractor-sunset.webp'
// Official brand logos (servistyres.com, gtr.com.pk, panthertyres.com). Panther: white letters made dark for the white theme.
import servisLogo from '../assets/brands/servis-logo.png'
import gtrLogo from '../assets/brands/gtr-logo.png'
import pantherLogo from '../assets/brands/panther-logo-dark.png'
// The other brand logos are from Wikipedia.
import yokohamaLogo from '../assets/brands/yokohama-logo.svg'
import michelinLogo from '../assets/brands/michelin-logo.svg'
import bridgestoneLogo from '../assets/brands/bridgestone-logo.svg'
import dunlopLogo from '../assets/brands/dunlop-logo.webp'
import continentalLogo from '../assets/brands/continental-logo.svg'
// Home slider photos, all from the car makers: Civic (Honda), Corolla, Hilux and Fortuner (Toyota), H6 (Haval), HS (MG).
import corolla from '../assets/hero/corolla.webp'
import corollaMobile from '../assets/hero/corolla-mobile.webp'
import civic from '../assets/hero/civic.webp'
import civicMobile from '../assets/hero/civic-mobile.webp'
import hilux from '../assets/hero/hilux-rocco.webp'
import hiluxMobile from '../assets/hero/hilux-rocco-mobile.webp'
import fortuner from '../assets/hero/fortuner.webp'
import fortunerMobile from '../assets/hero/fortuner-mobile.webp'
import haval from '../assets/hero/haval-h6.webp'
import havalMobile from '../assets/hero/haval-h6-mobile.webp'
import mg from '../assets/hero/mg-hs.webp'
import mgMobile from '../assets/hero/mg-hs-mobile.webp'
import porter from '../assets/vehicles/hyundai-porter-h-100.webp'

export const IMG = { stackGarage }
export const HERO = { corolla, corollaMobile, civic, civicMobile, hilux, hiluxMobile, fortuner, fortunerMobile, haval, havalMobile, mg, mgMobile }

// Brands without a logo file show their name as text instead.
export const LOGO = { servis: servisLogo, gtr: gtrLogo, panther: pantherLogo, yokohama: yokohamaLogo, michelin: michelinLogo, bridgestone: bridgestoneLogo, dunlop: dunlopLogo, continental: continentalLogo }

// Tiny blurred copies of the slider photos (built into the page), shown while the real photo loads.
export const HERO_BLUR = Object.fromEntries(Object.entries(import.meta.glob('../assets/hero/blur/*.webp', { eager: true, import: 'default', query: '?inline' })).map(([path, url]) => [path.split('/').pop().replace('.webp', ''), url]))

const byName = (files) => Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]))

// Tyre photo for each RANGE id (file name = id), from the makers' own websites.
export const PRODUCT = byName(import.meta.glob('../assets/products/*.webp', { eager: true, import: 'default' }))
// Vehicle photo for each model id (file name = make-model). Credits: src/data/credits.js.
// A model with no file here shows a plain icon, never another vehicle's photo.
export const VEHICLE = byName(import.meta.glob('../assets/vehicles/*.webp', { eager: true, import: 'default' }))
// Car company logos (Simple Icons, CC0). Companies without a file show their name as text.
export const MAKE_LOGO = byName(import.meta.glob('../assets/makes/*.svg', { eager: true, import: 'default', query: '?url' }))

export const BRAND_IMG = {
  servis: PRODUCT['servis-champion'], gtr: PRODUCT['gtr-thunder-max'], panther: PRODUCT['panther-trekker'],
  yokohama: PRODUCT['yokohama-v553'], michelin: PRODUCT['michelin-primacy-5'], bridgestone: PRODUCT['bridgestone-t001'],
  dunlop: PRODUCT['dunlop-lm705'], continental: PRODUCT['continental-pc6'],
}

// "Other vehicles" tiles on the home page.
export const TYPE_IMG = {
  motorcycle: VEHICLE['honda-bikes-cg-125'], rickshaw: PRODUCT['servis-rickshaw'], lcv: porter,
  truck: VEHICLE.truck, tractor: VEHICLE['massey-ferguson-mf-240'],
}

export const POST_IMG = {
  'how-to-read-tyre-size': treadSide,
  'when-to-replace-tyres': treadMacro,
  'tyre-pressure-summer': stackAlloy,
  'motorcycle-tyre-care': motoSunset,
  'tube-vs-tubeless': stackTread,
  'choosing-tractor-tyres': tractorSunset,
}
