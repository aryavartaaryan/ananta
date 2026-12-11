import { useState } from 'react'
import Icon from '../components/icons.jsx'
import { SecHead, toast, fmtDay } from '../components/ui.jsx'
import { PHOTOS, NATURE, intentions as seedIntentions, personalNotes, restMoments, encouragements, BRAND_QUOTE } from '../data/ananta.js'

export default function Personal() {
  const [intentions, setIntentions] = useState(seedIntentions)
  const [notes, setNotes] = useState(personalNotes)
  const [draft, setDraft] = useState('')
  const [quoteIdx] = useState(() => Math.floor(Math.random() * encouragements.length))

  const toggle = (id) =>
    setIntentions((list) => list.map((i) => (i.id === id ? { ...i, done: !i.done } : i)))

  const addNote = () => {
    if (!draft.trim()) return
    setNotes((n) => [
      { id: `p${Date.now()}`, date: new Date().toISOString().slice(0, 10), text: draft.trim() },
      ...n
    ])
    setDraft('')
    toast('Reflection kept, just for you')
  }

  return (
    <div className="page ps-page">
      {/* serene hero */}
      <header className="ps-hero">
        <img src={NATURE.galaxy} alt="" />
        <div className="ps-hero-veil" />
        <div className="wrap ps-hero-inner">
          <span className="kicker">Personal sanctuary</span>
          <h1 className="display ps-title">Your corner of<br />this <em>quiet universe.</em></h1>
          <blockquote className="ps-quote">“{encouragements[quoteIdx]}”</blockquote>
          <p className="ps-sub">No clients. No charts. Just a place to set yourself back down.</p>
        </div>
      </header>

      {/* her real quote */}
      <section className="wrap ps-brandquote" aria-label="A word from Shanthi">
        <blockquote>
          <span aria-hidden="true">“</span>
          <p>{BRAND_QUOTE.text}</p>
          <footer>— {BRAND_QUOTE.attribution}</footer>
        </blockquote>
      </section>

      {/* photo collage */}
      <section className="wrap ps-collage-sec">
        <SecHead kicker="Moments kept" title="You, outside the work" />
        <div className="ps-collage stagger">
          <figure className="ps-ph ps-ph-a">
            <img src={PHOTOS.mountain} alt="Shanthi in the mountains" />
            <figcaption>Where your best thinking happens.</figcaption>
          </figure>
          <figure className="ps-ph ps-ph-b">
            <img src={PHOTOS.saree} alt="Shanthi in a saree" />
            <figcaption>Joy is part of the practice.</figcaption>
          </figure>
          <figure className="ps-ph ps-ph-c">
            <img src={PHOTOS.rock} alt="Shanthi resting outdoors" />
            <figcaption>Stillness, practised.</figcaption>
          </figure>
          <figure className="ps-ph ps-ph-d">
            <img src={PHOTOS.award} alt="Shanthi receiving an honour" />
            <figcaption>The work is seen — even when it doesn’t feel like it.</figcaption>
          </figure>
        </div>
      </section>

      {/* intentions + notes */}
      <section className="wrap ps-grid">
        <div className="ps-intentions card">
          <span className="kicker" style={{ color: 'var(--emerald)' }}>Daily intentions</span>
          <h3 className="ps-card-title">Today, I choose to…</h3>
          <ul className="ps-int-list">
            {intentions.map((i) => (
              <li key={i.id}>
                <button className={`ps-check${i.done ? ' on' : ''}`} onClick={() => toggle(i.id)}
                  aria-pressed={i.done} aria-label={i.text}>
                  <Icon name="check" />
                </button>
                <span className={i.done ? 'done' : ''}>{i.text}</span>
              </li>
            ))}
          </ul>
          <p className="ps-int-foot">{intentions.filter((i) => i.done).length} of {intentions.length} kept today — enough.</p>
        </div>

        <div className="ps-notes card">
          <span className="kicker" style={{ color: 'var(--sunset-deep)' }}>Private reflections</span>
          <h3 className="ps-card-title">Lines for yourself</h3>
          <div className="ps-note-compose">
            <textarea className="textarea" placeholder="One line about your day — not your clients’…"
              value={draft} onChange={(e) => setDraft(e.target.value)} rows={3} />
            <button className="btn btn--forest btn--sm" onClick={addNote} disabled={!draft.trim()}>
              <Icon name="note" /> Keep it
            </button>
          </div>
          <div className="ps-note-list">
            {notes.map((n) => (
              <article key={n.id} className="ps-note">
                <span>{fmtDay(n.date)}</span>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* rest moments */}
      <section className="wrap ps-rest-sec">
        <SecHead kicker="Moments of rest" title="Two minutes, given back"
          action="Add a ritual" onAction={toast.bind(null, 'Custom rituals arrive in Version 2')} />
        <div className="ps-rest-grid stagger">
          {restMoments.map((r) => (
            <article key={r.id} className="photo-card ps-rest">
              <img src={r.image} alt="" />
              <div className="pc-body">
                <span className="pc-kicker">{r.time}</span>
                <h3 className="pc-title">{r.title}</h3>
                <p className="pc-sub">{r.desc}</p>
                <button className="btn btn--sm btn--light" style={{ marginTop: 12 }}
                  onClick={toast.bind(null, `${r.title} — timer started (demo)`)}>
                  <Icon name="play" /> Begin
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* gentle reminders */}
      <section className="wrap ps-remind">
        <div className="ps-remind-card">
          <img src={NATURE.lake} alt="" />
          <div className="ps-remind-veil" />
          <div className="ps-remind-body">
            <span className="kicker">Gentle reminders</span>
            <ul>
              <li><Icon name="sun" /> Water before the first call — always.</li>
              <li><Icon name="moon" /> Screens down by 10:30. The dreams are working.</li>
              <li><Icon name="heart" /> You are allowed to be a client of your own compassion.</li>
            </ul>
            <button className="btn btn--sunset btn--sm" onClick={toast.bind(null, 'Reminders edited (demo)')}>
              <Icon name="note" /> Edit reminders
            </button>
          </div>
        </div>
      </section>

      <footer className="sx-foot" style={{ marginTop: 50 }}>
        <div className="wrap">
          <span className="sx-foot-mark">ANANTA</span>
          <span>Made with care for Shanthi — the art of healing, organised.</span>
        </div>
      </footer>
    </div>
  )
}
