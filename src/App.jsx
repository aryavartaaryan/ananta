import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import AppShell from './components/AppShell.jsx'
import Sanctuary from './pages/Sanctuary.jsx'
import Clients from './pages/Clients.jsx'
import ClientProfile from './pages/ClientProfile.jsx'
import Sessions from './pages/Sessions.jsx'
import Growth from './pages/Growth.jsx'
import Compass from './pages/Compass.jsx'
import FollowUps from './pages/FollowUps.jsx'
import Patterns from './pages/Patterns.jsx'
import Library from './pages/Library.jsx'
import Flows from './pages/Flows.jsx'
import Personal from './pages/Personal.jsx'
import AvaPage from './pages/AvaPage.jsx'
import NotFound from './pages/NotFound.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ScrollToTop />
      <AppShell>
        <Routes>
          <Route path="/" element={<Navigate to="/sanctuary" replace />} />
          <Route path="/sanctuary" element={<Sanctuary />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/:id" element={<ClientProfile />} />
          <Route path="/sessions" element={<Sessions />} />
          <Route path="/growth" element={<Growth />} />
          <Route path="/compass" element={<Compass />} />
          <Route path="/followups" element={<FollowUps />} />
          <Route path="/patterns" element={<Patterns />} />
          <Route path="/library" element={<Library />} />
          <Route path="/flows" element={<Flows />} />
          <Route path="/personal" element={<Personal />} />
          <Route path="/ava" element={<AvaPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  )
}
