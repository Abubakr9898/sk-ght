import { useEffect, useId, useRef, useState } from 'react'
import Icon from './Icon.jsx'

// Our own dropdown in place of the browser's. Works with mouse, touch and keyboard
// (arrows, Home/End, Enter, Escape, and typing the first letters).
// options: [{ value, label, note?, img?, contain? }]
export default function Select({ label, value, options, onChange, placeholder = 'Select', disabled = false, className = '' }) {
  const id = useId()
  const box = useRef(null)
  const list = useRef(null)
  const typed = useRef({ text: '', at: 0 })
  const [open, setOpen] = useState(false)
  const [up, setUp] = useState(false)
  const [hot, setHot] = useState(0)
  const chosen = options.find((o) => o.value === value)
  const hasImages = options.some((o) => o.img)

  const show = () => {
    if (disabled) return
    const r = box.current.getBoundingClientRect()
    const below = window.innerHeight - r.bottom
    setUp(below < 260 && r.top > below)
    setHot(Math.max(0, options.findIndex((o) => o.value === value)))
    setOpen(true)
  }
  const pick = (o) => { onChange(o.value); setOpen(false) }

  useEffect(() => {
    if (!open) return
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [open])

  // Keep the highlighted option in view by scrolling the list only, never the page.
  useEffect(() => {
    const ul = list.current
    const li = ul?.children[hot]
    if (!open || !li) return
    if (li.offsetTop < ul.scrollTop) ul.scrollTop = li.offsetTop - 6
    else if (li.offsetTop + li.offsetHeight > ul.scrollTop + ul.clientHeight) ul.scrollTop = li.offsetTop + li.offsetHeight - ul.clientHeight + 6
  }, [hot, open])

  const onKeyDown = (e) => {
    const last = options.length - 1
    if (e.key === 'Tab') { setOpen(false); return }
    if (e.key === 'Escape') { if (open) { e.preventDefault(); setOpen(false) } return }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' '].includes(e.key)) {
      e.preventDefault()
      if (!open) show()
      else if (e.key === 'ArrowDown') setHot(Math.min(last, hot + 1))
      else if (e.key === 'ArrowUp') setHot(Math.max(0, hot - 1))
      else if (e.key === 'Home') setHot(0)
      else if (e.key === 'End') setHot(last)
      else if (options[hot]) pick(options[hot])
      return
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = typed.current
      t.text = e.timeStamp - t.at < 700 ? t.text + e.key.toLowerCase() : e.key.toLowerCase()
      t.at = e.timeStamp
      const n = options.findIndex((o) => o.label.toLowerCase().startsWith(t.text))
      if (n < 0) return
      if (!open) show()
      setHot(n)
    }
  }

  return (
    <div className={`field select ${className}`} ref={box}>
      <span id={`${id}-l`}>{label}</span>
      <button type="button" className="select__btn" role="combobox" aria-haspopup="listbox" aria-expanded={open} aria-controls={`${id}-list`} aria-labelledby={`${id}-l ${id}-v`} aria-activedescendant={open ? `${id}-${hot}` : undefined} disabled={disabled} onClick={() => (open ? setOpen(false) : show())} onKeyDown={onKeyDown}>
        {chosen?.img && <img src={chosen.img} alt="" />}
        <span id={`${id}-v`} className={chosen ? '' : 'is-empty'}>{chosen ? chosen.label : placeholder}</span>
        <Icon name="down" size={18} strokeWidth={2.2} />
      </button>
      {open && (
        <ul id={`${id}-list`} ref={list} role="listbox" aria-labelledby={`${id}-l`} className={`select__list ${up ? 'select__list--up' : ''}`}>
          {options.map((o, i) => (
            <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o.value === value} className={i === hot ? 'is-hot' : ''} onPointerMove={() => i !== hot && setHot(i)} onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
              {o.img ? <img src={o.img} alt="" /> : hasImages && <i className="select__gap" />}
              <span>{o.label}{o.note && <small>{o.note}</small>}</span>
              {o.value === value && <Icon name="check" size={18} strokeWidth={2.4} />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
