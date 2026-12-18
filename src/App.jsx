import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import CurvedNavbar from './components/layout/CurvedNavbar'
import SiteFooter from './components/layout/SiteFooter'
import {
  AboutPage,
  AgentFinderPage,
  ConsultationPage,
  ContactPage,
  HomePage,
  PlotDetailsPage,
  PlotsPage,
  ProjectDetailsPage,
  ProjectsPage,
  PropertiesPage,
  PropertyDetailsPage,
} from './pages'
import './App.css'

function ScrollResetOnRouteChange() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <div className="app-shell">
      <ScrollResetOnRouteChange />
      <CurvedNavbar />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/:propertyId" element={<PropertyDetailsPage />} />
          <Route path="/plots" element={<PlotsPage />} />
          <Route path="/plots/:id" element={<PlotDetailsPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          <Route path="/agent-finder" element={<AgentFinderPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <SiteFooter />
      </main>
    </div>
  )
}
