import { Link } from 'react-router-dom'
import { HiMapPin, HiShieldCheck } from 'react-icons/hi2'
import CurlyArrowIcon from './CurlyArrowIcon'
import '../../styles/ListingShared.css'

export default function PlotCard({ plot, onEnquiry }) {
  return (
    <article className="ls-card">
      <div className="ls-card__media">
        <img src={plot.image} alt={plot.title} loading="lazy" />
        <span className="ls-card__badge">{plot.category}</span>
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
      </div>

      <div className="ls-card__body">
        <div className="ls-card__top">
          <h3 className="ls-card__title">{plot.title}</h3>
          <span className="ls-card__price">{plot.priceLabel}</span>
        </div>

        <p className="ls-card__loc">
          <HiMapPin aria-hidden="true" />
          <span>
            {plot.location} · PIN {plot.pin}
          </span>
        </p>

        <div className="ls-card__meta">
          <span>
            {plot.lengthFt}×{plot.widthFt} ft ({plot.areaSqFt.toLocaleString()} sq.ft)
          </span>
          <span>₹{plot.pricePerSqFt.toLocaleString()}/sq.ft</span>
          <span>{plot.cornerPlot ? 'Corner Plot' : plot.facing}</span>
        </div>

        <div className="ls-card__approval">
          <HiShieldCheck aria-hidden="true" />
          <span>
            {plot.approvalType} · {plot.roadWidth}
          </span>
        </div>

        <div className="ls-card__actions">
          <Link to={`/plots/${plot.id}`} className="ls-btn-primary">
            <span>View Plot Details</span>
            <CurlyArrowIcon />
          </Link>
          <button
            type="button"
            className="ls-btn-secondary"
            onClick={() => onEnquiry?.(plot)}
          >
            Enquire
          </button>
        </div>
      </div>
    </article>
  )
}
