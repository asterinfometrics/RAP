import { Link } from 'react-router-dom'
import {
  HiClock,
  HiMapPin,
  HiPhone,
  HiShieldCheck,
  HiStar,
} from 'react-icons/hi2'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import { AGENT_SPECIALTY_FILTERS } from '../../data/agentsData'
import '../../styles/HomeSections.css'
import './AgentFinder.css'

/**
 * Filterable advisor directory section with PIN, city, and specialty filters matching Home styling.
 */
export default function AgentDirectorySection({
  sectionRef,
  agents,
  totalCount,
  cities,
  selectedCity,
  onSelectCity,
  selectedSpecialty,
  onSelectSpecialty,
  onConnectAgent,
  onResetFilters,
}) {
  return (
    <div className="rv-bleed" ref={sectionRef}>
      <section className="rv-section rv-section--white" aria-label="Verified Advisor Directory">
        <div className="rv-inner af-dir-inner">
          {/* Header & Controls aligned cleanly like PortfolioCatalogSection */}
          <div className="af-dir-top">
            <div className="af-dir-copy">
              <h2 className="af-dir-title">
                Verified Regional <span>Specialists.</span>
              </h2>
              <p className="af-dir-sub">
                Showing <strong>{agents.length}</strong> of {totalCount} certified RAP Venture
                advisors ready for on-site tours and title reviews
              </p>
            </div>

            <div className="af-dir-controls">
              <div
                className="af-filter-pills"
                role="tablist"
                aria-label="Filter advisors by specialty"
              >
                {AGENT_SPECIALTY_FILTERS.map((spec) => {
                  const isActive = selectedSpecialty === spec
                  return (
                    <button
                      key={spec}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`af-filter-pill ${isActive ? 'is-active' : ''}`}
                      onClick={() => onSelectSpecialty(spec)}
                    >
                      {spec === 'All' ? 'All Specialties' : spec}
                    </button>
                  )
                })}
              </div>

              <label className="af-city-select-wrap">
                <span className="sr-only">Filter advisors by city</span>
                <select
                  value={selectedCity}
                  onChange={(e) => onSelectCity(e.target.value)}
                  aria-label="Filter advisors by city"
                >
                  <option value="All">All Cities</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {agents.length === 0 ? (
            <div className="af-empty">
              <p>No certified advisors matched your current PIN code or specialty filters.</p>
              <button type="button" className="rv-btn-secondary" onClick={onResetFilters}>
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="af-agents-grid">
              {agents.map((agent) => (
                <article key={agent.id} className="af-agent-card">
                  <div className="af-agent-card__head">
                    <div className={`af-agent-avatar is-${agent.accent}`} aria-hidden="true">
                      <span>{agent.initials}</span>
                    </div>
                    <div className="af-agent-identity">
                      <div className="af-agent-badges">
                        <span className="af-verified-tag">
                          <HiShieldCheck aria-hidden="true" />
                          <span>Verified</span>
                        </span>
                        <span className="af-rating-tag">
                          <HiStar aria-hidden="true" />
                          <span>{agent.rating}</span>
                        </span>
                      </div>
                      <h3 className="af-agent-name">{agent.name}</h3>
                      <p className="af-agent-role">{agent.role}</p>
                    </div>
                  </div>

                  <div className="af-agent-location">
                    <HiMapPin aria-hidden="true" />
                    <span>
                      {agent.city} · {agent.corridor}
                    </span>
                  </div>

                  <div className="af-agent-pins" aria-label="Served PIN codes">
                    {agent.pins.map((pin) => (
                      <span key={pin} className="af-pin-badge">
                        PIN {pin}
                      </span>
                    ))}
                    <span className="af-sla-badge">
                      <HiClock aria-hidden="true" />
                      {agent.responseSla}
                    </span>
                  </div>

                  <p className="af-agent-desc">{agent.highlights}</p>

                  <div className="af-agent-specs">
                    <div>
                      <small>Experience</small>
                      <strong>{agent.experience}</strong>
                    </div>
                    <div>
                      <small>Closings</small>
                      <strong>{agent.closings}+ Deals</strong>
                    </div>
                    <div>
                      <small>Languages</small>
                      <strong>{agent.languages}</strong>
                    </div>
                  </div>

                  <div className="af-agent-rera">
                    <span>RERA ID: {agent.reraId}</span>
                  </div>

                  <div className="af-agent-actions">
                    <button
                      type="button"
                      className="rv-btn-primary af-agent-btn"
                      onClick={() => onConnectAgent(agent)}
                    >
                      <HiPhone aria-hidden="true" />
                      <span>Connect Now</span>
                    </button>
                    <Link to="/consultation" className="rv-btn-secondary af-agent-btn">
                      <span>Book Consult</span>
                      <CurlyArrowIcon />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
