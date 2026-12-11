import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import Icon from './icons.jsx'
import { ToastHost } from './ui.jsx'

const NAV = [
  { to: '/sanctuary', icon: 'sanctuary', label: 'Sanctuary' },
  { to: '/clients', icon: 'users', label: 'Client Journeys' },
  { to: '/sessions', icon: 'calendar', label: 'Session Studio' },
  { to: '/growth', icon: 'sprout', label: 'Growth Garden' },
  { to: '/compass', icon: 'compass', label: 'Inner Compass' },
  { to: '/followups', icon: 'bell', label: 'Follow-up Studio' },
  { to: '/patterns', icon: 'chart', label: 'Pattern Observatory' },
  { to: '/library', icon: 'book', label: 'Journey Library' },
  { to: '/flows', icon: 'nodes', label: 'Smart Flow Studio' },
  { to: '/personal', icon: 'leaf', label: 'Personal Sanctuary' }
]

const TITLES = {
  '/sanctuary': 'The Sanctuary',
  '/clients': 'Client Journeys',
  '/sessions': 'Session Studio',
  '/growth': 'Growth Garden',
  '/compass': 'Inner Compass',
  '/followups': 'Follow-up Studio',
  '/patterns': 'Pattern Observatory',
  '/library': 'Journey Library',
  '/flows': 'Smart Flow Studio',
  '/personal': 'Personal Sanctuary',
  '/ava': 'AVA'
}

function pageTitle(pathname) {
  if (pathname.startsWith('/clients/')) return 'Client Journey'
  return TITLES[pathname] || 'ANANTA'
}

export default function AppShell({ children }) {
  const { pathname } = useLocation()
  const [more, setMore] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMore(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const h = new Date().getHours()
    document.documentElement.dataset.time = h >= 18 || h < 6 ? 'evening' : 'day'
  }, [])

  // bottom-nav pill position (0–4, null when route lives in the More sheet)
  const pillIndex =
    pathname.startsWith('/sanctuary') ? 0 :
      pathname.startsWith('/clients') ? 1 :
        pathname.startsWith('/sessions') ? 2 :
          pathname.startsWith('/ava') ? 3 : null

  const isDarkTop = false

  return (
    <div className="shell">
      {/* ---------- side rail ---------- */}
      <aside className="rail">
        <div className="rail-brand">
          <span className="rail-word">ANANTA</span>
          <span className="rail-tag">The art of healing,<br />organised.</span>
        </div>
        <nav className="rail-nav" aria-label="Primary">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `rail-item${isActive ? ' active' : ''}`}>
              <Icon name={n.icon} />
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="rail-foot">
          <NavLink to="/ava" className={({ isActive }) => `rail-ava${isActive ? ' active' : ''}`}
            style={({ isActive }) => isActive ? { background: 'rgba(80,170,160,.24)' } : undefined}>
            <span className="kicker">AVA · assistant</span>
            <p>“Let me help make today a little lighter.”</p>
          </NavLink>
          <span className="rail-demo">Concept preview<br />Fictional demo data</span>
        </div>
      </aside>

      {/* ---------- main ---------- */}
      <div className="main">
        <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
          <div className="topbar-brand">
            <button className="icon-btn" aria-label="Open menu" onClick={() => setMore(true)}>
              <Icon name="more" />
            </button>
            <span className="topbar-mark">ANANTA</span>
            <span className="topbar-page">{pageTitle(pathname)}</span>
          </div>
          <div className="topbar-actions">
            <NavLink to="/ava" className="icon-btn topbar-ava" aria-label="Talk to AVA">
              <Icon name="spark" />
            </NavLink>
          </div>
        </header>

        <main className="main-content" key={pathname}>
          {children}
        </main>
      </div>

      {/* ---------- bottom nav ---------- */}
      <nav className="bottomnav" aria-label="Primary">
        <span
          className={`bnav-pill${pillIndex != null ? ' on' : ''}`}
          style={{ '--pill': pillIndex ?? 0 }}
          aria-hidden="true"
        />
        <NavLink to="/sanctuary" className={({ isActive }) => `bnav-item${isActive ? ' active' : ''}`}>
          <Icon name="sanctuary" /><span>Sanctuary</span>
        </NavLink>
        <NavLink to="/clients" className={({ isActive }) => `bnav-item${isActive ? ' active' : ''}`}>
          <Icon name="users" /><span>Journeys</span>
        </NavLink>
        <NavLink to="/sessions" className={({ isActive }) => `bnav-item${isActive ? ' active' : ''}`}>
          <Icon name="calendar" /><span>Sessions</span>
        </NavLink>
        <NavLink to="/ava" className={({ isActive }) => `bnav-item bnav-ava${isActive ? ' active' : ''}`}>
          <span className="bnav-orb"><Icon name="spark" /></span><span>AVA</span>
        </NavLink>
        <button className={`bnav-item${more ? ' active' : ''}`} onClick={() => setMore(true)} aria-label="More sections">
          <Icon name="more" /><span>More</span>
        </button>
      </nav>

      {/* ---------- more sheet ---------- */}
      {more && (
        <>
          <div className="scrim" onClick={() => setMore(false)} />
          <div className="sheet" role="dialog" aria-label="All sections">
            <div className="sheet-grab" />
            <div className="sheet-head">
              <div>
                <div className="kicker" style={{ color: 'var(--emerald)', marginBottom: 6 }}>ANANTA</div>
                <h3 className="sheet-title">Every corner of the practice</h3>
              </div>
              <button className="sheet-close" onClick={() => setMore(false)} aria-label="Close">
                <Icon name="x" />
              </button>
            </div>
            <div className="more-grid">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} className="more-cell">
                  <Icon name={n.icon} />
                  {n.label}
                </NavLink>
              ))}
              <NavLink to="/ava" className="more-cell">
                <Icon name="spark" />
                AVA Assistant
              </NavLink>
            </div>
            <p style={{
              marginTop: 18, fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase',
              color: 'var(--ink-faint)', textAlign: 'center', fontWeight: 700
            }}>
              Concept preview · fictional demo data
            </p>
          </div>
        </>
      )}

      <ToastHost />
    </div>
  )
}
