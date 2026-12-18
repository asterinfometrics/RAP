import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiArrowLeft, HiMapPin } from 'react-icons/hi2'

/**
 * Back navigation, plot title/pricing header, and site gallery for PlotDetailsPage.
 */
export default function PlotHeaderGallerySection({ plot }) {
  const [activeImage, setActiveImage] = useState(plot.gallery?.[0] || plot.image)

  return (
    <>
      <Link to="/plots" className="ls-back-link">
        <HiArrowLeft aria-hidden="true" />
        <span>Back to All Plots</span>
      </Link>

      <header className="ls-details-head">
        <div>
          <span className="ls-details-tag">
            {plot.category} Plot · {plot.tier}
          </span>
          <h1 className="ls-details-title">{plot.title}</h1>
          <p className="ls-details-loc">
            <HiMapPin aria-hidden="true" />
            <span>
              {plot.layoutName} · {plot.location} (PIN {plot.pin})
            </span>
          </p>
        </div>
        <div className="ls-details-price-box">
          <span
            className={`ls-card__status ${
              plot.availability === 'Available'
                ? 'is-available'
                : plot.availability === 'Reserved'
                  ? 'is-reserved'
                  : 'is-sold'
            }`}
          >
            {plot.availability}
          </span>
          <strong>{plot.priceLabel}</strong>
          <small>₹{plot.pricePerSqFt.toLocaleString()} / sq.ft</small>
        </div>
      </header>

      <section className="ls-detail-card" aria-label="Plot Gallery">
        <h2>Plot Gallery</h2>
        <div className="ls-gallery">
          <div className="ls-gallery__main">
            <img src={activeImage} alt={plot.title} />
          </div>
          <div className="ls-gallery__thumbs">
            {(plot.gallery || [plot.image]).map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`ls-gallery__thumb ${activeImage === img ? 'is-active' : ''}`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt={`${plot.title} view ${idx + 1}`} />
              </button>
            ))}
          </div>
          <p className="ls-gallery__note">{plot.videoNote}</p>
        </div>
      </section>
    </>
  )
}
