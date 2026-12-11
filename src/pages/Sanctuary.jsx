import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { Avatar, SecHead, toast, demo, fmtDay, fmtTime, fmtDateLong, greeting, Bar, useCountUp } from '../components/ui.jsx'
import {
  PHOTOS, NATURE, clients, sessions, followups, assignments, activities,
  reminders, encouragements, getClient, BRAND_QUOTE, CALENDLY, weeklyReport
} from '../data/ananta.js'

const FILMSTRIP = [
  ['mountain', PHOTOS.mountain], ['saree', PHOTOS.saree], ['indoor', PHOTOS.indoor],
  ['rock', PHOTOS.rock], ['award', PHOTOS.award], ['profile', PHOTOS.profile],
  ['marble', PHOTOS.marble], ['chair', PHOTOS.chair], ['floral', PHOTOS.floral]
]

function WeeklyIntelligence() {
  const s1 = useCountUp(weeklyReport.stats[0].value)
  const s2 = useCountUp(weeklyReport.stats[1].value, 1100)
  const s3 = useCountUp(weeklyReport.stats[2].value, 1100)
  const s4 = useCountUp(weeklyReport.stats[3].value, 1100)
  const vals = [s1, s2, s3, s4]
  return (
    <section className="wrap sx-weekly-sec" aria-label="Weekly practice intelligence">
      <div className="sx-weekly">
        <img className="sx-weekly-bg" src={NATURE.meadow} alt="" aria-hidden="true" />
        <div className="sx-weekly-veil" />
        <div className="sx-weekly-body">
          <div className="sx-weekly-top">
            <div>
              <span className="kicker">Weekly practice intelligence</span>
              <h2 className="sx-weekly-title">Your week, <em>beautifully summarised.</em></h2>
            </div>
            <span className="demo-tag">Concept preview</span>
          </div>
          <div className="sx-weekly-stats">
            {weeklyReport.stats.map((st, i) => (
              <div key={st.key} className="sx-weekly-stat">
                <b className="num">{vals[i]}</b>
                <span>{st.label}</span>
              </div>
            ))}
          </div>
          <p className="sx-weekly-reflection">“{weeklyReport.reflection}”</p>
          <div className="sx-weekly-foot">
            <span>{weeklyReport.label} · simulated from demo data</span>
            <button className="btn btn--sm btn--sunset"
              onClick={() => toast('Concept Preview · the full report arrives in Version 2')}>
              Open full report <Icon name="arrow" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const quickActions = [
  { icon: 'userPlus', label: 'Add a client', act: 'toast', msg: 'Concept preview · new client flow opens here in v1' },
  { icon: 'calendar', label: 'Schedule a session', act: 'go', to: '/sessions' },
  { icon: 'note', label: 'Create an assignment', act: 'go', to: '/growth' },
  { icon: 'mic', label: 'Record a session', act: 'toast', msg: 'Concept preview · secure session recording is a v1 feature' },
  { icon: 'bell', label: 'Add a follow-up', act: 'go', to: '/followups' }
]

export default function Sanctuary() {
  const nav = useNavigate()
  const [quote, setQuote] = useState(0)
  const [light, setLight] = useState(null)

  useEffect(() => {
    const t = setInterval(() => setQuote((q) => (q + 1) % encouragements.length), 6000)
    return () => clearInterval(t)
  }, [])

  const today = sessions.filter((s) => s.date === new Date().toISOString().slice(0, 10))
  const dueFollowups = followups.filter((f) => f.status === 'due')
  const overdue = followups.filter((f) => f.status === 'due' && f.due < new Date().toISOString().slice(0, 10))
  const toReview = assignments.filter((a) => a.status === 'Submitted')
  const inProgress = assignments.filter((a) => a.status === 'In Progress')
  const nextSession = today.find((s) => s.status === 'upcoming')
  const newEnquiry = clients.find((c) => c.status === 'new')

  const handleQuick = (a) => {
    if (a.act === 'go') nav(a.to)
    else toast(a.msg)
  }

  return (
    <div className="page sanctuary on-dark">
      {/* ================= HERO ================= */}
      <section className="sx-hero">
        <img className="sx-hero-bg" src={NATURE.himalaya} alt="" />
        <div className="sx-hero-veil" />
        <div className="wrap sx-hero-inner">
          <div className="sx-hero-copy">
            <span className="kicker sx-date">{fmtDateLong()}</span>
            <h1 className="display sx-hi">
              {greeting()},<br /><em>Shanthi.</em>
            </h1>
            <p className="sx-sub">Before you hold space for others, remember to make space for yourself.</p>
            <div className="sx-quick hide-scroll">
              {quickActions.map((a) => (
                <button key={a.label} className="sx-quick-btn" onClick={() => handleQuick(a)}>
                  <Icon name={a.icon} />
                  <span>{a.label}</span>
                </button>
              ))}
            </div>
          </div>
          <figure className="sx-portrait">
            <img src={PHOTOS.profile} alt="Shanthi Akula, therapist and life mastery coach" />
            <figcaption>
              <span className="kicker">Shanthi Akula</span>
              <span>Therapist · Coach · Healer</span>
            </figcaption>
          </figure>
        </div>
        <div className="sx-scroll-cue" aria-hidden="true">
          <span>Today</span><i />
        </div>
      </section>

      {/* ================= DAILY OVERVIEW ================= */}
      <section className="wrap sx-overview stagger" aria-label="Daily overview">
        <SecHead kicker="Your day at a glance" title="Today’s landscape"
          action="Open sessions" onAction={() => nav('/sessions')} />

        <div className="sx-grid">
          {/* today's sessions */}
          <article className="card card--dark sx-card sx-card-sessions">
            <div className="sx-card-head">
              <span className="kicker">Today’s sessions</span>
              <span className="sx-count num">{today.length}</span>
            </div>
            <ul className="sx-session-list">
              {today.map((s) => {
                const c = getClient(s.clientId)
                return (
                  <li key={s.id} className={`sx-session${s.status === 'completed' ? ' is-done' : ''}`}>
                    <span className="sx-time num">{fmtTime(s.time)}</span>
                    <span className="sx-sess-main">
                      <b>{c.name}</b>
                      <small>{s.type} · {s.mode}</small>
                    </span>
                    <span className={`sx-dot${s.status === 'upcoming' ? ' live' : ''}`} />
                  </li>
                )
              })}
            </ul>
            {nextSession && (
              <div className="sx-next">
                <span>Next up · {fmtTime(nextSession.time)}</span>
                <b>{getClient(nextSession.clientId).name}</b>
                <button className="btn btn--sm btn--sunset" onClick={() => nav('/sessions')}>
                  <Icon name="play" /> Prep
                </button>
              </div>
            )}
          </article>

          {/* attention */}
          <article className="sx-card sx-card-attention">
            <span className="kicker">Requiring attention</span>
            <div className="sx-attn-list">
              <button onClick={() => nav('/followups')}>
                <b className="num">{dueFollowups.length}</b>
                <span>follow-ups<br />due today</span>
                <Icon name="chevR" />
              </button>
              <button onClick={() => nav('/followups')}>
                <b className="num attn-alert">{overdue.length}</b>
                <span>overdue<br />check-in</span>
                <Icon name="chevR" />
              </button>
              <button onClick={() => nav('/growth')}>
                <b className="num">{toReview.length}</b>
                <span>assignments<br />to review</span>
                <Icon name="chevR" />
              </button>
            </div>
            <p className="sx-attn-note">{inProgress.length} clients are quietly working between sessions.</p>
          </article>

          {/* new enquiry photo card */}
          <article className="photo-card sx-card sx-enquiry">
            <img src={PHOTOS.mountain} alt="" />
            <div className="pc-body">
              <span className="pc-kicker">New enquiry · {fmtDay(newEnquiry.lastSession)}</span>
              <h3 className="pc-title">{newEnquiry.name}</h3>
              <p className="pc-sub">{newEnquiry.areas[0]} — intake questionnaire ready to send.</p>
              <button className="btn btn--sm btn--light" style={{ marginTop: 12 }}
                onClick={() => nav(`/clients/${newEnquiry.id}`)}>
                Open journey <Icon name="arrow" />
              </button>
            </div>
          </article>

          {/* reminders */}
          <article className="card card--dark sx-card sx-reminders">
            <span className="kicker">Gentle reminders</span>
            <ul>
              {reminders.map((r) => (
                <li key={r.id}>
                  <Icon name="flag" />
                  <div>
                    <p>{r.text}</p>
                    <small>{r.when}</small>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          {/* activity */}
          <article className="card card--dark sx-card sx-activity">
            <div className="sx-card-head">
              <span className="kicker">Practice activity</span>
              <button className="sec-link" onClick={() => nav('/patterns')}>
                More <Icon name="arrow" />
              </button>
            </div>
            <ul>
              {activities.map((a) => (
                <li key={a.id} className="row">
                  <span className={`sx-act-ic sx-act-${a.kind}`}><Icon name={
                    a.kind === 'session' ? 'check' : a.kind === 'assignment' ? 'note' :
                      a.kind === 'client' ? 'userPlus' : 'heart'
                  } /></span>
                  <div className="row-main">
                    <p className="row-title" style={{ fontWeight: 600, fontSize: 13.5 }}>
                      <b>{a.who}</b> {a.what}
                    </p>
                    <span className="row-sub">{a.when}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          {/* discovery call — her real offer */}
          <article className="sx-card sx-call">
            <span className="kicker">Your real offer</span>
            <h3 className="sx-call-title">Free 30-minute<br /><em>clarity call.</em></h3>
            <p>The same gentle first step you give every new client — no pressure, no expectation.</p>
            <a className="btn btn--forest btn--sm" href={CALENDLY} target="_blank" rel="noreferrer noopener">
              <Icon name="calendar" /> Book on Calendly
            </a>
            <small>30 minutes · Free · No obligation</small>
          </article>
        </div>
      </section>

      {/* ================= DAILY TIMELINE ================= */}
      <section className="wrap sx-timeline-sec">
        <SecHead kicker="One day, held gently" title="The day’s rhythm" />
        <div className="sx-timeline">
          {today.map((s, i) => {
            const c = getClient(s.clientId)
            return (
              <div key={s.id} className={`sx-tl-item${s.status === 'completed' ? ' done' : ''}`}>
                <span className="sx-tl-time num">{fmtTime(s.time)}</span>
                <span className="sx-tl-rail"><i /></span>
                <div className="sx-tl-body">
                  <div className="sx-tl-top">
                    <Avatar name={c.name} initials={c.initials} hue={c.hue} size="sm" />
                    <div>
                      <b>{c.name}</b>
                      <small>{s.type} · {s.duration} min · {s.mode}</small>
                    </div>
                    {s.status === 'completed'
                      ? <span className="badge badge--done">Done</span>
                      : <span className="badge badge--due">{i === today.findIndex(x => x.status === 'upcoming') ? 'Next' : 'Later'}</span>}
                  </div>
                  <p className="sx-tl-focus">{s.focus}</p>
                </div>
              </div>
            )
          })}
          <div className="sx-tl-item sx-tl-rest">
            <span className="sx-tl-time num">—</span>
            <span className="sx-tl-rail"><i /></span>
            <div className="sx-tl-body sx-rest-body">
              <b>Evening buffer</b>
              <small>Protected · no sessions after 19:30</small>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WEEKLY INTELLIGENCE ================= */}
      <WeeklyIntelligence />

      {/* ================= AVA PANEL ================= */}
      <section className="wrap sx-ava-sec">
        <div className="sx-ava-panel">
          <div className="sx-ava-left">
            <div className="orb sx-ava-orb" aria-hidden="true"><Icon name="spark" /></div>
            <div>
              <span className="kicker">AVA · Ananta’s virtual assistant</span>
              <p className="sx-ava-msg">“Hello Shanthi. Let me help make today a little lighter.”</p>
            </div>
          </div>
          <div className="sx-ava-actions">
            <button className="btn btn--primary" onClick={() => nav('/ava')}>
              <Icon name="mic" /> Talk to AVA
            </button>
            <button className="btn btn--ghost" onClick={() => nav('/ava')}>
              Prepare my day
            </button>
          </div>
          <img className="sx-ava-photo" src={PHOTOS.chair} alt="Shanthi" />
        </div>
      </section>

      {/* ================= ENCOURAGEMENT BAND ================= */}
      <section className="sx-encourage" aria-label="A moment of encouragement">
        <img src={NATURE.forest} alt="" />
        <div className="sx-enc-veil" />
        <div className="wrap sx-enc-inner">
          <span className="kicker">A moment for you</span>
          <blockquote key={quote} className="display sx-enc-quote">
            “{encouragements[quote]}”
          </blockquote>
          <div className="sx-enc-dots">
            {encouragements.map((_, i) => (
              <button key={i} aria-label={`Message ${i + 1}`} className={i === quote ? 'on' : ''}
                onClick={() => setQuote(i)} />
            ))}
          </div>
          <p className="sx-enc-foot">You deserve the same compassion you offer others.</p>
        </div>
      </section>

      {/* ================= HER REAL QUOTE ================= */}
      <section className="wrap sx-brandquote" aria-label="A word from Shanthi">
        <blockquote>
          <span className="sx-bq-mark" aria-hidden="true">“</span>
          <p>{BRAND_QUOTE.text}</p>
          <footer>— {BRAND_QUOTE.attribution}</footer>
        </blockquote>
      </section>

      {/* ================= FILMSTRIP ================= */}
      <section className="sx-film-sec" aria-label="Shanthi — a filmstrip">
        <div className="wrap sx-film-head">
          <span className="kicker">Behind the practice</span>
          <span className="sx-film-hint">Swipe →</span>
        </div>
        <div className="sx-film hide-scroll">
          {FILMSTRIP.map(([key, src], i) => (
            <button key={key} className="sx-film-tile" onClick={() => setLight(i)}
              aria-label={`Open photo ${i + 1} of 9`}>
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </section>

      <footer className="sx-foot">
        <div className="wrap">
          <span className="sx-foot-mark">ANANTA</span>
          <span>The art of healing, organised. · Concept preview with fictional demo data</span>
        </div>
      </footer>

      {/* ---------- lightbox ---------- */}
      {light != null && (
        <div className="sx-lightbox" role="dialog" aria-label="Photo viewer"
          onClick={() => setLight(null)}>
          <img src={FILMSTRIP[light][1]} alt="" onClick={(e) => e.stopPropagation()} />
          <button className="sx-lightbox-close" onClick={() => setLight(null)} aria-label="Close">
            <Icon name="x" />
          </button>
          <div className="sx-lightbox-nav" onClick={(e) => e.stopPropagation()}>
            <button aria-label="Previous" onClick={() => setLight((l) => (l + 8) % 9)}>
              <Icon name="chevL" />
            </button>
            <span className="num">{light + 1} / 9</span>
            <button aria-label="Next" onClick={() => setLight((l) => (l + 1) % 9)}>
              <Icon name="chevR" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
