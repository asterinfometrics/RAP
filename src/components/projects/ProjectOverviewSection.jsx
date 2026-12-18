import { HiCheckCircle } from 'react-icons/hi2'

/**
 * Project overview highlights and structured information cards.
 */
export default function ProjectOverviewSection({ project }) {
  return (
    <>
      <article className="ls-detail-block">
        <h2>Project Overview</h2>
        <p>{project.overview}</p>
        <ul className="ls-highlight-list">
          {project.highlights.map((hl) => (
            <li key={hl}>
              <HiCheckCircle aria-hidden="true" />
              <span>{hl}</span>
            </li>
          ))}
        </ul>
      </article>

      <article className="ls-detail-block">
        <h2>Project Information</h2>
        <div className="ls-info-grid">
          <div className="ls-info-item">
            <span>Project Name</span>
            <strong>{project.name}</strong>
          </div>
          <div className="ls-info-item">
            <span>Developer / Builder</span>
            <strong>{project.builder}</strong>
          </div>
          <div className="ls-info-item">
            <span>Location &amp; PIN</span>
            <strong>{project.location}</strong>
          </div>
          <div className="ls-info-item">
            <span>Property Type</span>
            <strong>{project.type}</strong>
          </div>
          <div className="ls-info-item">
            <span>Total Land Area</span>
            <strong>{project.totalLandArea}</strong>
          </div>
          <div className="ls-info-item">
            <span>Total Units</span>
            <strong>{project.totalUnits}</strong>
          </div>
        </div>
      </article>
    </>
  )
}
