import ProjectCard from '../shared/ProjectCard'

/**
 * Reusable project showcase grid band used for Featured, All, Recently Added, and Upcoming sections.
 */
export default function ProjectsGridSection({
  sectionRef,
  ariaLabel,
  titlePrefix,
  titleHighlight,
  subtitle,
  countPill,
  projects,
  onEnquire,
  emptyMessage,
  onResetFilters,
}) {
  return (
    <div className="rv-bleed" ref={sectionRef}>
      <section className="rv-section rv-section--white" aria-label={ariaLabel}>
        <div className="rv-inner ls-inner">
          <div className="ls-band-head">
            <div>
              <h2 className="ls-band-title">
                {titlePrefix} <span>{titleHighlight}</span>
              </h2>
              <p className="ls-band-sub">{subtitle}</p>
            </div>
            {countPill && <span className="ls-count-pill">{countPill}</span>}
          </div>

          {projects.length === 0 && emptyMessage ? (
            <div className="ls-empty-state">
              <p>{emptyMessage}</p>
              {onResetFilters && (
                <button type="button" className="rv-btn-secondary" onClick={onResetFilters}>
                  Reset All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="ls-cards-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} onEnquire={onEnquire} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
