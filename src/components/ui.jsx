import { useEffect, useState, useCallback, useRef } from 'react'
import Icon from './icons.jsx'
import { NATURE } from '../data/ananta.js'

/* ---------- toast bus ---------- */
export function toast(message) {
  window.dispatchEvent(new CustomEvent('ananta:toast', { detail: message }))
}

export function ToastHost() {
  const [items, setItems] = useState([])
  useEffect(() => {
    let id = 0
    const onToast = (e) => {
      const t = { id: ++id, msg: e.detail }
      setItems((prev) => [...prev, t].slice(-3))
      setTimeout(() => setItems((prev) => prev.filter((x) => x.id !== t.id)), 3200)
    }
    window.addEventListener('ananta:toast', onToast)
    return () => window.removeEventListener('ananta:toast', onToast)
  }, [])
  return (
    <div className="toast-host" role="status" aria-live="polite">
      {items.map((t) => (
        <div className="toast" key={t.id}>
          <Icon name="spark" />
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  )
}

/* ---------- demo action helper ---------- */
export const demo = (msg) => () => toast(msg)

/* ---------- avatar ---------- */
export function Avatar({ name, initials, hue = 158, size, status }) {
  const cls = size ? `av av--${size}` : 'av'
  return (
    <span
      className={cls}
      style={{
        background: `linear-gradient(140deg, hsl(${hue} 48% 38%), hsl(${hue} 55% 56%))`
      }}
      aria-label={name}
    >
      {initials}
      {status && <i className="av-status" />}
    </span>
  )
}

/* ---------- badges ---------- */
const badgeMap = {
  Completed: 'done',
  Reviewed: 'done',
  Submitted: 'progress',
  'In Progress': 'progress',
  Assigned: 'due',
  Draft: 'draft',
  Due: 'due',
  Overdue: 'over',
  New: 'new',
  Active: 'done',
  Paused: 'paused'
}

export function Badge({ children, tone }) {
  const t = tone || badgeMap[children] || 'draft'
  return <span className={`badge badge--${t}`}>{children}</span>
}

/* ---------- sheet ---------- */
export function Sheet({ open, onClose, title, kicker, children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])
  if (!open) return null
  return (
    <>
      <div className="scrim" onClick={onClose} />
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet-grab" />
        <div className="sheet-head">
          <div>
            {kicker && <div className="kicker" style={{ color: 'var(--emerald)', marginBottom: 6 }}>{kicker}</div>}
            <h3 className="sheet-title">{title}</h3>
          </div>
          <button className="sheet-close" onClick={onClose} aria-label="Close">
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </>
  )
}

/* ---------- section head ---------- */
export function SecHead({ kicker, title, action, onAction, dark }) {
  return (
    <div className="sec-head">
      <div>
        {kicker && <span className="kicker">{kicker}</span>}
        <h2 className="sec-title">{title}</h2>
      </div>
      {action && (
        <button className="sec-link" onClick={onAction}>
          {action} <Icon name="arrow" />
        </button>
      )}
    </div>
  )
}

/* ---------- progress bar ---------- */
export function Bar({ value, color }) {
  const [w, setW] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setW(value), 120)
    return () => clearTimeout(t)
  }, [value])
  return (
    <div className="bar">
      <i style={{ width: `${w}%`, background: color || undefined }} />
    </div>
  )
}

/* ---------- progress ring ---------- */
export function Ring({ value, size = 92, stroke = 8, color = 'var(--turquoise)', label, sub }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const [off, setOff] = useState(c)
  useEffect(() => {
    const t = setTimeout(() => setOff(c - (value / 100) * c), 150)
    return () => clearTimeout(t)
  }, [value, c])
  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke}
          stroke="rgba(26,36,34,0.1)" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.22,.61,.36,1)' }} />
      </svg>
      <div className="ring-label">
        <b>{label ?? `${value}%`}</b>
        {sub && <span>{sub}</span>}
      </div>
    </div>
  )
}

/* ---------- empty state ---------- */
export function Empty({ icon = 'leaf', title, children, image }) {
  return (
    <div className="empty">
      <img className="empty-thumb" src={image || NATURE.meadow} alt="" aria-hidden="true" />
      <div className="empty-icon"><Icon name={icon} /></div>
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  )
}

/* ---------- count-up number (respects reduced motion) ---------- */
export function useCountUp(target, duration = 1100, start = true) {
  const [val, setVal] = useState(0)
  const raf = useRef(null)
  useEffect(() => {
    if (!start) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setVal(target); return }
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * eased))
      if (p < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf.current)
  }, [target, duration, start])
  return val
}

/* ---------- date helpers ---------- */
export function fmtDay(iso) {
  if (!iso) return ''
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''))
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.round((d - today) / 86400000)
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
}

export function fmtTime(t) {
  if (!t) return ''
  const [h, m] = t.split(':').map(Number)
  const ap = h >= 12 ? 'PM' : 'AM'
  const hh = h % 12 === 0 ? 12 : h % 12
  return `${hh}:${String(m).padStart(2, '0')} ${ap}`
}

export function fmtDateLong(d = new Date()) {
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
}

export function greeting(h = new Date().getHours()) {
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  if (h < 21) return 'Good evening'
  return 'Good night'
}

/* ---------- client avatar from record ---------- */
export function ClientAv({ c, size, status }) {
  return <Avatar name={c.name} initials={c.initials} hue={c.hue} size={size} status={status} />
}

/* ---------- use local state persisted in-session ---------- */
export function useToggleList(initial = []) {
  const [list, setList] = useState(initial)
  const toggle = useCallback((id) => {
    setList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }, [])
  return [list, toggle]
}
