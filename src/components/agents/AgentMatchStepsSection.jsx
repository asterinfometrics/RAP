import { Link } from 'react-router-dom'
import { HiCheckBadge } from 'react-icons/hi2'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import '../../styles/HomeSections.css'
import './AgentFinder.css'

const MATCH_STEPS = [
  {
    num: '01',
    title: 'Pinpoint Your Corridor',
    desc: 'Enter your target PIN code or city neighborhood to match advisors with active local mandates and verified transaction history.',
  },
  {
    num: '02',
    title: 'Inspect Credentials Upfront',
    desc: 'Every listed specialist displays verified RERA registration, completed closings count, specialty asset focus, and response time.',
  },
  {
    num: '03',
    title: 'Zero-Pressure Site Tours',
    desc: 'Schedule private project walkthroughs or title-deed inspections directly with zero intermediary markups or unsolicited calls.',
  },
]

/**
 * 3-step advisor matching assurance section and consultation callout on AgentFinderPage.
 */
export default function AgentMatchStepsSection() {
  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="How Advisor Matching Works">
        <div className="rv-inner af-match-inner">
          <div className="af-match-head">
            <h2 className="af-dir-title">
              How RAP Venture <span>Matches Advisors.</span>
            </h2>
            <p className="af-dir-sub">
              Accountable local specialists audited under the same RERA and clarity framework as
              every featured project.
            </p>
          </div>

          <div className="af-match-grid">
            {MATCH_STEPS.map((step) => (
              <article key={step.num} className="af-match-card">
                <div className="af-match-card__top">
                  <span className="af-match-num">{step.num}</span>
                  <HiCheckBadge className="af-match-check" aria-hidden="true" />
                </div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="af-cta-banner">
            <div>
              <h2>Not sure which corridor suits your budget?</h2>
              <p>
                Request a 1-on-1 discovery briefing and our principal desk will match you with the
                highest-rated advisor for your exact checklist.
              </p>
            </div>
            <Link to="/consultation" className="rv-btn-primary af-cta-btn">
              <span>Request Priority Match</span>
              <CurlyArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
