import { Link } from 'react-router-dom'
import {
  HiBuildingOffice2,
  HiChatBubbleLeftRight,
  HiCheckBadge,
  HiMap,
  HiUsers,
} from 'react-icons/hi2'
import CurlyArrowIcon from './CurlyArrowIcon'
import '../../styles/HomeSections.css'

const SERVICES_LIST = [
  {
    id: 'srv-direct',
    tag: 'BUILDER ADVISORY',
    title: 'Direct Consultation',
    description:
      'One-on-one project briefings with principal advisors covering floor plans, builder pedigree, and developer-direct pricing.',
    points: ['Floor-plan walkthroughs', 'Zero intermediary markup'],
    icon: HiBuildingOffice2,
    ctaLabel: 'Book Session',
    route: '/consultation',
  },
  {
    id: 'srv-user',
    tag: 'BUYER GUIDANCE',
    title: 'User Consultation',
    description:
      'Tailored homebuyer guidance for financing structuring, RERA registration validation, and customized family shortlists.',
    points: ['RERA & legal verification', 'Home loan readiness check'],
    icon: HiChatBubbleLeftRight,
    ctaLabel: 'Start Consultation',
    route: '/consultation',
  },
  {
    id: 'srv-plot',
    tag: 'LAND & PARCELS',
    title: 'Plot Selling',
    description:
      'Clear-title residential and commercial plot acquisitions plus transparent resale valuation and documentation handling.',
    points: ['Title deed & survey audit', 'Fast registration transfer'],
    icon: HiMap,
    ctaLabel: 'Explore Plots',
    route: '/plots',
  },
  {
    id: 'srv-agent',
    tag: 'LOCAL EXPERTS',
    title: 'Agent Finder',
    description:
      'Instantly locate verified RAP Venture neighborhood specialists by PIN code for site visits and hyperlocal market insights.',
    points: ['PIN code matched experts', 'Verified closing history'],
    icon: HiUsers,
    ctaLabel: 'Find an Agent',
    route: '/agent-finder',
  },
]

/**
 * Services section covering Direct Consultation, User Consultation, Plot Selling, and Agent Finder.
 */
export default function ServicesSection() {
  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Our Services">
        <div className="rv-inner">
          <div className="rv-section-head">
            <div className="rv-head-copy">
              <h2 className="rv-heading">
                End-to-End Real Estate
                <br />
                <span>Advisory &amp; Execution.</span>
              </h2>
              <p className="rv-subtitle">
                Whether acquiring a primary home, selling a clear-title plot, or consulting
                directly with project leads, every service is structured around speed and clarity.
              </p>
            </div>
          </div>

          <div className="rv-services-grid">
            {SERVICES_LIST.map((srv) => {
              const IconComp = srv.icon
              return (
                <article key={srv.id} className="rv-service-card">
                  <div className="rv-service-card__top">
                    <span className="rv-icon-badge">
                      <IconComp aria-hidden="true" />
                    </span>
                    <span className="rv-card-tag">{srv.tag}</span>
                  </div>

                  <h3 className="rv-card-title">{srv.title}</h3>
                  <p className="rv-card-desc">{srv.description}</p>

                  <ul className="rv-check-list">
                    {srv.points.map((pt) => (
                      <li key={pt}>
                        <HiCheckBadge aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="rv-card-footer">
                    <Link to={srv.route} className="rv-btn-primary">
                      <span>{srv.ctaLabel}</span>
                      <CurlyArrowIcon />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
