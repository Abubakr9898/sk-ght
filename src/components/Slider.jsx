import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

// Shared slider behaviour: autoplay, pause, arrows and finger swipe.
// Autoplay runs even with the mouse on the slider. It waits only during keyboard use or after the pause button,
// and never starts if the visitor prefers less motion.
// waiting = the next photo is still loading, so stay on this slide until it is ready.
export function useSlider(count, ms) {
  // from = the slide that is leaving, dir = 1 forwards or -1 backwards (used by sideways sliders).
  const [{ at, from, dir }, setPos] = useState({ at: 0, from: -1, dir: 1 })
  const [playing, setPlaying] = useState(() => typeof window !== 'undefined' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [held, setHeld] = useState(false)
  const [waiting, setWaiting] = useState(false)
  const shownAt = useRef(0)
  const touch = useRef(null)
  const go = (n) => setPos((p) => {
    const next = (n + count) % count
    return next === p.at ? p : { at: next, from: p.at, dir: n < p.at ? -1 : 1 }
  })

  useEffect(() => { shownAt.current = Date.now() }, [at])
  useEffect(() => {
    if (!playing || held || waiting) return
    const left = Math.max(600, ms - (Date.now() - shownAt.current))
    const t = setTimeout(() => setPos((p) => ({ at: (p.at + 1) % count, from: p.at, dir: 1 })), left)
    return () => clearTimeout(t)
  }, [at, playing, held, waiting, count, ms])

  const bind = {
    onFocus: (e) => { if (e.target.matches(':focus-visible')) setHeld(true) },
    onBlur: () => setHeld(false),
    onTouchStart: (e) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } },
    onTouchEnd: (e) => {
      const s = touch.current
      touch.current = null
      if (!s) return
      const dx = e.changedTouches[0].clientX - s.x
      const dy = e.changedTouches[0].clientY - s.y
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) go(at + (dx < 0 ? 1 : -1))
    },
  }
  // Phones and tablets: a tap on the slide (not on a button or link) shows the next one.
  const tapNext = (e) => {
    if (e.target.closest('a, button')) return
    if (window.matchMedia('(max-width: 1199px), (hover: none) and (pointer: coarse)').matches) go(at + 1)
  }
  return { at, from, dir, go, playing, setPlaying, setWaiting, bind, tapNext }
}

export function SliderNav({ slider, labels }) {
  const { at, go, playing, setPlaying } = slider
  return (
    <div className="slider-nav">
      <button type="button" onClick={() => go(at - 1)} aria-label="Previous slide"><Icon name="arrow" size={20} className="flip" /></button>
      <div className="slider-nav__dots">
        {labels.map((l, i) => <button key={l} type="button" className={i === at ? 'is-active' : ''} onClick={() => go(i)} aria-label={`Show ${l}`} aria-current={i === at || undefined}><span /></button>)}
      </div>
      <button type="button" onClick={() => go(at + 1)} aria-label="Next slide"><Icon name="arrow" size={20} /></button>
      <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Stop slider' : 'Play slider'}><Icon name={playing ? 'pause' : 'play'} size={18} /></button>
    </div>
  )
}
