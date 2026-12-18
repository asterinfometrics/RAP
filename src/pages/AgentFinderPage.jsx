import { useMemo, useRef, useState } from 'react'
import AgentDirectorySection from '../components/agents/AgentDirectorySection'
import AgentFinderHeroSection from '../components/agents/AgentFinderHeroSection'
import AgentMatchStepsSection from '../components/agents/AgentMatchStepsSection'
import ListingModal from '../components/shared/ListingModal'
import { AGENTS_DIRECTORY } from '../data/agentsData'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

/**
 * Agent Finder Page — composes PIN-code advisor hero, filterable specialist directory,
 * matching assurance steps, and direct advisor connect modal.
 */
export default function AgentFinderPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPin, setSelectedPin] = useState('all')
  const [selectedCity, setSelectedCity] = useState('All')
  const [selectedSpecialty, setSelectedSpecialty] = useState('All')
  const [connectAgent, setConnectAgent] = useState(null)
  const directoryRef = useRef(null)

  const cities = useMemo(
    () => Array.from(new Set(AGENTS_DIRECTORY.map((agent) => agent.city))),
    [],
  )

  const filteredAgents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return AGENTS_DIRECTORY.filter((agent) => {
      if (selectedPin !== 'all' && !agent.pins.includes(selectedPin)) {
        return false
      }
      if (selectedCity !== 'All' && agent.city !== selectedCity) {
        return false
      }
      if (selectedSpecialty !== 'All' && !agent.specialties.includes(selectedSpecialty)) {
        return false
      }
      if (query) {
        const haystack = [
          agent.name,
          agent.role,
          agent.city,
          agent.corridor,
          agent.reraId,
          agent.languages,
          agent.highlights,
          ...agent.pins,
          ...agent.specialties,
        ]
          .join(' ')
          .toLowerCase()

        if (!haystack.includes(query)) {
          return false
        }
      }
      return true
    })
  }, [searchQuery, selectedPin, selectedCity, selectedSpecialty])

  const scrollToDirectory = () => {
    directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectPin = (pinId) => {
    setSelectedPin(pinId)
    if (pinId !== 'all') {
      scrollToDirectory()
    }
  }

  const handleResetFilters = () => {
    setSearchQuery('')
    setSelectedPin('all')
    setSelectedCity('All')
    setSelectedSpecialty('All')
  }

  return (
    <div className="page-stack page-stack--home af-page">
      <AgentFinderHeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedPin={selectedPin}
        onSelectPin={handleSelectPin}
        onSearchSubmit={scrollToDirectory}
      />

      <AgentDirectorySection
        sectionRef={directoryRef}
        agents={filteredAgents}
        totalCount={AGENTS_DIRECTORY.length}
        cities={cities}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        selectedSpecialty={selectedSpecialty}
        onSelectSpecialty={setSelectedSpecialty}
        onConnectAgent={setConnectAgent}
        onResetFilters={handleResetFilters}
      />

      <AgentMatchStepsSection />

      <ListingModal
        key={connectAgent?.id ?? 'none'}
        isOpen={Boolean(connectAgent)}
        onClose={() => setConnectAgent(null)}
        title={connectAgent ? `Connect With ${connectAgent.name}` : ''}
        subtitle={connectAgent ? `${connectAgent.role} · ${connectAgent.corridor}` : ''}
        sellerMeta={
          connectAgent
            ? {
                name: `${connectAgent.name} (${connectAgent.city})`,
                role: `${connectAgent.pins.map((p) => `PIN ${p}`).join(', ')} · ${connectAgent.reraId}`,
              }
            : null
        }
        defaultNote={
          connectAgent
            ? `Hi ${connectAgent.name}, I would like guidance on properties/plots in ${connectAgent.pins.join(', ')}.`
            : ''
        }
      />
    </div>
  )
}
