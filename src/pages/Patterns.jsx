import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { SecHead, Badge, Avatar, toast } from '../components/ui.jsx'
import { LineChart, BarChart, Donut, RankBars, TagField, Spark } from '../components/charts.jsx'
import {
  insights, NATURE, PHOTOS, getClient, clientPatterns, practicePatterns
} from '../data/ananta.js'

const SEG_COLORS = ['#24664E', '#50AAA0', '#DDA96D', '#155A68', '#E9B9A4', '#25374B', '#C4703F', '#3E5C4F']

const TRAJ = {
  rising: { label: 'Rising', color: '#C4703F', icon: 'chart' },
  steady: { label: 'Steady', color: '#50AAA0', icon: 'chart' },
  easing: { label: 'Easing', color: '#6fc4ba', icon: 'check' }
}

function PatternCard({ clientId, p, onDiscuss }) {
  const c = getClient(clientId)
  const t = TRAJ[p.trajectory] || TRAJ.steady
  return (
    <article className="pt-pat">
      <div className="pt-pat-top">
        <button className="pt-pat-who" onClick={() => onDiscuss(`view:${clientId}`)}>
          <Avatar name={c.name} initials={c.initials} hue={c.hue} size="sm" />
          <b>{c.name}</b>
        </button>
        <span className="pt-pat-type">{p.type}</span>
      </div>
      <h4 className="pt-pat-name">{p.name}</h4>
      <p className="pt-pat-evi">
        <b className="num">{p.mentions}</b> mentions across {p.window} · {p.sources}
      </p>
      <div className="pt-pat-mid">
        <div className="pt-pat-spark">
          <Spark values={p.spark} color={t.color} w={104} h={34} />
          <span className="pt-pat-state" style={{ color: t.color, borderColor: t.color }}>
            <Icon name={t.icon === 'minus' ? 'chart' : t.icon} /> {t.label}
          </span>
        </div>
        <div className="pt-pat-conf">
          <b className="num">{p.confidence}%</b>
          <span>confidence</span>
        </div>
      </div>
      <p className="pt-pat-focus"><span>Suggested next focus</span>{p.focus}</p>
      <div className="pt-pat-actions">
        <button className="btn btn--sm btn--forest" onClick={() => onDiscuss(`ava:${clientId}`)}>
          <Icon name="spark" /> Discuss with AVA
        </button>
        <button className="btn btn--sm btn--ghost-dark" onClick={() => onDiscuss(`view:${clientId}`)}>
          Open journey
        </button>
      </div>
    </article>
  )
}

export default function Patterns() {
  const nav = useNavigate()
  const [range, setRange] = useState('8w')

  const patternRows = Object.entries(clientPatterns).flatMap(([id, list]) =>
    list.map((p) => ({ id, ...p }))
  )

  const discuss = (cmd) => {
    const [kind, id] = cmd.split(':')
    if (kind === 'ava') nav(`/ava?brief=${id}`)
    else nav(`/clients/${id}`)
  }

  const completion = [
    { label: 'Submitted', value: insights.assignmentCompletion.submitted, color: '#50AAA0' },
    { label: 'In progress', value: insights.assignmentCompletion.inProgress, color: '#DDA96D' },
    { label: 'Overdue', value: insights.assignmentCompletion.overdue, color: '#C4703F' }
  ]

  const dist = insights.practiceDist.slice(0, 6).map((d, i) => ({
    label: d.area,
    value: d.count,
    color: SEG_COLORS[i % SEG_COLORS.length]
  }))

  return (
    <div className="page pt-page on-dark">
      {/* header */}
      <header className="pt-head">
        <div className="wrap">
          <div className="pt-head-row">
            <div>
              <span className="kicker">Pattern observatory</span>
              <h1 className="display pt-title">The practice,<br /><em>seen from above.</em></h1>
            </div>
            <figure className="pt-portrait">
              <img src={PHOTOS.rock} alt="Shanthi Akula" />
            </figure>
            <div className="pt-range chip-row on-dark">
              {['4w', '8w', '12w'].map((r) => (
                <button key={r} className={`chip${range === r ? ' on' : ''}`} onClick={() => setRange(r)}>
                  {r === '4w' ? '4 weeks' : r === '8w' ? '8 weeks' : '12 weeks'}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-disclaimer">
            <Icon name="eye" />
            <p>
              <b>Fictional demo data.</b> All charts describe invented client-reported information and practice activity.
              Nothing here is a clinical diagnosis or psychological interpretation.
            </p>
          </div>

          {/* practice-wide AI patterns */}
          <div className="pt-ai-head">
            <div className="pt-ai-head-top">
              <div>
                <span className="kicker">Practice-wide patterns this week</span>
                <h3>What surfaced across the room</h3>
              </div>
              <span className="demo-tag">Concept preview · AI analysis is simulated for this demo</span>
            </div>
            <div className="pt-ai-rows">
              {practicePatterns.map((p) => {
                const c = getClient(p.clientId)
                const t = TRAJ[p.trajectory] || TRAJ.steady
                return (
                  <button key={p.clientId + p.name} className="pt-ai-row"
                    onClick={() => nav(`/clients/${p.clientId}`)}>
                    <Avatar name={c.name} initials={c.initials} hue={c.hue} size="sm" />
                    <span className="pt-ai-row-main">
                      <b>{p.name}</b>
                      <small>{c.name} · {p.mentions} mentions · {p.confidence}% confidence</small>
                    </span>
                    <Spark values={p.spark} color={t.color} w={72} h={26} />
                    <span className="pt-ai-state" style={{ color: t.color }}>{t.label}</span>
                    <Icon name="chevR" />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="pt-stats">
            <div className="pt-stat">
              <span className="kicker">Sessions · period</span>
              <b className="num">110</b>
              <span className="pt-stat-foot"><Spark values={insights.sessionsOverTime.map(s => s.value)} /> +18% vs prior</span>
            </div>
            <div className="pt-stat">
              <span className="kicker">Active journeys</span>
              <b className="num">10</b>
              <span className="pt-stat-foot">6 stages in motion</span>
            </div>
            <div className="pt-stat">
              <span className="kicker">Assignment completion</span>
              <b className="num">68%</b>
              <span className="pt-stat-foot">+6 pts this month</span>
            </div>
            <div className="pt-stat">
              <span className="kicker">Follow-up kept</span>
              <b className="num">94%</b>
              <span className="pt-stat-foot">of 31 promised check-ins</span>
            </div>
          </div>
        </div>
      </header>

      <div className="wrap pt-body">
        {/* narratives */}
        <section className="pt-narratives stagger">
          {insights.narratives.map((n, i) => (
            <article key={i} className={`pt-narr pt-narr--${n.tone}`}>
              <span className="pt-narr-n num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
              </div>
            </article>
          ))}
        </section>

        {/* AI patterns in progress */}
        <section className="pt-patterns" aria-label="Patterns in progress">
          <SecHead kicker="Living insights · updated after every session" title="Patterns in progress" />
          <div className="pt-pat-note">
            <Icon name="spark" />
            <span>
              <b>Concept Preview.</b> AI analysis is simulated for this demo — deterministic signals drawn
              from the fictional dataset, never a clinical interpretation.
            </span>
          </div>
          <div className="pt-pat-grid stagger">
            {patternRows.map((p) => (
              <PatternCard key={p.id + p.name} clientId={p.id} p={p} onDiscuss={discuss} />
            ))}
          </div>
        </section>

        {/* main charts */}
        <section className="pt-grid">
          <article className="pt-card pt-card-wide">
            <div className="pt-card-head">
              <div>
                <span className="kicker">Sessions over time</span>
                <h3>A steady, sustainable rhythm</h3>
              </div>
              <span className="pt-trend up"><Icon name="chart" /> 17 / week</span>
            </div>
            <LineChart data={insights.sessionsOverTime} dark height={210} color="#50AAA0" />
          </article>

          <article className="pt-card">
            <div className="pt-card-head">
              <div>
                <span className="kicker">Practice-area mix</span>
                <h3>Where the work lives</h3>
              </div>
            </div>
            <RankBars data={dist} dark color="#50AAA0" />
          </article>

          <article className="pt-card pt-card-center">
            <div className="pt-card-head">
              <div>
                <span className="kicker">Assignment health</span>
                <h3>Prompts kept alive</h3>
              </div>
            </div>
            <div className="pt-donut-row">
              <Donut segments={completion} dark centerLabel="68%" centerSub="submitted" size={172} />
              <ul className="pt-legend">
                {completion.map((s) => (
                  <li key={s.label}>
                    <i style={{ background: s.color }} />
                    <span>{s.label}</span>
                    <b className="num">{s.value}%</b>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="pt-card pt-card-wide">
            <div className="pt-card-head">
              <div>
                <span className="kicker">Follow-up discipline · this week</span>
                <h3>Promises made, promises kept</h3>
              </div>
              <span className="pt-trend"><Icon name="bell" /> 31 due · 29 kept</span>
            </div>
            <BarChart data={insights.followupTrend.map(f => ({ label: f.label, value: f.done }))} dark height={180}
              color="#25374B" highlight={3} />
            <p className="pt-foot-note">Bars show completed follow-ups; Thursday carries the heaviest session load.</p>
          </article>

          <article className="pt-card">
            <div className="pt-card-head">
              <div>
                <span className="kicker">Client-defined goals</span>
                <h3>Words they choose</h3>
              </div>
            </div>
            <TagField tags={insights.goalTags} dark />
            <p className="pt-foot-note">Counts of phrases clients used in goal statements — their language, not ours.</p>
          </article>

          <article className="pt-card">
            <div className="pt-card-head">
              <div>
                <span className="kicker">Workload pattern</span>
                <h3>Where the week bends</h3>
              </div>
            </div>
            <BarChart data={insights.workload.map(w => ({ label: w.day, value: w.hours }))} dark height={180}
              color="#155A68" unit="h" highlight={3} />
            <p className="pt-foot-note">Thursday peaks at 7 session-hours — AVA suggests rebalancing.</p>
          </article>
        </section>

        {/* closing note */}
        <section className="pt-closing">
          <img src={NATURE.galaxy} alt="" />
          <div className="pt-closing-veil" />
          <div className="pt-closing-body">
            <span className="kicker">A gentle boundary</span>
            <p className="display">
              Numbers can describe the practice. They can never describe a person.
            </p>
            <p className="pt-closing-sub">
              ANANTA shows patterns in activity and client-reported language only. Interpretation
              always belongs to you, Shanthi — in the room, with the human in front of you.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
