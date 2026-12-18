import {
  HiArrowTopRightOnSquare,
  HiCheckCircle,
  HiMapPin,
  HiShieldCheck,
} from 'react-icons/hi2'

/**
 * Property description, full specifications, amenities, nearby facilities, Google Maps pin, and audit block.
 */
export default function PropertySpecsMapSection({ property }) {
  const mapsUrl = `https://www.google.com/maps?q=${property.mapCoords.lat},${property.mapCoords.lng}`

  return (
    <div className="ls-detail-main">
      <article className="ls-detail-block">
        <h2>Property Description</h2>
        <p>{property.description}</p>
      </article>

      <article className="ls-detail-block">
        <h2>Specifications, Price, Floor &amp; Area Details</h2>
        <div className="ls-info-grid">
          <div className="ls-info-item">
            <span>Price Details</span>
            <strong>
              {property.priceLabel} ({property.pricePerSqFt})
            </strong>
          </div>
          <div className="ls-info-item">
            <span>Floor Information</span>
            <strong>{property.floorInfo}</strong>
          </div>
          <div className="ls-info-item">
            <span>Property Area</span>
            <strong>
              {property.areaSqFt.toLocaleString()} sq.ft Built-Up (
              {property.carpetSqFt.toLocaleString()} sq.ft Carpet)
            </strong>
          </div>
          {property.specifications.map((spec) => (
            <div key={spec.label} className="ls-info-item">
              <span>{spec.label}</span>
              <strong>{spec.value}</strong>
            </div>
          ))}
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Amenities</h2>
        <div className="ls-amenities-grid">
          {property.amenities.map((am) => (
            <div key={am} className="ls-amenity-item">
              <HiCheckCircle aria-hidden="true" />
              <span>{am}</span>
            </div>
          ))}
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Location Map &amp; Nearby Facilities</h2>
        <div className="ls-info-grid" style={{ marginBottom: '14px' }}>
          {property.nearbyFacilities.map((fac) => (
            <div key={fac.label} className="ls-info-item">
              <span>{fac.label}</span>
              <strong>{fac.dist}</strong>
            </div>
          ))}
        </div>

        <div className="ls-map-box">
          <span className="ls-map-pin-icon">
            <HiMapPin aria-hidden="true" />
          </span>
          <strong>{property.location}</strong>
          <p>
            Coordinates: {property.mapCoords.lat}° N, {property.mapCoords.lng}° E
          </p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="rv-btn-primary">
            <span>Open Location in Google Maps</span>
            <HiArrowTopRightOnSquare aria-hidden="true" />
          </a>
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Seller &amp; Verification Audit</h2>
        <div className="ls-info-grid" style={{ marginBottom: '14px' }}>
          <div className="ls-info-item">
            <span>Listed By ({property.sellerType})</span>
            <strong>{property.sellerName}</strong>
          </div>
          <div className="ls-info-item">
            <span>Credentials</span>
            <strong>{property.sellerExperience}</strong>
          </div>
          <div className="ls-info-item">
            <span>Direct Contact</span>
            <strong>{property.sellerPhone}</strong>
          </div>
          <div className="ls-info-item">
            <span>Audit ID</span>
            <strong>{property.verifiedId}</strong>
          </div>
        </div>

        <ul className="ls-highlight-list">
          {property.verificationChecks.map((check) => (
            <li key={check}>
              <HiShieldCheck aria-hidden="true" />
              <span>{check}</span>
            </li>
          ))}
        </ul>
      </article>
    </div>
  )
}
