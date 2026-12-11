import { useEffect, useRef, useState } from 'react'

/* ============================================================
   ANANTA · Hand-built SVG charts — animated, dependency-free
   ============================================================ */

const easeOut = 'cubic-bezier(.22,.61,.36,1)'

function useInView(ref, threshold = 0.25) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, threshold])
  return seen
}

/* ---------- line / area chart ---------- */
export function LineChart({ data, height = 180, color = '#50AAA0', fill = true, dark }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const w = 640
  const h = height
  const pad = { t: 16, r: 10, b: 26, l: 10 }
  const max = Math.max(...data.map((d) => d.value)) * 1.15
  const min = 0
  const pts = data.map((d, i) => {
    const x = pad.l + (i * (w - pad.l - pad.r)) / Math.max(data.length - 1, 1)
    const y = pad.t + (1 - (d.value - min) / (max - min)) * (h - pad.t - pad.b)
    return [x, y]
  })
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  const area = `${path} L${pts[pts.length - 1][0]},${h - pad.b} L${pts[0][0]},${h - pad.b} Z`
  const grid = dark ? 'rgba(241,237,227,.1)' : 'rgba(26,36,34,.08)'
  const lbl = dark ? 'rgba(241,237,227,.5)' : 'rgba(26,36,34,.45)'
  const gid = `lg-${color.replace('#', '')}`

  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} width="100%" height={height} preserveAspectRatio="none" role="img" aria-label="Trend chart">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0.02" />
        </linearGradient>
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((g) => (
        <line key={g} x1={pad.l} x2={w - pad.r}
          y1={pad.t + g * (h - pad.t - pad.b)} y2={pad.t + g * (h - pad.t - pad.b)}
          stroke={grid} strokeWidth="1" strokeDasharray={g === 1 ? '0' : '3 6'} />
      ))}
      {fill && (
        <path d={area} fill={`url(#${gid})`}
          style={{ opacity: seen ? 1 : 0, transition: `opacity .9s ${easeOut} .3s` }} />
      )}
      <path d={path} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        style={{
          strokeDasharray: 2000, strokeDashoffset: seen ? 0 : 2000,
          transition: `stroke-dashoffset 1.6s ${easeOut}`
        }} />
      {pts.map((p, i) => (
        <g key={i} style={{ opacity: seen ? 1 : 0, transition: `opacity .5s ${easeOut} ${0.5 + i * 0.08}s` }}>
          <circle cx={p[0]} cy={p[1]} r="4.5" fill={dark ? '#1b2836' : '#fff'} stroke={color} strokeWidth="2.5" />
          <text x={p[0]} y={h - 8} textAnchor="middle" fontSize="11" fontWeight="700" fill={lbl}
            fontFamily="Manrope, sans-serif">{data[i].label}</text>
        </g>
      ))}
    </svg>
  )
}

/* ---------- bar chart ---------- */
export function BarChart({ data, height = 170, color = '#24664E', unit = '', dark, highlight }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const w = 640
  const h = height
  const pad = { t: 14, r: 8, b: 26, l: 8 }
  const max = Math.max(...data.map((d) => d.value)) * 1.12
  const bw = (w - pad.l - pad.r) / data.length
  const grid = dark ? 'rgba(241,237,227,.1)' : 'rgba(26,36,34,.08)'
  const lbl = dark ? 'rgba(241,237,227,.5)' : 'rgba(26,36,34,.45)'
  return (
    <svg ref={ref} viewBox={`0 0 ${w} ${h}`} width="100%" height={height} role="img" aria-label="Bar chart">
      {[0, 0.5, 1].map((g) => (
        <line key={g} x1={pad.l} x2={w - pad.r}
          y1={pad.t + g * (h - pad.t - pad.b)} y2={pad.t + g * (h - pad.t - pad.b)}
          stroke={grid} strokeWidth="1" strokeDasharray={g === 1 ? '0' : '3 6'} />
      ))}
      {data.map((d, i) => {
        const bh = ((d.value / max) * (h - pad.t - pad.b))
        const x = pad.l + i * bw + bw * 0.22
        const bwid = bw * 0.56
        const y = h - pad.b - bh
        const isHi = highlight != null && i === highlight
        return (
          <g key={i}>
            <rect x={x} y={seen ? y : h - pad.b} width={bwid} height={seen ? bh : 0} rx={7}
              fill={isHi ? '#DDA96D' : color}
              style={{ transition: `all .9s ${easeOut} ${i * 0.07}s` }} />
            <text x={x + bwid / 2} y={h - 8} textAnchor="middle" fontSize="11" fontWeight="700"
              fill={isHi ? (dark ? '#DDA96D' : '#9a6b28') : lbl} fontFamily="Manrope, sans-serif">
              {d.label}
            </text>
            {seen && (
              <text x={x + bwid / 2} y={y - 6} textAnchor="middle" fontSize="11.5" fontWeight="800"
                fill={isHi ? '#DDA96D' : (dark ? 'rgba(241,237,227,.8)' : '#4c5a55')}
                fontFamily="Manrope, sans-serif"
                style={{ opacity: 0, animation: `fadeIn .5s ease ${0.6 + i * 0.07}s forwards` }}>
                {d.value}{unit}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

/* ---------- donut ---------- */
export function Donut({ segments, size = 168, thickness = 17, centerLabel, centerSub, dark }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const total = segments.reduce((s, x) => s + x.value, 0)
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  let acc = 0
  return (
    <div ref={ref} style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={dark ? 'rgba(241,237,227,.08)' : 'rgba(26,36,34,.07)'} strokeWidth={thickness} />
        {segments.map((s, i) => {
          const frac = s.value / total
          const len = frac * c
          const offset = acc
          acc += len
          return (
            <circle key={i} cx={size / 2} cy={size / 2} r={r} fill="none"
              stroke={s.color} strokeWidth={thickness} strokeLinecap="round"
              strokeDasharray={`${Math.max(len - 4, 0)} ${c - Math.max(len - 4, 0)}`}
              strokeDashoffset={-offset}
              style={{
                opacity: seen ? 1 : 0,
                transition: `opacity .7s ${easeOut} ${0.25 + i * 0.14}s`
              }} />
          )
        })}
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', textAlign: 'center'
      }}>
        <div>
          <div style={{
            fontFamily: 'Instrument Serif, Georgia, serif', fontSize: 34, lineHeight: 1,
            color: dark ? '#F1EDE3' : '#1A2422'
          }}>{centerLabel}</div>
          <div style={{
            fontSize: 9.5, fontWeight: 800, letterSpacing: '.14em', textTransform: 'uppercase',
            color: dark ? 'rgba(241,237,227,.55)' : '#7d8a84', marginTop: 4
          }}>{centerSub}</div>
        </div>
      </div>
    </div>
  )
}

/* ---------- horizontal ranked bars ---------- */
export function RankBars({ data, color = '#24664E', max: forcedMax, dark }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const max = forcedMax || Math.max(...data.map((d) => d.value))
  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
      {data.map((d, i) => (
        <div key={d.label}>
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
            fontSize: 12.5, fontWeight: 700, marginBottom: 5
          }}>
            <span style={{ color: dark ? 'rgba(241,237,227,.85)' : '#4c5a55' }}>{d.label}</span>
            <span className="num" style={{
              fontSize: 15, color: dark ? '#F1EDE3' : '#1A2422'
            }}>{d.value}</span>
          </div>
          <div style={{
            height: 9, borderRadius: 100,
            background: dark ? 'rgba(241,237,227,.1)' : 'rgba(26,36,34,.07)', overflow: 'hidden'
          }}>
            <i style={{
              display: 'block', height: '100%', borderRadius: 100,
              width: seen ? `${(d.value / max) * 100}%` : '0%',
              background: d.color || color,
              transition: `width 1s ${easeOut} ${i * 0.08}s`
            }} />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ---------- tag bubble field ---------- */
export function TagField({ tags, dark }) {
  const ref = useRef(null)
  const seen = useInView(ref)
  const max = Math.max(...tags.map((t) => t.count))
  const palette = ['#50AAA0', '#DDA96D', '#E9B9A4', '#6fc4ba', '#c98f4f', '#8fb8a6', '#25374B', '#C4703F']
  return (
    <div ref={ref} style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
      {tags.map((t, i) => {
        const s = 0.72 + (t.count / max) * 0.55
        return (
          <span key={t.tag} style={{
            fontSize: 12 * s, fontWeight: 700,
            padding: `${7 * s}px ${13 * s}px`,
            borderRadius: 100,
            color: dark ? '#0d2b25' : '#fff',
            background: palette[i % palette.length],
            opacity: seen ? 1 : 0,
            transform: seen ? 'none' : 'scale(.7)',
            transition: `all .6s ${easeOut} ${i * 0.06}s`,
            display: 'inline-flex', alignItems: 'center', gap: 7
          }}>
            {t.tag}
            <b style={{ fontSize: 10.5, opacity: 0.85 }}>{t.count}</b>
          </span>
        )
      })}
    </div>
  )
}

/* ---------- mini sparkline ---------- */
export function Spark({ values, color = '#50AAA0', w = 120, h = 36 }) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const pts = values.map((v, i) => [
    (i / (values.length - 1)) * w,
    h - 4 - ((v - min) / (max - min || 1)) * (h - 8)
  ])
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
  return (
    <svg width={w} height={h} aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
