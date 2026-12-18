import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiMapPin } from 'react-icons/hi2'

/**
 * Breadcrumb header, pricing summary, and interactive photo gallery for PropertyDetailsPage.
 */
export default function PropertyHeaderGallerySection({ property }) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label={property.title}>
        <div className="rv-inner ls-inner">
          <nav className="ls-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/properties">Properties</Link>
            <span>/</span>
            <span>{property.title}</span>
          </nav>

          <header className="ls-detail-header">
            <div>
              <div className="ls-detail-header__tags">
                <span className="ls-detail-pill">{property.availability}</span>
                <span className="ls-detail-pill is-gold">{property.type}</span>
                <span className="ls-detail-pill">ID: {property.verifiedId}</span>
              </div>
              <h1>{property.title}</h1>
              <p className="ls-card__location">
                <HiMapPin aria-hidden="true" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="ls-detail-price-box">
              <div>
                <small>Asking Price ({property.pricePerSqFt})</small>
                <br />
                <strong>{property.priceLabel}</strong>
              </div>
            </div>
          </header>

          <div className="ls-gallery-grid" aria-label="Property image gallery">
            <div className="ls-gallery-main">
              <img
                src={property.gallery[activePhotoIdx] ?? property.image}
                alt={`${property.title} view ${activePhotoIdx + 1}`}
              />
            </div>

            <div className="ls-gallery-thumbs">
              {property.gallery.map((imgSrc, idx) => (
                <button
                  key={`${property.id}-img-${idx}`}
                  type="button"
                  className={`ls-thumb-btn ${idx === activePhotoIdx ? 'is-active' : ''}`}
                  onClick={() => setActivePhotoIdx(idx)}
                >
                  <img src={imgSrc} alt={`${property.title} thumbnail ${idx + 1}`} />
                  <span className="ls-thumb-tag">0{idx + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
