// Site photography. Current files are free-licence Unsplash photos (unsplash.com/license).
// Replace any of them with the client's own shop/stock photos by dropping a new file in
// src/assets/img/ with the same name.
import offroadTyre from '../assets/img/offroad-tyre.jpg'
import carWheelDusk from '../assets/img/car-wheel-dusk.jpg'
import motoSunset from '../assets/img/moto-sunset.jpg'
import shopMechanic from '../assets/img/shop-mechanic.jpg'
import shopInterior from '../assets/img/shop-interior.jpg'
import stackAlloy from '../assets/img/stack-alloy.jpg'
import stackGarage from '../assets/img/stack-garage.jpg'
import stackTread from '../assets/img/stack-tread.jpg'
import treadMacro from '../assets/img/tread-macro.jpg'
import treadSide from '../assets/img/tread-side.jpg'
import treadDark from '../assets/img/tread-dark.jpg'
import suvTyre from '../assets/img/suv-tyre.jpg'
import motoWheel from '../assets/img/moto-wheel.jpg'
import tractorTyre from '../assets/img/tractor-tyre.jpg'
import tractorPlough from '../assets/img/tractor-plough.jpg'
import tractorRear from '../assets/img/tractor-rear.jpg'
import tractorGreen from '../assets/img/tractor-green.jpg'
import tractorTread from '../assets/img/tractor-tread.jpg'
import tractorFront from '../assets/img/tractor-front.jpg'
import tractorHay from '../assets/img/tractor-hay.jpg'
import tractorSunset from '../assets/img/tractor-sunset.jpg'
import tractorMud from '../assets/img/tractor-mud.jpg'

export const IMG = {
  offroadTyre, carWheelDusk, motoSunset, shopMechanic, shopInterior,
  stackAlloy, stackGarage, stackTread, treadMacro, treadSide, treadDark, suvTyre, motoWheel,
  tractorTyre, tractorPlough, tractorRear, tractorGreen, tractorTread, tractorFront, tractorHay, tractorSunset, tractorMud,
}

export const BRAND_IMG = {
  servis: tractorRear,
  gtr: carWheelDusk,
  panther: tractorGreen,
}

// Tyre range cards (keyed by RANGE id in site.js)
export const RANGE_IMG = {
  1: motoSunset, 2: motoWheel, 3: treadSide, 4: stackTread, 5: stackGarage, 6: stackAlloy,
  7: carWheelDusk, 8: carWheelDusk, 9: suvTyre, 10: offroadTyre, 11: stackGarage, 12: treadMacro,
  13: tractorTyre, 14: tractorMud, 15: tractorFront, 16: tractorHay,
}

export const POST_IMG = {
  'how-to-read-tyre-size': treadSide,
  'when-to-replace-tyres': treadMacro,
  'tyre-pressure-summer': stackAlloy,
  'motorcycle-tyre-care': motoSunset,
  'tube-vs-tubeless': stackTread,
  'choosing-tractor-tyres': tractorSunset,
}
