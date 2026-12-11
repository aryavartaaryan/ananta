import { useState } from 'react'
import Icon from '../components/icons.jsx'
import { toast } from '../components/ui.jsx'
import { workflows, NATURE } from '../data/ananta.js'

const NW = 214
const NH = 92
const canvas = { w: 990, h: 330 }
const posOf = (n) => ({ x: 36 + (n.x - 1) * 306, y: 58 + n.y * 150 })

const KIND = {
  trigger: { c: '#DDA96D', label: 'Trigger' },
  action: { c: '#50AAA0', label: 'Action' },
  human: { c: '#E9B9A4', label: 'Human step' },
  delay: { c: '#8fb8a6', label: 'Delay' },
  ai: { c: '#6fc4ba', label: 'AI assist' }
}

function edgePath(a, b) {
  const A = posOf(a)
  const B = posOf(b)
  const ac = { x: A.x + NW / 2, y: A.y + NH / 2 }
  const bc = { x: B.x + NW / 2, y: B.y + NH / 2 }
  const dx = bc.x - ac.x
  const dy = bc.y - ac.y
  let x1, y1, x2, y2, c1x, c1y, c2x, c2y
  if (Math.abs(dx) >= Math.abs(dy)) {
    // horizontal-ish
    x1 = dx > 0 ? A.x + NW : A.x
    y1 = ac.y
    x2 = dx > 0 ? B.x : B.x + NW
    y2 = bc.y
    const mid = (x1 + x2) / 2
    c1x = mid; c1y = y1
    c2x = mid; c2y = y2
  } else {
    x1 = ac.x
    y1 = dy > 0 ? A.y + NH : A.y
    x2 = bc.x
    y2 = dy > 0 ? B.y : B.y + NH
    const mid = (y1 + y2) / 2
    c1x = x1; c1y = mid
    c2x = x2; c2y = mid
  }
  return `M${x1},${y1} C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}`
}

const CAPABILITIES = [
  ['zap', 'Automated assignment suggestions', 'AVA drafts prompts after each session'],
  ['bell', 'Follow-up automation', 'Timed check-ins that wait for your approval'],
  ['userPlus', 'Client onboarding', 'Intake → welcome → first session, unattended'],
  ['calendar', 'Session preparation', 'Briefs generated the night before'],
  ['send', 'Email & WhatsApp reminders', 'Concept preview only — no messages are sent'],
  ['note', 'Weekly practice summaries', 'A Sunday letter of the week’s patterns'],
  ['refresh', 'Calendar synchronisation', 'Two-way sync planned for Version 2']
]

export default function Flows() {
  const [wf, setWf] = useState(workflows[0].id)
  const [sel, setSel] = useState(null)
  const [caps, setCaps] = useState(['session-prep'])

  const flow = workflows.find((w) => w.id === wf)
  const node = flow.nodes.find((n) => n.id === sel)

  const toggleCap = (name) => {
    setCaps((c) => (c.includes(name) ? c.filter((x) => x !== name) : [...c, name]))
    toast('Concept preview · automation is simulated in this demo')
  }

  return (
    <div className="page fl-page on-dark">
      {/* header */}
      <header className="fl-head">
        <img className="fl-head-bg" src={NATURE.river} alt="" />
        <div className="fl-head-veil" />
        <div className="wrap fl-head-inner">
          <div>
            <span className="kicker">Smart flow studio · concept preview</span>
            <h1 className="display fl-title">The practice,<br /><em>gently automated.</em></h1>
            <p className="fl-lead">
              Connected workflows that carry the administrative weight — you keep every approval.
            </p>
          </div>
          <div className="fl-flowpick">
            {workflows.map((w) => (
              <button key={w.id} className={`fl-flowbtn${wf === w.id ? ' on' : ''}`}
                onClick={() => { setWf(w.id); setSel(null) }}>
                <Icon name="nodes" />
                <span>{w.name}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="wrap fl-body">
        {/* diagram */}
        <section className="fl-diagram-wrap">
          <div className="fl-diagram-head">
            <div>
              <span className="kicker">{flow.status}</span>
              <h2>{flow.name}</h2>
              <p>{flow.description}</p>
            </div>
            <span className="demo-tag">Live visual demo</span>
          </div>

          <div className="fl-scroll hide-scroll">
            <div className="fl-canvas" style={{ width: canvas.w, height: canvas.h }}>
              <svg className="fl-edges" width={canvas.w} height={canvas.h} aria-hidden="true">
                <defs>
                  <marker id="fl-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
                    <path d="M0,0 L8,4.5 L0,9 z" fill="rgba(111,196,186,.85)" />
                  </marker>
                </defs>
                {flow.edges.map(([s, t], i) => {
                  const a = flow.nodes.find((n) => n.id === s)
                  const b = flow.nodes.find((n) => n.id === t)
                  return (
                    <g key={i}>
                      <path d={edgePath(a, b)} className="fl-edge-glow" />
                      <path d={edgePath(a, b)} className="fl-edge"
                        markerEnd="url(#fl-arrow)"
                        style={{ animationDelay: `${i * 0.5}s` }} />
                    </g>
                  )
                })}
              </svg>

              {flow.nodes.map((n) => {
                const p = posOf(n)
                const k = KIND[n.kind]
                return (
                  <button key={n.id}
                    className={`fl-node${sel === n.id ? ' sel' : ''}`}
                    style={{ left: p.x, top: p.y, width: NW, height: NH }}
                    onClick={() => setSel(sel === n.id ? null : n.id)}>
                    <span className="fl-node-kind" style={{ color: k.c, background: `${k.c}26` }}>
                      <i style={{ background: k.c }} /> {k.label}
                    </span>
                    <b>{n.label}</b>
                    <small>{n.sub}</small>
                  </button>
                )
              })}
            </div>
          </div>

          {/* detail panel */}
          <div className={`fl-detail${node ? ' open' : ''}`}>
            {node ? (
              <>
                <span className="fl-node-kind" style={{ color: KIND[node.kind].c, background: `${KIND[node.kind].c}26` }}>
                  <i style={{ background: KIND[node.kind].c }} /> {KIND[node.kind].label}
                </span>
                <div>
                  <h3>{node.label}</h3>
                  <p>
                    {node.kind === 'trigger' && 'This is where the flow wakes up. In Version 2, real practice events will fire this node.'}
                    {node.kind === 'action' && 'A step ANANTA performs automatically — always with an approval checkpoint for sensitive sends.'}
                    {node.kind === 'human' && 'A deliberate pause for you. Nothing important moves forward without your eyes on it.'}
                    {node.kind === 'delay' && 'A timed wait — messages are held until the hour feels human, not robotic.'}
                    {node.kind === 'ai' && 'AVA drafts, you approve. AI assists the practice; it never speaks for it.'}
                  </p>
                </div>
                <div className="fl-detail-actions">
                  <button className="btn btn--sm btn--ghost" onClick={toast.bind(null, 'Node editing is a Version 2 feature')}>Edit node</button>
                  <button className="btn btn--sm btn--primary" onClick={() => { setSel(null); toast('Flow paused for editing (demo)') }}>
                    <Icon name="play" /> Test run
                  </button>
                </div>
              </>
            ) : (
              <p className="fl-detail-hint"><Icon name="eye" /> Tap any node to inspect it — every step explains itself.</p>
            )}
          </div>
        </section>

        {/* capabilities */}
        <section className="fl-caps">
          <div className="fl-caps-head">
            <div>
              <span className="kicker">Automation catalogue</span>
              <h2 className="display" style={{ fontSize: 34 }}>What will run itself.</h2>
            </div>
            <span className="demo-tag">Coming in Version 2</span>
          </div>
          <div className="fl-cap-grid">
            {CAPABILITIES.map(([ic, name, desc]) => {
              const on = caps.includes(name)
              return (
                <button key={name} className={`fl-cap${on ? ' on' : ''}`} onClick={() => toggleCap(name)}>
                  <span className="fl-cap-ic"><Icon name={ic} /></span>
                  <span className="fl-cap-txt">
                    <b>{name}</b>
                    <small>{desc}</small>
                  </span>
                  <span className="fl-switch" aria-hidden="true"><i /></span>
                </button>
              )
            })}
          </div>
          <p className="fl-caps-note">
            All automations shown here are visual demonstrations. No emails, WhatsApp messages or calendar
            writes occur in this preview.
          </p>
        </section>
      </div>
    </div>
  )
}
