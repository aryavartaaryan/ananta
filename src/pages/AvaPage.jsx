import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { toast, Sheet, Avatar } from '../components/ui.jsx'
import {
  avaPrompts, avaResponses, avaFallback, PHOTOS, NATURE,
  clients, getClient, briefFor
} from '../data/ananta.js'

const WELCOME = {
  role: 'ava',
  kind: 'rich',
  title: 'Hello, Shanthi.',
  lines: [
    'I’m AVA — Ananta’s virtual assistant. I keep an eye on sessions, assignments and follow-ups so you can keep your heart in the room.',
    'Ask me anything below, or press the microphone and speak. What would make today lighter?'
  ],
  chips: avaPrompts
}

let uid = 0
const mk = (role, payload) => ({ id: ++uid, role, ...payload })

export default function AvaPage() {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const [msgs, setMsgs] = useState([mk('ava', WELCOME)])
  const [draft, setDraft] = useState('')
  const [typing, setTyping] = useState(false)
  const [listening, setListening] = useState(false)
  const [call, setCall] = useState(false)
  const [muted, setMuted] = useState(false)
  const [secs, setSecs] = useState(0)
  const [briefOpen, setBriefOpen] = useState(false)
  const [history, setHistory] = useState([
    { t: 'Morning brief', when: 'Today · 7:02 AM' },
    { t: 'Thursday workload review', when: '2 days ago' },
    { t: 'Ananya session prep', when: 'Last week' }
  ])
  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [msgs, typing])

  useEffect(() => {
    if (!call) return
    setSecs(0)
    const t = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(t)
  }, [call])

  // deep-link prefill: /ava?brief=ananya-rao
  useEffect(() => {
    const b = params.get('brief')
    if (!b) return
    const c = getClient(b)
    if (c) {
      setDraft(`Prepare me for ${c.name.split(' ')[0]}’s session`)
      toast(`AVA has ${c.name.split(' ')[0]} in context — press send`)
    }
  }, [params])

  const answerFor = (text) => {
    // scripted session-prep brief for any client
    const m = text.match(/prepare me for (.+?)[’']s session/i)
    if (m) {
      const first = m[1].toLowerCase()
      const c = clients.find((x) => x.name.toLowerCase().startsWith(first) ||
        x.name.split(' ')[0].toLowerCase() === first)
      const b = c && briefFor(c.id)
      if (b) return { ...b, ctx: c.id }
    }
    const key = avaPrompts.find((p) => p.toLowerCase().includes(text.toLowerCase().trim()) ||
      text.toLowerCase().includes(p.toLowerCase().slice(0, 12)))
    const base = key ? avaResponses[key] : avaFallback
    // context chips when a client is mentioned
    const mentioned = clients.find((c) =>
      text.toLowerCase().includes(c.name.toLowerCase()) ||
      text.toLowerCase().includes(c.name.split(' ')[0].toLowerCase()))
    return mentioned ? { ...base, ctx: mentioned.id } : base
  }

  const send = (text) => {
    const t = (text || draft).trim()
    if (!t) return
    setMsgs((m) => [...m, mk('user', { text: t })])
    setDraft('')
    setTyping(true)
    setTimeout(() => {
      const r = answerFor(t)
      setTyping(false)
      setMsgs((m) => [...m, mk('ava', { kind: 'rich', ...r })])
    }, 900)
  }

  const mmss = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`

  return (
    <div className="page av-page on-dark">
      {/* ambient backdrop */}
      <img className="av-bg" src={NATURE.underwater} alt="" aria-hidden="true" />

      <div className="wrap av-wrap">
        {/* header */}
        <header className="av-head">
          <div className="av-id">
            <div className="orb av-orb"><Icon name="spark" /></div>
            <div>
              <span className="kicker">AVA · Ananta’s virtual assistant</span>
              <h1 className="av-name">Always here, <em>never in the way.</em></h1>
            </div>
          </div>
          <div className="av-head-actions">
            <button className="btn btn--primary" onClick={() => setCall(true)}>
              <Icon name="phone" /> Voice call
            </button>
            <span className="demo-tag">Concept preview</span>
          </div>
        </header>

        <div className="av-grid">
          {/* conversation */}
          <section className="av-conv">
            <div className="av-msgs">
              {msgs.map((m) =>
                m.role === 'user' ? (
                  <div className="av-user" key={m.id}>
                    <p>{m.text}</p>
                  </div>
                ) : (
                  <div className="av-bubble" key={m.id}>
                    <span className="av-bub-ic"><Icon name="spark" /></span>
                    <div className="av-bub-body">
                      <h4>{m.title}</h4>
                      {m.lines.map((l, i) => <p key={i}>{l}</p>)}
                      {m.meta && <p className="av-meta">{m.meta}</p>}
                      {m.chips && (
                        <div className="av-chips">
                          {m.chips.map((c) => (
                            <button key={c} onClick={() => send(c)}>{c}</button>
                          ))}
                        </div>
                      )}
                      {m.ctx && (
                        <div className="av-chips av-ctx">
                          <span className="av-ctx-label">Linked</span>
                          <button onClick={() => nav(`/clients/${m.ctx}`)}>View journey</button>
                          <button onClick={() => nav('/patterns')}>Pattern</button>
                          <button onClick={() => nav('/sessions')}>Next session</button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              )}

              {typing && (
                <div className="av-bubble av-typing" aria-label="AVA is thinking">
                  <span className="av-bub-ic"><Icon name="spark" /></span>
                  <div className="av-dots"><i /><i /><i /></div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* composer */}
            <div className={`av-composer${listening ? ' listening' : ''}`}>
              {listening && (
                <div className="av-listen-state">
                  <span className="av-listen-wave">
                    {Array.from({ length: 22 }).map((_, i) => <i key={i} style={{ animationDelay: `${i * 0.07}s` }} />)}
                  </span>
                  <span>Listening… speak naturally</span>
                </div>
              )}
              <div className="av-input-row">
                <button className={`av-mic${listening ? ' on' : ''}`}
                  onClick={() => { setListening((l) => !l); toast(listening ? 'Stopped listening (demo)' : 'Listening is simulated in this preview') }}
                  aria-label="Microphone">
                  <Icon name="mic" />
                </button>
                <input ref={inputRef} className="av-input" placeholder="Ask AVA anything…"
                  value={draft} onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && send()} />
                <button className="av-send" onClick={() => send()} disabled={!draft.trim()} aria-label="Send">
                  <Icon name="send" />
                </button>
              </div>
              <div className="av-quick">
                <button className="av-quick-brief" onClick={() => setBriefOpen(true)}>
                  <Icon name="spark" /> Prepare me for…
                </button>
                {avaPrompts.slice(0, 3).map((p) => (
                  <button key={p} onClick={() => send(p)}>{p}</button>
                ))}
              </div>
            </div>
          </section>

          {/* side */}
          <aside className="av-side">
            <div className="av-side-card">
              <span className="kicker">Conversation history</span>
              <ul>
                {history.map((h, i) => (
                  <li key={i}>
                    <button onClick={toast.bind(null, 'History restore is a Version 2 feature')}>
                      <b>{h.t}</b>
                      <small>{h.when}</small>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="av-side-card av-cap">
              <span className="kicker">What I can do</span>
              <ul>
                {['Prepare my day', 'Find clients needing follow-up', 'Summarise practice activity',
                  'Prepare a session brief', 'Suggest reflections & assignments', 'Analyse activity & workload'].map((c) => (
                    <li key={c}><Icon name="check" /> {c}</li>
                  ))}
              </ul>
              <p className="av-cap-note">Responses use fictional demo data. Nothing leaves this preview.</p>
            </div>

            <div className="av-side-card av-personality">
              <img src={PHOTOS.floral} alt="Shanthi" />
              <p className="quote">“Let me help make today a little lighter.”</p>
              <span>— AVA, on Shanthi’s behalf</span>
            </div>
          </aside>
        </div>
      </div>

      {/* ---------- session prep brief picker ---------- */}
      <Sheet open={briefOpen} onClose={() => setBriefOpen(false)}
        kicker="AVA · session prep" title="Prepare me for…">
        <p className="av-brief-intro">
          Pick a journey and I’ll assemble a three-part brief — mood trend, open loops and a
          suggested opening question. <span className="demo-tag">Concept preview</span>
        </p>
        <div className="av-brief-list">
          {clients.map((c) => (
            <button key={c.id} className="av-brief-row" onClick={() => {
              setBriefOpen(false)
              send(`Prepare me for ${c.name.split(' ')[0]}’s session`)
            }}>
              <Avatar name={c.name} initials={c.initials} hue={c.hue} size="sm"
                status={c.status === 'active'} />
              <span>
                <b>{c.name}</b>
                <small>{c.stage} · {c.sessionsCount} sessions</small>
              </span>
              <Icon name="chevR" />
            </button>
          ))}
        </div>
      </Sheet>

      {/* ---------- voice call overlay ---------- */}
      {call && (
        <div className="av-call" role="dialog" aria-label="Voice call with AVA">
          <img src={NATURE.ocean} alt="" className="av-call-bg" />
          <div className="av-call-veil" />

          <div className="av-call-top">
            <span className="demo-tag">Visual demo · no real voice service</span>
            <button className="av-call-min" onClick={() => setCall(false)} aria-label="Minimise">
              <Icon name="x" />
            </button>
          </div>

          <div className="av-call-core">
            <div className="av-call-orb">
              <div className={`orb av-call-orb-in${muted ? ' muted' : ''}`}>
                <Icon name="spark" />
              </div>
            </div>
            <h2 className="display">AVA</h2>
            <p className="av-call-status">{muted ? 'Microphone muted' : listening ? 'Listening…' : 'Speaking'}</p>
            <span className="av-call-timer num">{mmss}</span>

            <div className="av-call-wave" aria-hidden="true">
              {Array.from({ length: 40 }).map((_, i) => (
                <i key={i} style={{ animationDelay: `${(i % 10) * 0.11}s`, animationDuration: `${0.8 + (i % 5) * 0.14}s` }} />
              ))}
            </div>

            <p className="av-call-transcript">
              “…you have four sessions today, three follow-ups due, and one quiet hour that belongs to you.”
            </p>
          </div>

          <div className="av-call-controls">
            <button className={`av-ctl${muted ? ' on' : ''}`} onClick={() => setMuted((m) => !m)}>
              <Icon name="mic" /><span>{muted ? 'Unmute' : 'Mute'}</span>
            </button>
            <button className="av-ctl" onClick={toast.bind(null, 'Speaker toggled (demo)')}>
              <Icon name="wind" /><span>Speaker</span>
            </button>
            <button className="av-ctl av-ctl-end" onClick={() => { setCall(false); setHistory((h) => [{ t: 'Voice call · ' + mmss, when: 'Just now' }, ...h]) }}>
              <Icon name="phone" /><span>End</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
