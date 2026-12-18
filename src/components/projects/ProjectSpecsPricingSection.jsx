import { HiCheckCircle } from 'react-icons/hi2'

/**
 * Unit configurations, direct builder pricing table, and project amenities grid.
 */
export default function ProjectSpecsPricingSection({ project }) {
  return (
    <>
      <article className="ls-detail-block">
        <h2>Price Details &amp; Configuration</h2>
        <p style={{ marginBottom: '14px' }}>
          Starting at <strong>{project.startingPrice}</strong> with{' '}
          <strong>{project.availableUnits} units</strong> currently available under direct builder
          pricing.
        </p>
        <div className="ls-config-table">
          {project.unitConfigs.map((cfg) => (
            <div key={cfg.bhk} className="ls-config-row">
              <div>
                <strong>{cfg.bhk}</strong>
                <br />
                <span>
                  {cfg.size} · {cfg.facing}
                </span>
              </div>
              <span>{cfg.available}</span>
              <span className="ls-config-price">{cfg.price}</span>
            </div>
          ))}
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Amenities &amp; Lifestyle</h2>
        <div className="ls-amenities-grid">
          {project.amenities.map((am) => (
            <div key={am} className="ls-amenity-item">
              <HiCheckCircle aria-hidden="true" />
              <span>{am}</span>
            </div>
          ))}
        </div>
      </article>
    </>
  )
}
