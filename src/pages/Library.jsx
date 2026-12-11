import { useMemo, useState } from 'react'
import Icon from '../components/icons.jsx'
import { Sheet, toast, Empty } from '../components/ui.jsx'
import { libraryItems, NATURE, PHOTOS } from '../data/ananta.js'

const CATS = ['All', 'Coaching Worksheet', 'Journaling Exercise', 'Session Preparation', 'Reflection Resource', 'Practice Note', 'Values Clarification', 'Emotional Awareness', 'Boundary Setting', 'Personal Growth']

export default function Library() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)

  const list = useMemo(
    () => (cat === 'All' ? libraryItems : libraryItems.filter((l) => l.category === cat)),
    [cat]
  )
  const item = open ? libraryItems.find((l) => l.id === open) : null

  return (
    <div className="page jl-page">
      {/* editorial header with collage */}
      <header className="jl-head">
        <div className="wrap jl-head-inner">
          <div className="jl-head-copy">
            <span className="kicker" style={{ color: 'var(--emerald)' }}>Journey library</span>
            <h1 className="display jl-title">A shelf for every<br /><em>turning point.</em></h1>
            <p className="lead" style={{ maxWidth: 440, marginTop: 14 }}>
              Worksheets, prompts and practice notes — photographed, catalogued and ready to travel
              into a client’s week.
            </p>
          </div>
          <div className="jl-collage" aria-hidden="true">
            <img className="jl-c-a" src={NATURE.waterfall} alt="" />
            <img className="jl-c-b" src={PHOTOS.floral} alt="" />
            <img className="jl-c-c" src={NATURE.glacier} alt="" />
            <span className="jl-c-badge">48 resources<br />· growing</span>
          </div>
        </div>
      </header>

      {/* categories */}
      <div className="wrap jl-cats">
        <div className="chip-row">
          {CATS.map((c) => (
            <button key={c} className={`chip${cat === c ? ' on' : ''}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>

      {/* featured strip */}
      {cat === 'All' && (
        <section className="wrap jl-featured">
          <div className="jl-feat photo-card">
            <img src={NATURE.lake} alt="" />
            <div className="pc-body">
              <span className="pc-kicker">Featured collection</span>
              <h3 className="pc-title">The Boundary Series</h3>
              <p className="pc-sub">Three worksheets clients return to — the letter, the script, the compass.</p>
              <button className="btn btn--sm btn--light" style={{ marginTop: 12 }}
                onClick={() => setCat('Boundary Setting')}>
                Explore series <Icon name="arrow" />
              </button>
            </div>
          </div>
          <div className="jl-feat-alt">
            <div className="jl-feat-quote">
              <span className="kicker">From the practice</span>
              <p className="quote">“A good worksheet does not instruct a life. It invites one.”</p>
              <span className="jl-feat-sig">— Shanthi’s library note</span>
            </div>
            <button className="jl-feat-browse" onClick={() => toast('Concept preview · collections arrive in v1')}>
              <Icon name="book" />
              <b>Browse by collection</b>
              <small>Programmes · Phases · Rituals</small>
            </button>
          </div>
        </section>
      )}

      {/* grid */}
      <section className="wrap jl-sec">
        {list.length === 0 ? (
          <Empty icon="book" title="This shelf is empty">
            Another category will have what you need.
          </Empty>
        ) : (
          <div className="jl-grid stagger">
            {list.map((l, i) => (
              <article key={l.id} className={`jl-card${i % 5 === 0 ? ' jl-card-tall' : ''}`}
                onClick={() => setOpen(l.id)} role="button" tabIndex={0}>
                <div className="jl-card-img">
                  <img src={l.image} alt="" loading="lazy" />
                  <span className="jl-type">{l.type}</span>
                </div>
                <div className="jl-card-body">
                  <span className="jl-cat">{l.category}</span>
                  <h3>{l.title}</h3>
                  <p>{l.blurb}</p>
                  <div className="jl-card-foot">
                    <span><Icon name="clock" /> {l.read}</span>
                    <span className="jl-open">Open <Icon name="arrow" /></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* detail sheet */}
      <Sheet open={!!item} onClose={() => setOpen(null)} kicker={item?.category} title={item?.title || ''}>
        {item && (
          <div className="jl-detail">
            <img src={item.image} alt="" />
            <div className="jl-detail-meta">
              <span className="tag">{item.type}</span>
              <span className="gg-due"><Icon name="clock" /> {item.read} read</span>
            </div>
            <p className="jl-detail-blurb">{item.blurb}</p>
            <div className="jl-preview">
              <span className="kicker">Inside this resource</span>
              <ul>
                <li><Icon name="check" /> A short orienting note for the client</li>
                <li><Icon name="check" /> Three paced prompts with writing space</li>
                <li><Icon name="check" /> A closing reflection to bring to session</li>
              </ul>
            </div>
            <div className="gg-detail-actions">
              <button className="btn btn--ghost-dark" onClick={toast.bind(null, 'Duplicated to your drafts (demo)')}>
                <Icon name="note" /> Duplicate
              </button>
              <button className="btn btn--primary" style={{ flex: 1 }}
                onClick={() => { setOpen(null); toast('Attached to next session (demo)') }}>
                <Icon name="send" /> Attach to session
              </button>
            </div>
            <p className="gg-detail-demo">Concept preview · library actions are simulated.</p>
          </div>
        )}
      </Sheet>
    </div>
  )
}
