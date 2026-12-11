import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../components/icons.jsx'
import { SecHead, Badge, ClientAv, toast, Empty, fmtDay } from '../components/ui.jsx'
import { followups, getClient, NATURE } from '../data/ananta.js'

const todayISO = new Date().toISOString().slice(0, 10)

const channelIcon = { WhatsApp: 'message', Email: 'mail', Call: 'phone' }

export default function FollowUps() {
  const nav = useNavigate()
  const [tab, setTab] = useState('due')
  const [sent, setSent] = useState([])

  const groups = useMemo(() => {
    const overdue = followups.filter((f) => f.status === 'due' && f.due < todayISO)
    const due = followups.filter((f) => f.status === 'due' && f.due === todayISO)
    const upcoming = followups.filter((f) => f.status === 'upcoming')
    const done = followups.filter((f) => f.status === 'done' || sent.includes(f.id))
    return { overdue, due, upcoming, done }
  }, [sent])

  const counts = {
    overdue: groups.overdue.length,
    due: groups.due.length,
    upcoming: groups.upcoming.length,
    done: groups.done.length
  }

  const send = (f) => {
    setSent((s) => [...s, f.id])
    toast(`Follow-up sent to ${getClient(f.clientId).name.split(' ')[0]} · ${f.channel} (demo)`)
  }

  const Row = ({ f, tone }) => {
    const c = getClient(f.clientId)
    const isSent = sent.includes(f.id) || f.status === 'done'
    return (
      <article className={`fu-row ${tone}${isSent ? ' sent' : ''}`}>
        <i className="fu-prio" />
        <ClientAv c={c} />
        <div className="fu-main">
          <div className="fu-top">
            <b>{c.name}</b>
            <span className="fu-kind">{f.kind}</span>
          </div>
          <p className="fu-msg">{f.message}</p>
          <div className="fu-meta">
            <span><Icon name={channelIcon[f.channel]} /> {f.channel}</span>
            <span className={f.due < todayISO && !isSent ? 'fu-late' : ''}>
              <Icon name="clock" /> {fmtDay(f.due)}
            </span>
          </div>
        </div>
        <div className="fu-actions">
          {isSent ? (
            <span className="fu-sent"><Icon name="check" /> Sent</span>
          ) : (
            <>
              <button className="btn btn--sm btn--primary" onClick={() => send(f)}>
                <Icon name="send" /> Send
              </button>
              <button className="fu-icon" aria-label="Snooze"
                onClick={toast.bind(null, 'Snoozed until tomorrow (demo)')}>
                <Icon name="moon" />
              </button>
            </>
          )}
          <button className="fu-icon" aria-label="Open client" onClick={() => nav(`/clients/${c.id}`)}>
            <Icon name="chevR" />
          </button>
        </div>
      </article>
    )
  }

  const TABS = [
    { id: 'overdue', label: 'Overdue' },
    { id: 'due', label: 'Due today' },
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'done', label: 'Completed' }
  ]

  const list = groups[tab]

  return (
    <div className="page fu-page">
      {/* header */}
      <header className="fu-head">
        <div className="wrap fu-head-inner">
          <div>
            <span className="kicker" style={{ color: 'var(--sunset-deep)' }}>Follow-up studio</span>
            <h1 className="display fu-title">No one slips<br /><em>through the cracks.</em></h1>
          </div>
          <div className="fu-head-photo">
            <img src={NATURE.ocean} alt="" />
            <p>“The follow-up is where trust is actually built.”</p>
          </div>
        </div>

        <div className="wrap fu-tiles">
          {[
            { id: 'overdue', label: 'Overdue', n: counts.overdue, tone: 'late' },
            { id: 'due', label: 'Due today', n: counts.due, tone: 'today' },
            { id: 'upcoming', label: 'Upcoming', n: counts.upcoming, tone: '' },
            { id: 'done', label: 'Completed', n: counts.done, tone: 'ok' }
          ].map((t) => (
            <button key={t.id} className={`fu-tile ${t.tone}${tab === t.id ? ' on' : ''}`}
              onClick={() => setTab(t.id)}>
              <b className="num">{t.n}</b>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* chips */}
      <div className="wrap fu-tabs">
        <div className="chip-row">
          {TABS.map((t) => (
            <button key={t.id} className={`chip${tab === t.id ? ' on' : ''}`} onClick={() => setTab(t.id)}>
              {t.label} <span className="chip-n">{counts[t.id]}</span>
            </button>
          ))}
        </div>
        <button className="btn btn--sm btn--forest" onClick={toast.bind(null, 'Concept preview · follow-up composer opens in v1')}>
          <Icon name="plus" /> New follow-up
        </button>
      </div>

      {/* list */}
      <section className="wrap fu-list-wrap">
        {list.length === 0 ? (
          <div className="card">
            <Empty icon="check" title={tab === 'overdue' ? 'Nothing overdue — beautifully done' : 'All clear here'}>
              {tab === 'overdue'
                ? 'Every thread is picked up. Enjoy the calm.'
                : 'New follow-ups will appear here as sessions and assignments move.'}
            </Empty>
          </div>
        ) : (
          <div className="fu-list stagger" key={tab}>
            {list.map((f) => (
              <Row key={f.id} f={f}
                tone={f.status === 'done' || sent.includes(f.id) ? 'ok' :
                  f.due < todayISO ? 'late' :
                    f.due === todayISO ? 'today' : 'later'} />
            ))}
          </div>
        )}

        {/* communication history */}
        <div className="fu-history">
          <SecHead kicker="Recently sent" title="Communication history" />
          <div className="card">
            {[
              { who: 'Priya Deshmukh', what: 'Keynote-day anchoring note', ch: 'WhatsApp', when: 'Yesterday · 8:40 AM', ic: 'message' },
              { who: 'Devika Sharma', what: 'Discovery-call slots + intake overview', ch: 'Email', when: 'Yesterday · 6:15 PM', ic: 'mail' },
              { who: 'Sneha Kapoor', what: 'Graduation letter edit nudge', ch: 'WhatsApp', when: '2 days ago', ic: 'message' },
              { who: 'Imran Sheikh', what: 'Pre-travel warm goodbye', ch: 'WhatsApp', when: '3 weeks ago', ic: 'message' }
            ].map((h, i) => (
              <div className="row" key={i}>
                <span className="fu-hist-ic"><Icon name={h.ic} /></span>
                <div className="row-main">
                  <p className="row-title"><b>{h.who}</b> · {h.what}</p>
                  <span className="row-sub">{h.ch} · {h.when}</span>
                </div>
                <span className="fu-sent"><Icon name="check" /> Delivered</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
