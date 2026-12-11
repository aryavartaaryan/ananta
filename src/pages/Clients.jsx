import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { Avatar, SecHead, Badge, Bar, Empty, toast, fmtDay, demo } from '../components/ui.jsx'
import { clients, NATURE, PHOTOS, TESTIMONIALS } from '../data/ananta.js'

const FILTERS = [
  { id: 'all', label: 'All journeys' },
  { id: 'active', label: 'Active' },
  { id: 'new', label: 'New' },
  { id: 'attention', label: 'Needs attention' },
  { id: 'paused', label: 'Paused' }
]

export default function Clients() {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [ti, setTi] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setTi((i) => (i + 1) % TESTIMONIALS.length), 7000)
    return () => clearInterval(t)
  }, [])

  const todayISO = new Date().toISOString().slice(0, 10)

  const list = useMemo(() => {
    let l = clients
    if (filter === 'active') l = l.filter((c) => c.status === 'active')
    if (filter === 'new') l = l.filter((c) => c.status === 'new')
    if (filter === 'paused') l = l.filter((c) => c.status === 'paused')
    if (filter === 'attention') {
      l = l.filter((c) => !c.nextSession || c.nextSession.slice(0, 10) > todayISO || c.status === 'paused')
    }
    if (q.trim()) {
      const s = q.toLowerCase()
      l = l.filter((c) =>
        c.name.toLowerCase().includes(s) ||
        c.areas.some((a) => a.toLowerCase().includes(s)) ||
        c.stage.toLowerCase().includes(s)
      )
    }
    return l
  }, [q, filter])

  const counts = {
    all: clients.length,
    active: clients.filter((c) => c.status === 'active').length,
    new: clients.filter((c) => c.status === 'new').length,
    paused: clients.filter((c) => c.status === 'paused').length,
    attention: clients.filter((c) => !c.nextSession || c.nextSession.slice(0, 10) > todayISO || c.status === 'paused').length
  }

  return (
    <div className="page clients-page">
      {/* header band */}
      <header className="cj-head">
        <div className="wrap">
          <div className="cj-head-row">
            <div>
              <span className="kicker" style={{ color: 'var(--emerald)' }}>Client journeys</span>
              <h1 className="display cj-title">Ten journeys,<br /><em>held with care.</em></h1>
              <p className="lead cj-lead">Every card is a story in motion — open one to see the whole arc.</p>
            </div>
            <div className="cj-head-art" aria-hidden="true">
              <img src={NATURE.river} alt="" className="cj-art-a" />
              <img src={PHOTOS.indoor} alt="" className="cj-art-b" />
            </div>
          </div>

          <div className="cj-tools">
            <label className="search cj-search">
              <Icon name="search" />
              <input className="input" placeholder="Search names, practice areas, stages…"
                value={q} onChange={(e) => setQ(e.target.value)} />
            </label>
            <div className="chip-row cj-chips">
              {FILTERS.map((f) => (
                <button key={f.id} className={`chip${filter === f.id ? ' on' : ''}`}
                  onClick={() => setFilter(f.id)}>
                  {f.label} <span className="chip-n">{counts[f.id]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* real testimonials from her live site */}
          <div className="cj-testi" aria-label="Client testimonials">
            <span className="cj-testi-label">Real words · from transformwithshanthi.vercel.app</span>
            <blockquote key={TESTIMONIALS[ti].id} className="cj-testi-quote">
              “{TESTIMONIALS[ti].text}”
            </blockquote>
            <div className="cj-testi-foot">
              <div>
                <b>{TESTIMONIALS[ti].name}</b>
                <span>{TESTIMONIALS[ti].place}</span>
              </div>
              <div className="cj-testi-dots">
                {TESTIMONIALS.map((t, i) => (
                  <button key={t.id} aria-label={`Testimonial ${i + 1}`}
                    className={i === ti ? 'on' : ''} onClick={() => setTi(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* grid */}
      <section className="wrap cj-grid-wrap">
        {list.length === 0 ? (
          <Empty icon="search" title="No journeys match">
            Try another name or clear the filters — every client is still here.
          </Empty>
        ) : (
          <div className="cj-grid stagger">
            {list.map((c) => {
              const next = c.nextSession ? fmtDay(c.nextSession.slice(0, 10)) : '—'
              const isNextToday = c.nextSession && c.nextSession.slice(0, 10) === todayISO
              return (
                <article key={c.id} className="cj-card" onClick={() => nav(`/clients/${c.id}`)}
                  role="button" tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && nav(`/clients/${c.id}`)}>
                  <i className="cj-stripe" style={{ background: `hsl(${c.hue} 45% 42%)` }} />
                  <div className="cj-card-top">
                    <Avatar name={c.name} initials={c.initials} hue={c.hue}
                      status={c.status === 'active'} />
                    <div className="cj-id">
                      <h3>{c.name}</h3>
                      <div className="cj-tags">
                        {c.areas.slice(0, 2).map((a) => <span key={a} className="tag">{a}</span>)}
                        {c.areas.length > 2 && <span className="tag tag--sand">+{c.areas.length - 2}</span>}
                      </div>
                    </div>
                    <span className={`cj-stage`} style={{ color: `hsl(${c.hue} 40% 34%)`, background: `hsl(${c.hue} 45% 92%)` }}>
                      {c.stage}
                    </span>
                  </div>

                  <p className="cj-goal">{c.goal}</p>

                  <div className="cj-progress">
                    <div className="cj-progress-labels">
                      <span>Journey progress</span>
                      <b className="num">{c.progress}%</b>
                    </div>
                    <Bar value={c.progress} color={`linear-gradient(90deg, hsl(${c.hue} 45% 40%), hsl(${c.hue} 55% 58%))`} />
                  </div>

                  <div className="cj-meta">
                    <span><Icon name="check" /> Last · {fmtDay(c.lastSession)}</span>
                    <span className={isNextToday ? 'cj-next-live' : ''}>
                      <Icon name="clock" /> Next · {next}
                    </span>
                  </div>

                  <div className="cj-actions" onClick={(e) => e.stopPropagation()}>
                    <button aria-label="Message" onClick={toast.bind(null, `Concept preview · message draft to ${c.name}`)}>
                      <Icon name="message" />
                    </button>
                    <button aria-label="Call" onClick={toast.bind(null, `Concept preview · calling ${c.name}`)}>
                      <Icon name="phone" />
                    </button>
                    <button aria-label="Schedule" onClick={() => nav('/sessions')}>
                      <Icon name="calendar" />
                    </button>
                    <button className="cj-open" onClick={() => nav(`/clients/${c.id}`)}>
                      Open <Icon name="arrow" />
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        <div className="cj-foot">
          <span className="demo-tag">Fictional demo clients</span>
          <p>Records, sessions and reflections in ANANTA’s preview are invented for demonstration.</p>
        </div>
      </section>
    </div>
  )
}
