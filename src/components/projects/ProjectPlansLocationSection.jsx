import { useState } from 'react'
import { HiArrowDownTray, HiArrowTopRightOnSquare, HiMapPin } from 'react-icons/hi2'

/**
 * Floor plans switcher, master plan schematic, location advantages, approvals, and Google Maps link.
 */
export default function ProjectPlansLocationSection({ project, onDownloadBrochure }) {
  const [selectedPlanId, setSelectedPlanId] = useState(project.floorPlans[0]?.id ?? '')

  const activePlan =
    project.floorPlans.find((fp) => fp.id === selectedPlanId) ?? project.floorPlans[0]
  const mapsUrl = `https://www.google.com/maps?q=${project.mapCoords.lat},${project.mapCoords.lng}`

  return (
    <>
      <article className="ls-detail-block">
        <h2>Floor Plans</h2>
        <div className="ls-loc-tabs">
          {project.floorPlans.map((fp) => (
            <button
              key={fp.id}
              type="button"
              className={`ls-loc-tab ${fp.id === activePlan?.id ? 'is-active' : ''}`}
              onClick={() => setSelectedPlanId(fp.id)}
            >
              {fp.label}
            </button>
          ))}
        </div>

        {activePlan && (
          <div className="ls-plan-frame">
            <svg className="ls-plan-svg" viewBox="0 0 260 190" fill="none" aria-hidden="true">
              <rect
                x="14"
                y="14"
                width="232"
                height="162"
                rx="6"
                fill="#ffffff"
                stroke="#0c6b4f"
                strokeWidth="2.4"
              />
              <rect
                x="24"
                y="24"
                width="110"
                height="72"
                fill="#edf4ee"
                stroke="#161816"
                strokeWidth="1.2"
              />
              <rect
                x="134"
                y="24"
                width="102"
                height="72"
                fill="#f7f9f7"
                stroke="#161816"
                strokeWidth="1.2"
              />
              <rect
                x="24"
                y="96"
                width="84"
                height="70"
                fill="#f7f9f7"
                stroke="#161816"
                strokeWidth="1.2"
              />
              <rect
                x="108"
                y="96"
                width="128"
                height="70"
                fill="#edf4ee"
                stroke="#161816"
                strokeWidth="1.2"
              />
              <text x="52" y="64" fill="#161816" fontSize="10" fontWeight="700">
                LIVING / DINING
              </text>
              <text x="152" y="64" fill="#0c6b4f" fontSize="10" fontWeight="700">
                MASTER SUITE
              </text>
              <text x="42" y="135" fill="#161816" fontSize="9.5" fontWeight="700">
                KITCHEN
              </text>
              <text x="138" y="135" fill="#c37b09" fontSize="10" fontWeight="700">
                SUN DECK &amp; BEDROOMS
              </text>
            </svg>
            <div className="ls-plan-meta">
              <h3>{activePlan.label}</h3>
              <p>
                Area: <strong>{activePlan.area}</strong> ({activePlan.dims})
              </p>
              <p>
                Layout: <strong>{activePlan.bedrooms}</strong> · {activePlan.balconies}
              </p>
            </div>
          </div>
        )}
      </article>

      <article className="ls-detail-block">
        <h2>Master Plan Overview</h2>
        <p>{project.masterPlan.summary}</p>
        <div className="ls-plan-frame">
          <svg className="ls-plan-svg" viewBox="0 0 260 170" fill="none" aria-hidden="true">
            <rect
              x="10"
              y="10"
              width="240"
              height="150"
              rx="10"
              fill="#ffffff"
              stroke="#161816"
              strokeWidth="2"
            />
            <circle cx="130" cy="85" r="34" fill="#b8cfb8" stroke="#0c6b4f" strokeWidth="1.8" />
            <rect
              x="28"
              y="26"
              width="52"
              height="118"
              rx="6"
              fill="#edf4ee"
              stroke="#0c6b4f"
              strokeWidth="1.4"
            />
            <rect
              x="180"
              y="26"
              width="52"
              height="118"
              rx="6"
              fill="#edf4ee"
              stroke="#0c6b4f"
              strokeWidth="1.4"
            />
            <text x="98" y="88" fill="#161816" fontSize="9.5" fontWeight="700">
              CENTRAL GREEN
            </text>
            <text x="36" y="88" fill="#0c6b4f" fontSize="9" fontWeight="700">
              ZONE A
            </text>
            <text x="188" y="88" fill="#0c6b4f" fontSize="9" fontWeight="700">
              ZONE B
            </text>
          </svg>
          <div className="ls-info-grid">
            <div className="ls-info-item">
              <span>Open Greens</span>
              <strong>{project.masterPlan.openSpace}</strong>
            </div>
            <div className="ls-info-item">
              <span>Development Wings</span>
              <strong>{project.masterPlan.towers}</strong>
            </div>
            <div className="ls-info-item">
              <span>Entry &amp; Access</span>
              <strong>{project.masterPlan.gates}</strong>
            </div>
          </div>
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Location Advantages</h2>
        <div className="ls-loc-groups">
          {project.locationAdvantages.map((loc) => (
            <div key={loc.group} className="ls-loc-group">
              <h3>{loc.group}</h3>
              <ul>
                {loc.items.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Project Status &amp; RERA Approvals</h2>
        <div className="ls-info-grid">
          <div className="ls-info-item">
            <span>Current Status</span>
            <strong>
              {project.status} ({project.possession})
            </strong>
          </div>
          <div className="ls-info-item">
            <span>Expected Handover</span>
            <strong>{project.handoverDate}</strong>
          </div>
          <div className="ls-info-item">
            <span>Statutory Approval</span>
            <strong>{project.approval}</strong>
          </div>
          <div className="ls-info-item">
            <span>RERA Registration ID</span>
            <strong>{project.reraNumber}</strong>
          </div>
        </div>
        <div style={{ marginTop: '14px' }}>
          <small>Construction Completion: {project.completionPercent}%</small>
          <div className="ls-progress-bar">
            <div
              className="ls-progress-bar__fill"
              style={{ width: `${project.completionPercent}%` }}
            />
          </div>
        </div>
      </article>

      <article className="ls-detail-block">
        <h2>Brochure &amp; Google Maps Location</h2>
        <div className="ls-map-box">
          <span className="ls-map-pin-icon">
            <HiMapPin aria-hidden="true" />
          </span>
          <strong>{project.mapCoords.zoneLabel}</strong>
          <p>
            Coordinates: {project.mapCoords.lat}° N, {project.mapCoords.lng}° E · Direct site pin
            verified by RAP field engineering team.
          </p>
          <div className="ls-search-actions">
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rv-btn-primary"
            >
              <span>Open Google Maps</span>
              <HiArrowTopRightOnSquare aria-hidden="true" />
            </a>
            <button type="button" className="rv-btn-secondary" onClick={onDownloadBrochure}>
              <HiArrowDownTray aria-hidden="true" />
              <span>Download Brochure PDF</span>
            </button>
          </div>
        </div>
      </article>
    </>
  )
}
