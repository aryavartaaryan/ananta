import { useMemo, useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import {
  Avatar, Badge, Ring, Bar, Sheet, toast, Empty, fmtDay, fmtTime, SecHead
} from '../components/ui.jsx'
import { LineChart, Spark } from '../components/charts.jsx'
import {
  getClient, sessions, assignments, NATURE, PHOTOS, STAGES, stageColor,
  arcFor, clientPatterns
} from '../data/ananta.js'

const TRAJ_TONE = { rising: '#C4703F', steady: '#50AAA0', easing: '#24664E' }
const TRAJ_LABEL = { rising: 'Rising', steady: 'Steady', easing: 'Easing' }

const TABS = [
  { id: 'journey', label: 'Journey' },
  { id: 'sessions', label: 'Sessions' },
  { id: 'assignments', label: 'Assignments' },
  { id: 'notes', label: 'Notes & reflections' },
  { id: 'intake', label: 'Intake' }
]

export default function ClientProfile() {
  const { id } = useParams()
  const nav = useNavigate()
  const c = getClient(id)
  const [tab, setTab] = useState('journey')
  const [noteOpen, setNoteOpen] = useState(false)
  const [noteText, setNoteText] = useState('')

  const cSessions = useMemo(() => sessions.filter((s) => s.clientId === id), [id])
  const cAssign = useMemo(() => assignments.filter((a) => a.clientId === id), [id])
  const arc = useMemo(() => arcFor(id), [id])
  const pat = clientPatterns[id] ? clientPatterns[id][0] : null

  const celebrate = !!c && (c.progress >= 60 || c.sessionsCount >= 10)
  const [confetti, setConfetti] = useState(false)
  useEffect(() => {
    if (!celebrate) return
    setConfetti(true)
    const t = setTimeout(() => setConfetti(false), 3200)
    return () => clearTimeout(t)
  }, [celebrate, id])

  if (!c) {
    return (
      <div className="page" style={{ paddingTop: 60 }}>
        <div className="wrap">
          <Empty icon="users" title="Journey not found">
            This client record doesn’t exist in the demo workspace.
            <div style={{ marginTop: 16 }}>
              <Link to="/clients" className="btn btn--primary btn--sm">Back to journeys</Link>
            </div>
          </Empty>
        </div>
      </div>
    )
  }

  const nextS = cSessions.find((s) => s.status === 'upcoming')
  const doneS = cSessions.filter((s) => s.status === 'completed')

  const saveNote = () => {
    if (!noteText.trim()) return
    setNoteOpen(false)
    setNoteText('')
    toast('Note saved to the journey (demo)')
  }

  return (
    <div className="page cp-page" style={{ ['--hue']: c.hue }}>
      {/* ---------- cover ---------- */}
      <header className="cp-cover">
        <img src={NATURE.lake} alt="" />
        <div className="cp-cover-veil" />
        <div className="wrap cp-cover-inner">
          <button className="cp-back" onClick={() => nav('/clients')}>
            <Icon name="chevL" /> All journeys
          </button>
          <div className="cp-idblock">
            <Avatar name={c.name} initials={c.initials} hue={c.hue} size="xl" />
            <div>
              <div className="cp-badges">
                <span className="cp-stage" style={{ background: stageColor(c.stage), color: '#fff' }}>{c.stage}</span>
                <Badge>{c.status === 'active' ? 'Active' : c.status === 'new' ? 'New' : 'Paused'}</Badge>
                <span className="cp-since">Since {c.since} · {c.sessionsCount} sessions</span>
              </div>
              <h1 className="display cp-name">{c.name}</h1>
              <div className="cp-areas">
                {c.areas.map((a) => <span key={a} className="tag">{a}</span>)}
              </div>
            </div>
          </div>
          <div className="cp-cover-actions">
            <button className="btn btn--sm btn--light" onClick={toast.bind(null, `Concept preview · message to ${c.name}`)}>
              <Icon name="message" /> Message
            </button>
            <button className="btn btn--sm btn--light" onClick={toast.bind(null, `Concept preview · calling ${c.name}`)}>
              <Icon name="phone" /> Call
            </button>
            <button className="btn btn--sm btn--sunset" onClick={() => nav('/sessions')}>
              <Icon name="calendar" /> Schedule
            </button>
            <button className="btn btn--sm btn--ghost" onClick={() => setNoteOpen(true)}>
              <Icon name="note" /> Add note
            </button>
          </div>
        </div>
      </header>

      {/* ---------- tabs ---------- */}
      <div className="cp-tabsbar">
        <div className="wrap">
          <div className="chip-row hide-scroll">
            {TABS.map((t) => (
              <button key={t.id} className={`chip${tab === t.id ? ' on' : ''}`} onClick={() => setTab(t.id)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- body ---------- */}
      <div className="wrap cp-body">
        <div className="cp-main">
          {tab === 'journey' && (
            <div className="cp-panel stagger">
              {celebrate && (
                <div className="cp-celebrate">
                  <span className="cp-celebrate-ic">✦</span>
                  <div>
                    <span className="kicker">A quiet celebration</span>
                    <p>
                      <b>{c.name}</b> has reached <b className="num">{c.progress}%</b> —{' '}
                      <b className="num">{c.sessionsCount}</b> sessions held together. The work is
                      showing.
                    </p>
                  </div>
                </div>
              )}

              <div className="cp-quotes">
                <div className="card cp-quote-card">
                  <span className="kicker">What brings them here</span>
                  <p className="quote">{c.concern}</p>
                </div>
                <div className="card cp-quote-card cp-quote-goal">
                  <span className="kicker">The goal they named</span>
                  <p className="quote">{c.goal}</p>
                </div>
              </div>

              {/* ---------- transformation arc ---------- */}
              <SecHead kicker="Self-rated, session by session" title="Transformation arc" />
              {arc && arc.points.length >= 4 ? (
                <div className="card cp-arc-card">
                  <div className="cp-arc-legend">
                    <span><i style={{ background: `hsl(${c.hue} 50% 46%)` }} /> Self-rating (1–10)</span>
                    <span className="demo-tag">Concept preview</span>
                  </div>
                  <LineChart data={arc.points} height={200} color={`hsl(${c.hue} 50% 46%)`} />
                  <div className="cp-arc-miles hide-scroll">
                    {arc.milestones.map((m, i) => (
                      <button key={i} className="chip" onClick={() => toast(m.story)}>
                        <span className="cp-arc-mile-n num">{m.i + 1}</span> {m.label}
                      </button>
                    ))}
                  </div>
                  <p className="cp-arc-foot">Tap a milestone to hear its story · simulated from demo timeline data.</p>
                </div>
              ) : (
                <div className="card">
                  <Empty icon="sprout" title="The journey is just beginning">
                    The arc appears after four sessions — for now, every line is still being written.
                  </Empty>
                </div>
              )}

              {/* ---------- pattern in progress ---------- */}
              <SecHead kicker="Simulated insight" title="Pattern in progress" />
              {pat ? (
                <article className="card cp-pat">
                  <div className="cp-pat-top">
                    <span className="cp-pat-type">{pat.type}</span>
                    <span className="demo-tag">Concept preview</span>
                  </div>
                  <h4 className="cp-pat-name">{pat.name}</h4>
                  <p className="cp-pat-evi">
                    <b className="num">{pat.mentions}</b> mentions across {pat.window} · {pat.sources}
                  </p>
                  <div className="cp-pat-mid">
                    <Spark values={pat.spark} color={TRAJ_TONE[pat.trajectory] || '#50AAA0'} w={120} h={36} />
                    <span className="cp-pat-state" style={{ color: TRAJ_TONE[pat.trajectory] }}>
                      {TRAJ_LABEL[pat.trajectory]} · {pat.confidence}% confidence
                    </span>
                  </div>
                  <p className="cp-pat-focus"><span>Suggested next focus</span>{pat.focus}</p>
                  <button className="btn btn--sm btn--forest" onClick={() => nav(`/ava?brief=${c.id}`)}>
                    <Icon name="spark" /> Discuss with AVA
                  </button>
                </article>
              ) : (
                <div className="card">
                  <Empty icon="eye" title="No pattern detected yet">
                    Signals appear once AVA has four sessions to look across.
                  </Empty>
                </div>
              )}

              <SecHead kicker="The story so far" title="Journey timeline" />
              <div className="card">
                <div className="tl">
                  {[...c.timeline].sort((a, b) => b.date.localeCompare(a.date)).map((t, i) => (
                    <div className="tl-item" key={i}>
                      <span className="tl-dot" data-kind={t.type} />
                      <span className="tl-date">{fmtDay(t.date)}</span>
                      <h4 className="tl-title">{t.title}</h4>
                      <p className="tl-body">{t.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'sessions' && (
            <div className="cp-panel stagger">
              <SecHead kicker={`${cSessions.length} recorded`} title="Session history" />
              <div className="card">
                {cSessions.length === 0 ? <Empty icon="calendar" title="No sessions yet" /> :
                  cSessions.map((s) => (
                    <div className="row" key={s.id}>
                      <span className="cp-sess-date">
                        <b className="num">{new Date(s.date + 'T00:00:00').getDate()}</b>
                        <small>{new Date(s.date + 'T00:00:00').toLocaleDateString('en-GB', { month: 'short' })}</small>
                      </span>
                      <div className="row-main">
                        <p className="row-title">{s.type} · {s.focus}</p>
                        <span className="row-sub">
                          {fmtTime(s.time)} · {s.duration} min · {s.mode}
                          {s.notes ? ` — ${s.notes}` : ''}
                        </span>
                      </div>
                      <Badge>{s.status === 'completed' ? 'Completed' : 'Upcoming'}</Badge>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {tab === 'assignments' && (
            <div className="cp-panel stagger">
              <SecHead kicker={`${cAssign.length} given`} title="Growth assignments" />
              <div className="cp-assign-grid">
                {cAssign.length === 0 ? (
                  <div className="card"><Empty icon="sprout" title="Nothing assigned yet" /></div>
                ) : cAssign.map((a) => (
                  <article className="card cp-assign" key={a.id}>
                    <div className="cp-assign-top">
                      <span className="tag tag--sand">{a.category}</span>
                      <Badge>{a.status}</Badge>
                    </div>
                    <h4>{a.title}</h4>
                    <p>{a.prompt}</p>
                    <div className="cp-assign-foot">
                      <span><Icon name="clock" /> Due {fmtDay(a.due)}</span>
                      {a.feedback && <em>“{a.feedback}”</em>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === 'notes' && (
            <div className="cp-panel stagger">
              <SecHead kicker="Practitioner only" title="Notes & reflections"
                action="Add note" onAction={() => setNoteOpen(true)} />
              <div className="cp-notes">
                <div className="card">
                  <span className="kicker" style={{ color: 'var(--emerald)' }}>Session notes</span>
                  {c.notes.length === 0 ? <Empty icon="note" title="No notes yet" /> :
                    c.notes.map((n, i) => (
                      <div className="row" key={i}>
                        <span className="cp-note-date">{fmtDay(n.date)}</span>
                        <p className="row-main cp-note-text">{n.text}</p>
                      </div>
                    ))}
                </div>
                <div className="card cp-reflections">
                  <span className="kicker" style={{ color: 'var(--sunset-deep)' }}>Their own words</span>
                  {c.reflections.length === 0 ? (
                    <Empty icon="heart" title="No reflections shared" >
                      When clients journal in Growth Garden, their words appear here.
                    </Empty>
                  ) : c.reflections.map((r, i) => (
                    <div className="cp-reflection" key={i}>
                      <span className="tl-date">{fmtDay(r.date)}</span>
                      <p className="quote">“{r.text}”</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'intake' && (
            <div className="cp-panel stagger">
              <SecHead kicker="Collected at the beginning" title="Intake overview" />
              <div className="cp-intake">
                {[
                  ['Source', c.intake.source],
                  ['Presenting energy', c.intake.energy],
                  ['Sleep', c.intake.sleep],
                  ['Support system', c.intake.support]
                ].map(([k, v]) => (
                  <div className="stat" key={k}>
                    <span className="kicker">{k}</span>
                    <small style={{ marginTop: 8, fontSize: 14 }}>{v}</small>
                  </div>
                ))}
                <div className="card cp-intake-notes">
                  <span className="kicker" style={{ color: 'var(--emerald)' }}>Practitioner note</span>
                  <p className="quote" style={{ marginTop: 10 }}>{c.intake.notes}</p>
                  <div className="cp-contact">
                    <span><Icon name="mail" /> {c.email}</span>
                    <span><Icon name="phone" /> {c.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ---------- side ---------- */}
        <aside className="cp-side stagger">
          <figure className="cp-therapist">
            <img src={PHOTOS.marble} alt="Shanthi Akula" />
            <figcaption>
              <span className="kicker">In the room with you</span>
              <b>Shanthi Akula</b>
            </figcaption>
          </figure>

          <div className="card cp-side-progress">
            <div className="cp-ring-row">
              <Ring value={c.progress} color={`hsl(${c.hue} 50% 46%)`} sub="journey" />
              <div>
                <span className="kicker">Progress</span>
                <p className="cp-side-text">Self-reported and practitioner-observed movement toward the named goal.</p>
              </div>
            </div>
            <div className="cp-mini-stats">
              <div><b className="num">{c.sessionsCount}</b><span>Sessions</span></div>
              <div><b className="num">{doneS.length}</b><span>Recent</span></div>
              <div><b className="num">{cAssign.filter(a => a.status === 'Reviewed').length}</b><span>Reviewed</span></div>
            </div>
          </div>

          {nextS && (
            <div className="card cp-next-card">
              <span className="kicker" style={{ color: 'var(--emerald)' }}>Next appointment</span>
              <h4 className="cp-next-title">{nextS.type}</h4>
              <p className="cp-next-when">
                {fmtDay(nextS.date)} · {fmtTime(nextS.time)} · {nextS.mode}
              </p>
              <div className="cp-next-prep">
                <span className="kicker">Prep note</span>
                <p>{nextS.prep}</p>
              </div>
              <button className="btn btn--primary btn--block btn--sm" onClick={() => nav('/sessions')}>
                <Icon name="play" /> Open session prep
              </button>
            </div>
          )}

          <div className="card cp-side-tip">
            <span className="kicker" style={{ color: 'var(--sunset-deep)' }}>AVA insight</span>
            <p>Ask AVA for a session brief on {c.name.split(' ')[0]} — she’ll weave sessions, assignments and reflections into one page.</p>
            <button className="btn btn--sm btn--forest" onClick={() => nav('/ava')}>
              <Icon name="spark" /> Brief me
            </button>
          </div>
        </aside>
      </div>

      {/* ---------- milestone confetti ---------- */}
      {confetti && (
        <div className="cp-confetti" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <i key={i} style={{
              left: `${(i * 5.6 + 3) % 100}%`,
              animationDelay: `${(i % 6) * 0.14}s`,
              animationDuration: `${2.2 + (i % 4) * 0.35}s`,
              background: ['#DDA96D', '#50AAA0', '#E9B9A4', '#24664E', '#F1EDE3'][i % 5]
            }} />
          ))}
        </div>
      )}

      {/* ---------- add note sheet ---------- */}
      <Sheet open={noteOpen} onClose={() => setNoteOpen(false)}
        kicker="Practitioner note" title={`A note on ${c.name}`}>
        <textarea className="textarea" placeholder="What do you want to remember about this moment in their journey?"
          value={noteText} onChange={(e) => setNoteText(e.target.value)} />
        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <button className="btn btn--ghost-dark" onClick={() => setNoteOpen(false)}>Cancel</button>
          <button className="btn btn--primary" style={{ flex: 1 }} onClick={saveNote}>
            <Icon name="check" /> Save note
          </button>
        </div>
        <p style={{ marginTop: 12, fontSize: 11.5, color: 'var(--ink-faint)' }}>
          Concept preview — notes are not persisted in this demo.
        </p>
      </Sheet>
    </div>
  )
}
