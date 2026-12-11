import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { SecHead, Badge, Sheet, toast, Empty, fmtDay } from '../components/ui.jsx'
import { assignments, getClient, NATURE, PHOTOS } from '../data/ananta.js'

const STATUSES = ['Draft', 'Assigned', 'In Progress', 'Submitted', 'Reviewed']
const CATEGORIES = ['All', 'Journaling', 'Boundary Setting', 'Goal Discovery', 'Emotional Awareness', 'Self-Reflection', 'Relationship Reflection', 'Values Clarification', 'Personal Growth']

const statusTone = {
  Draft: 'draft',
  Assigned: 'due',
  'In Progress': 'progress',
  Submitted: 'progress',
  Reviewed: 'done'
}

export default function Growth() {
  const nav = useNavigate()
  const [status, setStatus] = useState('All')
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const [aiOpen, setAiOpen] = useState(false)

  const counts = useMemo(() => {
    const m = { All: assignments.length }
    STATUSES.forEach((s) => (m[s] = assignments.filter((a) => a.status === s).length))
    return m
  }, [])

  const list = assignments.filter(
    (a) => (status === 'All' || a.status === status) && (cat === 'All' || a.category === cat)
  )

  const openA = open ? assignments.find((a) => a.id === open) : null

  return (
    <div className="page gg-page">
      {/* header */}
      <header className="gg-head">
        <div className="wrap gg-head-inner">
          <div>
            <span className="kicker" style={{ color: 'var(--terracotta)' }}>Growth garden</span>
            <h1 className="display gg-title">Where small prompts<br /><em>become real change.</em></h1>
            <p className="lead" style={{ maxWidth: 460, marginTop: 12 }}>
              Assignments, journals and reflections — tended between sessions, harvested in the next one.
            </p>
          </div>
          <div className="gg-head-actions">
            <button className="btn btn--forest" onClick={toast.bind(null, 'Concept preview · assignment builder opens in v1')}>
              <Icon name="plus" /> New assignment
            </button>
            <button className="btn btn--ghost-dark" onClick={() => setAiOpen(true)}>
              <Icon name="spark" /> AVA suggests
            </button>
            <figure className="gg-award">
              <img src={PHOTOS.award} alt="Shanthi Akula receiving an honour" />
              <figcaption>
                <span className="kicker">Recognised work</span>
                <b>Certified · awarded · globally accredited</b>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* pipeline */}
        <div className="wrap">
          <div className="gg-pipeline">
            {STATUSES.map((s, i) => (
              <button key={s} className={`gg-stage${status === s ? ' on' : ''}`}
                onClick={() => setStatus(status === s ? 'All' : s)}>
                <span className="gg-stage-n num">{counts[s]}</span>
                <span className="gg-stage-l">{s}</span>
                {i < STATUSES.length - 1 && <i className="gg-stage-arrow" />}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* filters */}
      <div className="wrap gg-filters">
        <div className="chip-row">
          {CATEGORIES.map((c) => (
            <button key={c} className={`chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        {status !== 'All' && (
          <button className="gg-clear" onClick={() => setStatus('All')}>
            Status: {status} <Icon name="x" />
          </button>
        )}
      </div>

      {/* grid */}
      <section className="wrap">
        {list.length === 0 ? (
          <Empty icon="sprout" title="Nothing in this bed">
            Clear a filter — or plant something new with AVA’s recommendation.
          </Empty>
        ) : (
          <div className="gg-grid stagger">
            {list.map((a) => {
              const c = getClient(a.clientId)
              const isLate = a.status !== 'Reviewed' && a.status !== 'Submitted' && a.due < new Date().toISOString().slice(0, 10)
              return (
                <article key={a.id} className={`gg-card${a.status === 'Reviewed' ? ' reviewed' : ''}`}
                  onClick={() => setOpen(a.id)} role="button" tabIndex={0}>
                  <div className="gg-card-top">
                    <span className="tag tag--sand">{a.category}</span>
                    <span className={`badge badge--${statusTone[a.status]}`}>{a.status}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p className="gg-prompt">{a.prompt}</p>
                  {a.feedback && (
                    <div className="gg-feedback">
                      <Icon name="heart" />
                      <p>“{a.feedback}”</p>
                    </div>
                  )}
                  <div className="gg-card-foot">
                    <span className="gg-client">
                      <i className="gg-av" style={{ background: `hsl(${c.hue} 45% 42%)` }}>{c.initials}</i>
                      {c.name}
                    </span>
                    <span className={isLate ? 'gg-due late' : 'gg-due'}>
                      <Icon name="clock" /> {isLate ? 'Overdue · ' : 'Due '}{fmtDay(a.due)}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* AI recommendation preview */}
      <section className="wrap gg-ai-sec">
        <div className="gg-ai-panel">
          <img src={NATURE.meadow} alt="" />
          <div className="gg-ai-veil" />
          <div className="gg-ai-body">
            <span className="kicker"><Icon name="spark" /> AVA · assignment recommendation</span>
            <h3 className="display">Two prompts, picked from this week’s sessions.</h3>
            <div className="gg-ai-list">
              <div className="gg-ai-item">
                <b>“The sentence beneath the sentence”</b>
                <p>For Kavya — pairs with her boundary reps. ACT defusion, 8 minutes.</p>
                <button className="btn btn--sm btn--sunset" onClick={toast.bind(null, 'Assigned to Kavya Krishnan (demo)')}>
                  Assign
                </button>
              </div>
              <div className="gg-ai-item">
                <b>“The kind witness”</b>
                <p>For Rahul — third-person reframe of one hard moment this week.</p>
                <button className="btn btn--sm btn--sunset" onClick={toast.bind(null, 'Assigned to Rahul Verma (demo)')}>
                  Assign
                </button>
              </div>
            </div>
            <p className="gg-ai-note">Concept preview · suggestions are illustrative, never clinical directives.</p>
          </div>
        </div>
      </section>

      {/* detail sheet */}
      <Sheet open={!!openA} onClose={() => setOpen(null)}
        kicker={openA ? `${getClient(openA.clientId).name} · ${openA.category}` : ''}
        title={openA?.title || ''}>
        {openA && (
          <div className="gg-detail">
            <div className="gg-detail-meta">
              <span className={`badge badge--${statusTone[openA.status]}`}>{openA.status}</span>
              <span className="gg-due"><Icon name="clock" /> Assigned {fmtDay(openA.assigned)} · Due {fmtDay(openA.due)}</span>
            </div>
            <div className="gg-detail-prompt">
              <span className="kicker">The prompt</span>
              <p>{openA.prompt}</p>
            </div>
            {openA.feedback && (
              <div className="gg-feedback" style={{ marginTop: 14 }}>
                <Icon name="heart" />
                <p>“{openA.feedback}”</p>
              </div>
            )}
            <div className="gg-detail-actions">
              <button className="btn btn--ghost-dark" onClick={() => { setOpen(null); nav(`/clients/${openA.clientId}`) }}>
                <Icon name="users" /> Their journey
              </button>
              <button className="btn btn--primary" style={{ flex: 1 }}
                onClick={() => { setOpen(null); toast('Feedback sent (demo)') }}>
                <Icon name="send" /> Send feedback
              </button>
            </div>
            <p className="gg-detail-demo">Concept preview · actions are simulated.</p>
          </div>
        )}
      </Sheet>

      {/* AI suggestion sheet */}
      <Sheet open={aiOpen} onClose={() => setAiOpen(false)}
        kicker="AVA recommends" title="A prompt for each of them">
        <div className="gg-ai-sheet">
          <img src={NATURE.forest} alt="" />
          <div className="gg-ai-sheet-card">
            <span className="tag">Boundary Setting</span>
            <h4>The window exercise</h4>
            <p>For Ananya — notice one moment today when “no” wanted to say “sorry”. Write both versions.</p>
            <div className="gg-detail-actions">
              <button className="btn btn--ghost-dark" onClick={() => setAiOpen(false)}>Not now</button>
              <button className="btn btn--primary" style={{ flex: 1 }}
                onClick={() => { setAiOpen(false); toast('Assignment drafted for Ananya (demo)') }}>
                Assign to Ananya
              </button>
            </div>
          </div>
          <p className="gg-detail-demo">Concept preview · based on fictional demo data.</p>
        </div>
      </Sheet>
    </div>
  )
}
