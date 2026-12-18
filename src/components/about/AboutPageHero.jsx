import { Link } from 'react-router-dom'
import { HiCheck, HiShieldCheck, HiStar } from 'react-icons/hi2'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import archHeroImg from '../../assets/arch-hero.jpg'
import archCourtyardImg from '../../assets/arch-courtyard.jpg'
import './AboutPageHero.css'

const HERO_QUICK_METRICS = [
  { num: '18', suffix: '+', label: 'Years Advisory' },
  { num: '150', suffix: '+', label: 'Verified Projects' },
  { num: '100', suffix: '%', label: 'Clear-Title Audits' },
]

/**
 * Dedicated Architectural Hero Banner for AboutPage (/about).
 * Matches HeroSection's signature sage-green polygon canvas and gold blueprint gridlines,
 * paired with verified metrics and real architectural photography across all 8 breakpoints.
 */
export default function AboutPageHero() {
  return (
    <div className="abh-bleed">
      <section className="abh-section" aria-label="About RAP Venture Hero">
        <div className="abh-sage-polygon" aria-hidden="true" />

        <div className="abh-container">
          <div className="abh-grid">
            {/* Left Copy & Metrics */}
            <div className="abh-copy">

              <h1 className="abh-title">
                Clarity In Every Title.
              </h1>

              <p className="abh-desc">
                Since 2008, RAP Venture has united verified residential builders, clear-title land
                developments, and regional advisory specialists on one transparent platform — helping
                families and investors buy with zero uncertainty.
              </p>

              <div className="abh-actions">
                <Link to="/consultation" className="abh-btn-primary">
                  <span>Schedule Consultation</span>
                  <CurlyArrowIcon />
                </Link>
                <Link to="/agent-finder" className="abh-btn-secondary">
                  Find Local Advisor
                </Link>
              </div>

              <div className="abh-metrics" aria-label="RAP Venture key highlights">
                {HERO_QUICK_METRICS.map((item) => (
                  <div key={item.label} className="abh-metric-card">
                    <strong>
                      {item.num}
                      <em>{item.suffix}</em>
                    </strong>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Architectural Visual Showcase */}
            <div className="abh-visual">
              <div className="abh-visual-stage">
                <div className="abh-badges">
                  <span className="abh-pill">
                    <i className="abh-pill__icon">
                      <HiCheck aria-hidden="true" />
                    </i>
                    <span>RERA &amp; Title Audited</span>
                  </span>
                  <span className="abh-pill">
                    <i className="abh-pill__icon is-gold">
                      <HiStar aria-hidden="true" />
                    </i>
                    <span>4.5/5 Client Rating</span>
                  </span>
                </div>

                <div className="abh-frame-stack">
                  <figure className="abh-frame-main">
                    <img
                      src={archHeroImg}
                      alt="Glass-front residence overlooking tranquil lake curated by RAP Venture"
                    />
                  </figure>
                  <figure className="abh-frame-inset">
                    <img
                      src={archCourtyardImg}
                      alt="Courtyard pavilion and landscaped greens in a RAP Venture estate"
                    />
                  </figure>
                </div>

                <div className="abh-nameplate">
                  <div className="abh-nameplate__info">
                    <strong>RAP Venture Advisory Desk</strong>
                    <span>Residential · Commercial · Approved Plots</span>
                  </div>
                  <span className="abh-nameplate__badge">
                    <HiShieldCheck aria-hidden="true" />
                    <span>Zero Brokerage Surprise</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
