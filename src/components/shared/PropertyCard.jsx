import { Link } from 'react-router-dom'
import { HiArrowsPointingOut, HiHomeModern, HiMapPin } from 'react-icons/hi2'
import CurlyArrowIcon from './CurlyArrowIcon'

/**
 * Reusable Individual Property Card displaying all required specs and actions.
 */
export default function PropertyCard({ property, onContact }) {
  return (
    <article className="ls-card">
      <Link to={`/properties/${property.id}`} className="ls-card__media">
        <img src={property.image} alt={property.title} loading="lazy" />
        <span className="ls-badge ls-badge--status is-completed">
          {property.availability}
        </span>
        <span className="ls-badge ls-badge--type">{property.type}</span>
      </Link>

      <div className="ls-card__body">
        <div className="ls-card__top-meta">
          <span className="ls-card__builder">{property.segment}</span>
          <span className="ls-card__approval">{property.sellerType} Listing</span>
        </div>

        <Link to={`/properties/${property.id}`} className="ls-card__title-link">
          <h3>{property.title}</h3>
        </Link>

        <p className="ls-card__location">
          <HiMapPin aria-hidden="true" />
          <span>{property.location}</span>
        </p>

        <div className="ls-card__specs">
          <span>
            <HiHomeModern aria-hidden="true" />
            {property.bhk}
          </span>
          <span>
            <HiArrowsPointingOut aria-hidden="true" />
            {property.areaSqFt.toLocaleString()} sq.ft
          </span>
        </div>

        <div className="ls-card__price-row">
          <div>
            <small>{property.furnishing}</small>
            <strong>{property.priceLabel}</strong>
          </div>
          <span className="ls-card__units">{property.pricePerSqFt}</span>
        </div>

        <div className="ls-card__actions">
          <Link to={`/properties/${property.id}`} className="rv-btn-primary ls-card__btn">
            <span>View Details</span>
            <CurlyArrowIcon />
          </Link>
          <button
            type="button"
            className="rv-btn-secondary ls-card__btn"
            onClick={() => onContact(property)}
          >
            Contact Seller
          </button>
        </div>
      </div>
    </article>
  )
}
