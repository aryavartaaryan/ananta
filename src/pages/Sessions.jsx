import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { SecHead, Badge, toast, fmtDay, fmtTime, Avatar } from '../components/ui.jsx'
import { BarChart, Spark } from '../components/charts.jsx'
import { sessions, getClient, NATURE, PHOTOS } from '../data/ananta.js'

const todayISO = new Date().toISOString().slice(0, 10)

function monthMatrix(base) {
  const y = base.getFullYear()
  const m = base.getMonth()
  const first = new Date(y, m, 1)
  const startPad = (first.getDay() + 6) % 7 // Monday-first
  const days = new Date(y, m + 1, 0).getDate()
  const cells = []
  for (let i = 0; i < startPad; i++) cells.push(null)
  for (let d = 1; d <= days; d++) {
    cells.push(`${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`)
  }
  return cells
}

export default function Sessions() {
  const nav = useNavigate()
  const [view, setView] = useState('agenda')
  const [selected, setSelected] = useState(todayISO)
  const [month, setMonth] = useState(() => new Date())

  const upcoming = sessions.filter((s) => s.status === 'upcoming').sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
  const completed = sessions.filter((s) => s.status === 'completed').sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))
  const next = upcoming[0]

  const byDate = useMemo(() => {
    const map = {}
    ;[...upcoming, ...completed].forEach((s) => {
      ;(map[s.date] = map[s.date] || []).push(s)
    })
    Object.values(map).forEach((l) => l.sort((a, b) => a.time.localeCompare(b.time)))
    return map
  }, [])

  const dates = Object.keys(byDate).sort()
  const selectedSessions = byDate[selected] || []
  const cells = monthMatrix(month)
  const monthLabel = month.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })

  const weekLoad = [
    { label: 'Mon', value: 5.5 }, { label: 'Tue', value: 6.5 }, { label: 'Wed', value: 4 },
    { label: 'Thu', value: 7 }, { label: 'Fri', value: 6 }, { label: 'Sat', value: 2.5 },
    { label: 'Sun', value: 0 }
  ]

  const SessionRow = ({ s, dim }) => {
    const c = getClient(s.clientId)
    return (
      <div className={`ss-row${dim ? ' done' : ''}`} onClick={() => nav(`/clients/${c.id}`)} role="button" tabIndex={0}>
        <span className="ss-time">
          <b className="num">{fmtTime(s.time).replace(' ', '')}</b>
          <small>{s.duration}m</small>
        </span>
        <i className="ss-rail"><em /></i>
        <div className="ss-body">
          <div className="ss-top">
            <Avatar name={c.name} initials={c.initials} hue={c.hue} size="sm" />
            <div className="ss-id">
              <b>{c.name}</b>
              <small>{s.type} · {s.mode}</small>
            </div>
            <Badge>{s.status === 'completed' ? 'Completed' : 'Upcoming'}</Badge>
          </div>
          <p className="ss-focus">{s.focus}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="page ss-page on-dark">
      <header className="ss-head">
        <div className="wrap">
          <div className="ss-head-grid">
            <div>
              <span className="kicker">Session studio</span>
              <h1 className="display ss-title">Where the work<br /><em>meets the calendar.</em></h1>
            </div>
            <figure className="ss-polaroid">
              <img src={PHOTOS.chair} alt="Shanthi Akula" />
              <figcaption>Beside you, every session</figcaption>
            </figure>
            <div className="ss-head-right">
              <div className="seg">
                <button className={view === 'agenda' ? 'on' : ''} onClick={() => setView('agenda')}>Agenda</button>
                <button className={view === 'calendar' ? 'on' : ''} onClick={() => setView('calendar')}>Calendar</button>
              </div>
              <button className="btn btn--sunset btn--sm" onClick={toast.bind(null, 'Concept preview · scheduling opens in v1')}>
                <Icon name="plus" /> New session
              </button>
            </div>
          </div>

          {/* stat strip */}
          <div className="ss-stats">
            <div className="ss-stat">
              <span className="kicker">Upcoming</span>
              <b className="num">{upcoming.length}</b>
              <Spark values={[3, 4, 5, 4, 6, 5, 7]} color="#6fc4ba" />
            </div>
            <div className="ss-stat">
              <span className="kicker">This week</span>
              <b className="num">17</b>
              <small>31.5 session-hours</small>
            </div>
            <div className="ss-stat ss-stat-next">
              <span className="kicker">Next up</span>
              {next ? (
                <>
                  <b className="ss-next-name">{getClient(next.clientId).name}</b>
                  <small>{fmtDay(next.date)} · {fmtTime(next.time)}</small>
                </>
              ) : <b className="num">—</b>}
            </div>
            <div className="ss-stat">
              <span className="kicker">Completed · 7d</span>
              <b className="num">{completed.filter((s) => s.date >= new Date(Date.now() - 6 * 864e5).toISOString().slice(0, 10)).length}</b>
              <small>of 12 planned</small>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap ss-body">
        {view === 'agenda' ? (
          <div className="ss-agenda stagger">
            <div className="ss-main-col">
              {dates.map((d) => (
                <section key={d}>
                  <div className="ss-datehead">
                    <h3>{fmtDay(d)}</h3>
                    <span>{byDate[d].length} session{byDate[d].length > 1 ? 's' : ''}</span>
                  </div>
                  {byDate[d].map((s) => <SessionRow key={s.id} s={s} dim={s.status === 'completed'} />)}
                </section>
              ))}
            </div>

            <aside className="ss-side">
              {next && (
                <div className="ss-prep card card--dark">
                  <span className="kicker">Session preparation</span>
                  <h4>{getClient(next.clientId).name}</h4>
                  <p className="ss-prep-type">{next.type} · {fmtDay(next.date)} {fmtTime(next.time)}</p>
                  <div className="ss-prep-block">
                    <span className="kicker">Focus</span>
                    <p>{next.focus}</p>
                  </div>
                  <div className="ss-prep-block">
                    <span className="kicker">Prep note</span>
                    <p>{next.prep}</p>
                  </div>
                  <button className="btn btn--primary btn--block btn--sm" onClick={() => nav(`/clients/${next.clientId}`)}>
                    <Icon name="users" /> Open client journey
                  </button>
                </div>
              )}

              <div className="card card--dark ss-load">
                <span className="kicker">Weekly load · hours</span>
                <BarChart data={weekLoad} height={150} color="#50AAA0" dark highlight={3} />
                <p className="ss-load-note">
                  <Icon name="zap" /> Thursday is the pinch point — consider rebalancing.
                </p>
              </div>

              <div className="ss-side-photo photo-card">
                <img src={NATURE.waterfall} alt="" />
                <div className="pc-body">
                  <span className="pc-kicker">Between sessions</span>
                  <p className="pc-title" style={{ fontSize: 19 }}>Protect one quiet hour tomorrow morning.</p>
                </div>
              </div>
            </aside>
          </div>
        ) : (
          <div className="ss-cal stagger">
            <div className="ss-cal-main card card--dark">
              <div className="ss-cal-head">
                <button className="ss-cal-nav" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1))}>
                  <Icon name="chevL" />
                </button>
                <h3>{monthLabel}</h3>
                <button className="ss-cal-nav" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1))}>
                  <Icon name="chevR" />
                </button>
              </div>
              <div className="ss-cal-dow">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => <span key={d}>{d}</span>)}
              </div>
              <div className="ss-cal-grid">
                {cells.map((d, i) => {
                  if (!d) return <span key={`p${i}`} className="ss-cal-cell empty-cell" />
                  const daySessions = byDate[d] || []
                  const isToday = d === todayISO
                  const isSel = d === selected
                  return (
                    <button key={d} className={`ss-cal-cell${isToday ? ' today' : ''}${isSel ? ' sel' : ''}`}
                      onClick={() => setSelected(d)}>
                      <b>{Number(d.slice(-2))}</b>
                      <span className="ss-cal-dots">
                        {daySessions.slice(0, 3).map((s, j) => (
                          <i key={j} className={s.status === 'completed' ? 'done' : ''} />
                        ))}
                      </span>
                    </button>
                  )
                })}
              </div>
              <p className="ss-cal-legend">
                <span><i /> upcoming</span>
                <span><i className="done" /> completed</span>
                <span className="demo-tag">Demo calendar</span>
              </p>
            </div>

            <div className="ss-cal-side card card--dark">
              <span className="kicker">{fmtDay(selected)}</span>
              <h3 className="ss-cal-side-title">
                {selected === todayISO ? 'Today’s sessions' : 'Sessions on this day'}
              </h3>
              {selectedSessions.length === 0 ? (
                <div className="ss-cal-none">
                  <Icon name="moon" />
                  <p>A clear day. Rest is productive too.</p>
                  <button className="btn btn--sm btn--ghost" onClick={toast.bind(null, 'Concept preview · buffer block created')}>
                    <Icon name="plus" /> Protect this day
                  </button>
                </div>
              ) : selectedSessions.map((s) => {
                const c = getClient(s.clientId)
                return (
                  <div className="ss-calsess" key={s.id}>
                    <span className="num ss-calsess-t">{fmtTime(s.time)}</span>
                    <div>
                      <b>{c.name}</b>
                      <small>{s.type} · {s.mode}</small>
                    </div>
                    <Badge>{s.status === 'completed' ? 'Completed' : 'Upcoming'}</Badge>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
