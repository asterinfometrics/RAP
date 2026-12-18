import {
  HiBuildingOffice2,
  HiHomeModern,
  HiMap,
  HiSparkles,
} from 'react-icons/hi2'
import { PROJECTS_CATALOG } from '../../data/listingsData'

const PROJECT_CATEGORIES = [
  { type: 'Apartment', desc: 'Sky residences & gated wings', icon: HiBuildingOffice2 },
  { type: 'Villa', desc: 'Independent & waterfront estates', icon: HiHomeModern },
  { type: 'Commercial', desc: 'Grade-A offices & retail', icon: HiSparkles },
  { type: 'Plots', desc: 'Clear-title gated parcels', icon: HiMap },
]

/**
 * Interactive category selection tiles for ProjectsPage.
 */
export default function ProjectsCategoriesSection({ activeType, onSelectCategory }) {
  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Project Categories">
        <div className="rv-inner ls-inner">
          <div className="ls-band-head">
            <div>
              <h2 className="ls-band-title">
                Browse By <span>Project Category.</span>
              </h2>
              <p className="ls-band-sub">Click any asset category below to filter projects</p>
            </div>
          </div>

          <div className="ls-categories-grid">
            {PROJECT_CATEGORIES.map((cat) => {
              const Icon = cat.icon
              const count = PROJECTS_CATALOG.filter((p) => p.type === cat.type).length
              const isActive = activeType === cat.type
              return (
                <button
                  key={cat.type}
                  type="button"
                  className={`ls-cat-tile ${isActive ? 'is-active' : ''}`}
                  onClick={() => onSelectCategory(cat.type)}
                >
                  <span className="ls-cat-tile__icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <strong>{cat.type}</strong>
                  <span>
                    {cat.desc} · {count} Projects
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
