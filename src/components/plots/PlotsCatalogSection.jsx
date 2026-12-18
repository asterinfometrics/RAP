import PlotCard from '../shared/PlotCard'

const PLOT_COLLECTIONS = [
  { id: 'all', label: 'All Plots' },
  { id: 'featured', label: 'Featured Plots' },
  { id: 'residential', label: 'Residential Plots' },
  { id: 'commercial', label: 'Commercial Plots' },
  { id: 'approved', label: 'Approved Layouts' },
  { id: 'premium', label: 'Premium Plots' },
  { id: 'recent', label: 'Recently Added' },
]

/**
 * Interactive plot collections tab switcher and card grid.
 */
export default function PlotsCatalogSection({
  collection,
  onCollectionChange,
  plots,
  onEnquiry,
  onResetFilters,
}) {
  return (
    <>
      <div className="ls-tabs" role="tablist" aria-label="Plot collections">
        {PLOT_COLLECTIONS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={collection === tab.id}
            className={`ls-tab ${collection === tab.id ? 'is-active' : ''}`}
            onClick={() => onCollectionChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {plots.length > 0 ? (
        <div className="ls-grid">
          {plots.map((plot) => (
            <PlotCard key={plot.id} plot={plot} onEnquiry={onEnquiry} />
          ))}
        </div>
      ) : (
        <div className="ls-empty">
          <p>No plots match your current filter selection.</p>
          <button type="button" className="ls-btn-primary" onClick={onResetFilters}>
            Clear Filters
          </button>
        </div>
      )}
    </>
  )
}
