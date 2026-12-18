import ProjectCard from '../shared/ProjectCard'

const LOCATION_ZONES = [
  { id: 'all', label: 'All Corridors' },
  { id: '560024', label: 'North Hill · 560024' },
  { id: '560034', label: 'Lakeview · 560034' },
  { id: '560066', label: 'Tech Corridor · 560066' },
  { id: '560102', label: 'Meadow Gardens · 560102' },
  { id: '560048', label: 'Riverside · 560048' },
  { id: 'Hyderabad', label: 'Hyderabad · 500032' },
  { id: 'Pune', label: 'Pune · 411045' },
  { id: 'Chennai', label: 'Chennai · 600119' },
]

/**
 * Location/corridor filter tabs and filtered projects grid.
 */
export default function ProjectsLocationSection({
  activeZone,
  onZoneChange,
  projects,
  onEnquire,
}) {
  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Location Based Projects">
        <div className="rv-inner ls-inner">
          <div className="ls-band-head">
            <div>
              <h2 className="ls-band-title">
                Location-Based <span>Projects.</span>
              </h2>
              <p className="ls-band-sub">Explore verified mandates organized by city and PIN corridor</p>
            </div>
          </div>

          <div className="ls-loc-tabs" role="tablist" aria-label="Filter projects by corridor">
            {LOCATION_ZONES.map((zone) => (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={activeZone === zone.id}
                className={`ls-loc-tab ${activeZone === zone.id ? 'is-active' : ''}`}
                onClick={() => onZoneChange(zone.id)}
              >
                {zone.label}
              </button>
            ))}
          </div>

          <div className="ls-cards-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} onEnquire={onEnquire} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
