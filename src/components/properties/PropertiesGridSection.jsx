import PropertyCard from '../shared/PropertyCard'

/**
 * Reusable property showcase grid band used for Featured, All, Residential, Commercial, and Recent sections.
 */
export default function PropertiesGridSection({
  sectionRef,
  ariaLabel,
  titlePrefix,
  titleHighlight,
  subtitle,
  countPill,
  properties,
  onContact,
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

          {properties.length === 0 && emptyMessage ? (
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
              {properties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} onContact={onContact} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
