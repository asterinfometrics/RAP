import { Link } from 'react-router-dom'
import {
  HiBuildingOffice2,
  HiHomeModern,
  HiMapPin,
  HiShieldCheck,
} from 'react-icons/hi2'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import archHeroImg from '../../assets/arch-hero.jpg'
import archTowerImg from '../../assets/arch-tower.jpg'
import '../../styles/HomeSections.css'
import './LatestUpdatesSection.css'

const LATEST_RELEASES = [
  {
    id: 'lu-1',
    title: 'Amethyst Sky Residences',
    locationPin: 'NORTH HILL · PIN 560024',
    priceSpec: '3 & 4 BHK Sky Suites · From $840k',
    launchBadge: 'New Launch · Q3',
    statusTop: 'Available',
    statusMain: 'For Booking',
    image: archTowerImg,
    imageClass: 'lu-card__img--tower',
    route: '/projects',
    specs: ['tower', 'pin', 'verified'],
  },
  {
    id: 'lu-2',
    title: 'Lakeview Crest Plots Phase II',
    locationPin: 'LAKEVIEW · PIN 560034',
    priceSpec: '28 Villa Parcels · From $445k',
    launchBadge: 'Upcoming Release',
    statusTop: 'Open For',
    statusMain: 'Pre-Launch',
    image: archHeroImg,
    imageClass: 'lu-card__img--lake',
    route: '/plots',
    specs: ['pin', 'home', 'verified'],
  },
]

function InsideSpecIcon({ kind }) {
  if (kind === 'tower') return <HiBuildingOffice2 aria-hidden="true" />
  if (kind === 'home') return <HiHomeModern aria-hidden="true" />
  if (kind === 'pin') return <HiMapPin aria-hidden="true" />
  return <HiShieldCheck aria-hidden="true" />
}

/**
 * Latest Updates section featuring 2x2 stepped cutout architectural showcase cards
 * for new launches and upcoming phases across RAP Venture.
 */
export default function LatestUpdatesSection() {
  return (
    <div className="lu-bleed">
      <section className="lu-section" aria-label="New Launches and Upcoming Releases">
        <div className="lu-inner">
          <div className="lu-header">
            <div className="lu-header__copy">
              <h2 className="lu-title">
                New Launches &amp;
                <br />
                <span>Upcoming Releases.</span>
              </h2>
              <p className="lu-subtitle">
                Stay ahead of pre-launch allotments, upcoming residential towers, and newly opened
                RERA-approved plot phases across key corridors.
              </p>
            </div>

            <Link to="/projects" className="rv-btn-primary">
              <span>All Projects</span>
              <CurlyArrowIcon />
            </Link>
          </div>

          <div className="lu-grid">
            {LATEST_RELEASES.map((item) => (
              <Link key={item.id} to={item.route} className="lu-card">
                <img
                  src={item.image}
                  alt={item.title}
                  className={`lu-card__img ${item.imageClass}`}
                  loading="lazy"
                />
                <span className="lu-card__launch-pill">{item.launchBadge}</span>

                {/* Stepped L-shaped Architectural Overlay Panel */}
                <div className="lu-notch-panel">
                  <div className="lu-notch-top">
                    <h3 className="lu-notch-title">{item.title}</h3>
                    <span className="lu-notch-loc">{item.locationPin}</span>
                  </div>

                  <div className="lu-notch-bottom">
                    <div className="lu-notch-plus-row">
                      <span className="lu-notch-price">{item.priceSpec}</span>
                      <span className="lu-notch-plus" aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M6 1.5V10.5M1.5 6H10.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </div>

                    <div className="lu-notch-footer">
                      <div className="lu-inside">
                        <span className="lu-inside__label">Highlights</span>
                        <div className="lu-inside__icons">
                          {item.specs.map((spec, idx) => (
                            <span key={idx} className="lu-inside__circle">
                              <InsideSpecIcon kind={spec} />
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="lu-status-stack">
                        <small>{item.statusTop}</small>
                        <strong>{item.statusMain}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
