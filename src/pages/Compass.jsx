import { useState } from 'react'
import Icon from '../components/icons.jsx'
import { SecHead, toast, Empty } from '../components/ui.jsx'
import { questionnaires, NATURE, PHOTOS } from '../data/ananta.js'

const sampleResponses = [
  {
    id: 'r1', client: 'Vikram Menon', q: 'Life Mastery Intake', date: '2 days ago',
    answers: [
      { q: 'Which area feels most stuck right now?', a: 'Career & purpose' },
      { q: 'How aligned is your typical week with your values?', a: '6 / 10' },
      { q: 'Describe a moment you felt fully yourself.', a: 'Sunday morning cycling before anyone was awake — no phone, no audience.' }
    ]
  },
  {
    id: 'r2', client: 'Meera Iyer', q: 'Past Life Regression Preparation', date: '5 days ago',
    answers: [
      { q: 'What draws you to this exploration?', a: 'Recurring dreams' },
      { q: 'Your intention for the session:', a: 'Understanding' },
      { q: 'Write down any image, place or era you feel drawn to.', a: 'A corridor with many doors and warm light coming from under one of them.' }
    ]
  },
  {
    id: 'r3', client: 'Ananya Rao', q: 'Narcissistic Abuse Recovery Intake', date: '1 week ago',
    answers: [
      { q: 'Where are you in the journey right now?', a: 'Recently left' },
      { q: 'How safe do you feel in your current circumstances?', a: '8 / 10' },
      { q: 'Name one thing you were made to believe — and one truth instead.', a: 'Made to believe: I am too sensitive. Truth: I notice what others miss.' }
    ]
  }
]

function QuestionPreview({ q, i }) {
  return (
    <div className="ic-q">
      <span className="ic-q-n">{String(i + 1).padStart(2, '0')}</span>
      <div>
        <span className="ic-q-type">{q.type === 'choice' ? 'Multiple choice' : q.type === 'scale' ? 'Rating scale' : q.type === 'journal' ? 'Journaling prompt' : 'Open question'}</span>
        <p className="ic-q-text">{q.q}</p>
        {q.options && (
          <div className="ic-q-opts">
            {q.options.map((o) => <span key={o}>{o}</span>)}
          </div>
        )}
        {q.scale && (
          <div className="ic-q-scale">
            {Array.from({ length: q.scale }, (_, n) => <i key={n}>{n + 1}</i>)}
          </div>
        )}
        {(q.type === 'open' || q.type === 'journal') && <div className="ic-q-lines" aria-hidden="true"><i /><i /><i /></div>}
      </div>
    </div>
  )
}

export default function Compass() {
  const [open, setOpen] = useState(null)
  const [responses, setResponses] = useState(false)
  const [expanded, setExpanded] = useState('r1')

  const tpl = open ? questionnaires.find((q) => q.id === open) : null

  return (
    <div className="page ic-page on-dark">
      {/* immersive header */}
      <header className="ic-head">
        <img src={NATURE.underwater} alt="" />
        <div className="ic-head-veil" />
        <div className="wrap ic-head-inner">
          <span className="kicker">Inner compass</span>
          <h1 className="display ic-title">Ask better questions.<br /><em>Listen deeper.</em></h1>
          <p className="ic-lead">
            Beautifully paced questionnaires for intake, preparation and reflection — built once, reused across journeys.
          </p>
          <div className="ic-head-actions">
            <button className="btn btn--light" onClick={toast.bind(null, 'Concept preview · questionnaire builder opens in v1')}>
              <Icon name="plus" /> New questionnaire
            </button>
            <button className="btn btn--ghost" onClick={() => setResponses(true)}>
              <Icon name="eye" /> Client responses
            </button>
          </div>
          <figure className="ic-portrait">
            <img src={PHOTOS.floral} alt="Shanthi Akula" />
          </figure>
        </div>
      </header>

      {/* templates */}
      <section className="wrap ic-sec">
        <SecHead kicker="Reusable templates" title="Ready to send" />
        <div className="ic-tpl-grid stagger">
          {questionnaires.map((q) => (
            <article key={q.id} className="ic-tpl" onClick={() => setOpen(q.id)} role="button" tabIndex={0}>
              <div className="ic-tpl-img">
                <img src={q.image} alt="" />
                <span className="ic-tpl-time"><Icon name="clock" /> {q.time}</span>
              </div>
              <div className="ic-tpl-body">
                <span className="tag" style={{ background: `${q.color}33`, color: q.color === '#25374B' ? '#9fb4cc' : q.color }}>
                  {q.area}
                </span>
                <h3>{q.name}</h3>
                <p>{q.questions.length} questions · preview & send</p>
                <span className="ic-tpl-cta">Open template <Icon name="arrow" /></span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* builder palette */}
      <section className="wrap ic-sec">
        <SecHead kicker="Composer" title="Question types" action="Try the builder" onAction={toast.bind(null, 'Concept preview · drag-and-drop composer is a v1 feature')} />
        <div className="ic-types">
          {[
            ['message', 'Multiple choice', 'Weighted or single select'],
            ['note', 'Open question', 'Free-form, spacious'],
            ['chart', 'Rating scale', '1–10 with anchors'],
            ['heart', 'Journaling prompt', 'Long-form reflection'],
            ['zap', 'Custom question', 'Anything you can phrase']
          ].map(([ic, t, s]) => (
            <button key={t} className="ic-type" onClick={toast.bind(null, `${t} — added to draft (demo)`)}>
              <span className="ic-type-ic"><Icon name={ic} /></span>
              <b>{t}</b>
              <small>{s}</small>
            </button>
          ))}
        </div>
      </section>

      {/* response review teaser */}
      <section className="wrap ic-sec">
        <div className="ic-responses card card--dark">
          <div className="ic-responses-head">
            <div>
              <span className="kicker">Response review</span>
              <h3 className="display" style={{ fontSize: 30, marginTop: 6 }}>Their words, beautifully kept.</h3>
            </div>
            <button className="btn btn--primary btn--sm" onClick={() => setResponses(true)}>
              View all <Icon name="arrow" />
            </button>
          </div>
          <div className="ic-resp-mini">
            {sampleResponses.slice(0, 3).map((r) => (
              <div key={r.id} className="ic-resp-chip">
                <b>{r.client}</b>
                <small>{r.q}</small>
                <span>{r.date}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* template preview sheet */}
      <div>
        {tpl && (
          <>
            <div className="scrim" onClick={() => setOpen(null)} />
            <div className="sheet ic-sheet" role="dialog" aria-label={tpl.name}>
              <div className="sheet-grab" />
              <div className="ic-sheet-hero">
                <img src={tpl.image} alt="" />
                <button className="sheet-close" onClick={() => setOpen(null)} aria-label="Close"><Icon name="x" /></button>
                <div>
                  <span className="kicker">{tpl.area}</span>
                  <h3 className="sheet-title">{tpl.name}</h3>
                  <span className="ic-sheet-meta">{tpl.questions.length} questions · {tpl.time}</span>
                </div>
              </div>
              <div className="ic-sheet-body">
                {tpl.questions.map((q, i) => <QuestionPreview key={i} q={q} i={i} />)}
                <div className="gg-detail-actions" style={{ marginTop: 18 }}>
                  <button className="btn btn--ghost-dark" onClick={toast.bind(null, 'Template duplicated to drafts (demo)')}>
                    Duplicate
                  </button>
                  <button className="btn btn--primary" style={{ flex: 1 }}
                    onClick={() => { setOpen(null); toast('Sent to intake queue (demo)') }}>
                    <Icon name="send" /> Send to client
                  </button>
                </div>
                <p className="gg-detail-demo">Concept preview · sending is simulated.</p>
              </div>
            </div>
          </>
        )}
      </div>

      {/* responses sheet */}
      <div>
        {responses && (
          <>
            <div className="scrim" onClick={() => setResponses(false)} />
            <div className="sheet" role="dialog" aria-label="Client responses">
              <div className="sheet-grab" />
              <div className="sheet-head">
                <div>
                  <div className="kicker" style={{ color: 'var(--turquoise-bright)', marginBottom: 6 }}>Inner compass</div>
                  <h3 className="sheet-title">Client responses</h3>
                </div>
                <button className="sheet-close" onClick={() => setResponses(false)} aria-label="Close"><Icon name="x" /></button>
              </div>
              <div className="ic-resp-list">
                {sampleResponses.map((r) => (
                  <div key={r.id} className={`ic-resp-item${expanded === r.id ? ' open' : ''}`}>
                    <button className="ic-resp-head" onClick={() => setExpanded(expanded === r.id ? null : r.id)}>
                      <div>
                        <b>{r.client}</b>
                        <small>{r.q} · {r.date}</small>
                      </div>
                      <Icon name="chevR" />
                    </button>
                    {expanded === r.id && (
                      <div className="ic-resp-answers">
                        {r.answers.map((a, i) => (
                          <div key={i}>
                            <span className="ic-q-type">{a.q}</span>
                            <p>{a.a}</p>
                          </div>
                        ))}
                        <button className="btn btn--sm btn--primary" onClick={() => { setResponses(false); toast('Response added to journey notes (demo)') }}>
                          <Icon name="note" /> Save to journey
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="gg-detail-demo">Fictional demo responses.</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
