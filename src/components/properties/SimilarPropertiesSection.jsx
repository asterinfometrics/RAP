import { Link } from 'react-router-dom'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import PropertyCard from '../shared/PropertyCard'

/**
 * Similar comparable audited properties band at bottom of PropertyDetailsPage.
 */
export default function SimilarPropertiesSection({ properties, onContact }) {
  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Similar Properties">
        <div className="rv-inner ls-inner">
          <div className="ls-band-head">
            <div>
              <h2 className="ls-band-title">
                Similar <span>Properties.</span>
              </h2>
              <p className="ls-band-sub">Comparable audited properties available across nearby PINs</p>
            </div>
            <Link to="/properties" className="rv-btn-secondary">
              <span>View All Properties</span>
              <CurlyArrowIcon />
            </Link>
          </div>

          <div className="ls-cards-grid">
            {properties.map((item) => (
              <PropertyCard key={item.id} property={item} onContact={onContact} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
