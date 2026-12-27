// "My list": tyres a customer wants a price for. Kept in the browser and sent on WhatsApp.
import { useSyncExternalStore } from 'react'

const KEY = 'sk-gth-list'
const subs = new Set()
const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(v) ? v.filter((x) => x?.id && x?.size && x?.qty > 0) : []
  } catch {
    return []
  }
}
let items = read()
const save = (next) => {
  items = next
  try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* private mode: list lasts until the page closes */ }
  subs.forEach((f) => f())
}
if (typeof window !== 'undefined') window.addEventListener('storage', (e) => { if (e.key === KEY) { items = read(); subs.forEach((f) => f()) } })

const same = (a, id, size) => a.id === id && a.size === size
export const addItem = (id, size, qty = 1) =>
  save(items.some((x) => same(x, id, size))
    ? items.map((x) => (same(x, id, size) ? { ...x, qty: Math.min(999, x.qty + qty) } : x))
    : [...items, { id, size, qty }])
export const setQty = (id, size, qty) => save(items.map((x) => (same(x, id, size) ? { ...x, qty: Math.max(1, Math.min(999, qty)) } : x)))
export const removeItem = (id, size) => save(items.filter((x) => !same(x, id, size)))
export const clearList = () => save([])
export const useList = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, () => items, () => items)
