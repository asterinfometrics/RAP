import { Link } from 'react-router-dom'
import { HiBuildingOffice2, HiMapPin, HiShieldCheck } from 'react-icons/hi2'
import CurlyArrowIcon from './CurlyArrowIcon'

/**
 * Reusable Project Card displaying all required details and actions.
 */
export default function ProjectCard({ project, onEnquire }) {
  return (
    <article className="ls-card">
      <Link to={`/projects/${project.id}`} className="ls-card__media">
        <img src={project.image} alt={project.name} loading="lazy" />
        <span className={`ls-badge ls-badge--status is-${project.status.toLowerCase()}`}>
          {project.status}
        </span>
        <span className="ls-badge ls-badge--type">{project.type}</span>
      </Link>

      <div className="ls-card__body">
        <div className="ls-card__top-meta">
          <span className="ls-card__builder">{project.builder}</span>
          <span className="ls-card__approval">
            <HiShieldCheck aria-hidden="true" />
            {project.approval}
          </span>
        </div>

        <Link to={`/projects/${project.id}`} className="ls-card__title-link">
          <h3>{project.name}</h3>
        </Link>

        <p className="ls-card__location">
          <HiMapPin aria-hidden="true" />
          <span>{project.location}</span>
        </p>

        <div className="ls-card__specs">
          <span>
            <HiBuildingOffice2 aria-hidden="true" />
            {project.configurations.join(', ')}
          </span>
          <span>{project.possession}</span>
        </div>

        <div className="ls-card__price-row">
          <div>
            <small>Price Range</small>
            <strong>{project.priceRange}</strong>
          </div>
          <span className="ls-card__units">{project.availableUnits} Units Left</span>
        </div>

        <div className="ls-card__actions">
          <Link to={`/projects/${project.id}`} className="rv-btn-primary ls-card__btn">
            <span>View Details</span>
            <CurlyArrowIcon />
          </Link>
          <button
            type="button"
            className="rv-btn-secondary ls-card__btn"
            onClick={() => onEnquire(project)}
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  )
}
