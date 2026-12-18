import { useState } from 'react'
import {
  HiDocumentCheck,
  HiMapPin,
  HiShieldCheck,
} from 'react-icons/hi2'
import '../../styles/HomeSections.css'
import './HowItWorksSection.css'

const HOW_IT_WORKS_STEPS = [
  {
    id: 'step-search',
    number: '01',
    title: 'Search',
    description:
      'Filter verified apartments, villas, offices, and plots by location, PIN code, and budget.',
    detail: 'Compare RERA status, carpet area specs, and neighborhood connectivity side-by-side.',
    ctaLabel: 'Browse Catalog',
    route: '/properties',
  },
  {
    id: 'step-consult',
    number: '02',
    title: 'Consult',
    description:
      'Speak directly with senior advisors for transparent builder pricing and RERA title checks.',
    detail: 'Receive objective floor-plan guidance and home loan readiness support.',
    ctaLabel: 'Schedule Consult',
    route: '/consultation',
  },
  {
    id: 'step-visit',
    number: '03',
    title: 'Visit',
    description:
      'Tour shortlisted residences or parcels privately alongside a local PIN-code advisor.',
    detail: 'Verify site orientation, natural light, construction quality, and clear boundaries.',
    ctaLabel: 'Find Local Agent',
    route: '/agent-finder',
  },
  {
    id: 'step-book',
    number: '04',
    title: 'Book',
    description:
      'Reserve with confidence through clear allotment documentation and guided registration.',
    detail: 'Zero hidden fees with dedicated support through agreement execution and handover.',
    ctaLabel: 'Contact Desk',
    route: '/contact',
  },
]

function StepIllustration({ stepId }) {
  if (stepId === 'step-search') {
    return (
      <div className="hiw-ui-search" aria-hidden="true">
        <div className="hiw-ui-search__sheet">
          <span className="hiw-skel-bar is-wide" />
          <span className="hiw-skel-bar" />
          <span className="hiw-skel-bar is-short" />
        </div>
        
      </div>
    )
  }

  if (stepId === 'step-consult') {
    return (
      <div className="hiw-ui-consult" aria-hidden="true">
        <span className="hiw-bar hiw-bar--1" />
        <span className="hiw-bar hiw-bar--2" />
        <span className="hiw-bar hiw-bar--3" />
        <span className="hiw-bar hiw-bar--4" />
        <span className="hiw-bar hiw-bar--5" />
        <div className="hiw-ui-consult__badge">
          <span>
            <HiShieldCheck />
          </span>
        </div>
      </div>
    )
  }

  if (stepId === 'step-visit') {
    return (
      <div className="hiw-ui-visit" aria-hidden="true">
        <div className="hiw-ui-visit__top">
          <span className="hiw-ui-visit__pin">
            <HiMapPin />
          </span>
          <div className="hiw-ui-visit__label">
            <small>Site Tour</small>
            <strong>10:30 AM</strong>
          </div>
        </div>
        <div className="hiw-ui-visit__bottom">
          <strong>Villa #14</strong>
          <small>North Hill</small>
        </div>
      </div>
    )
  }

  return (
    <div className="hiw-ui-book" aria-hidden="true">
      <div className="hiw-ui-book__top">
        <span className="hiw-ui-book__check">
          <HiDocumentCheck />
        </span>
        <span className="hiw-ui-book__tag">RERA Clear</span>
      </div>
      <div className="hiw-ui-book__lines">
        <span className="hiw-skel-bar is-wide" />
        <span className="hiw-skel-bar is-short" />
      </div>
      <span className="hiw-ui-book__foot">Title Allotted ✓</span>
    </div>
  )
}

/**
 * Minimalist floating-UI How It Works section featuring:
 * Search -> Consult -> Visit -> Book connected by a flowing dashed curve.
 */
export default function HowItWorksSection() {
  const [activeStepId, setActiveStepId] = useState(HOW_IT_WORKS_STEPS[0].id)
  const activeStep =
    HOW_IT_WORKS_STEPS.find((step) => step.id === activeStepId) ?? HOW_IT_WORKS_STEPS[0]

  return (
    <div className="hiw-bleed">
      <section className="hiw-section" aria-label="How It Works">
        <div className="hiw-inner">
          <header className="hiw-header">
            <h2 className="hiw-title">
              How It <span>Works.</span>
            </h2>
            <p className="hiw-subtitle">
              From shortlisting verified properties by PIN code to private site visits and clear
              allotment, every step stays simple and transparent.
            </p>
          </header>

          <div className="hiw-track">
            {/* Flowing waving dashed connector between floating step graphics (1024px+) */}
            <svg
              className="hiw-connector-svg"
              viewBox="0 0 1000 120"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 80 65 Q 230 -5, 360 55 T 640 62 T 920 50"
                stroke="rgba(195, 123, 9, 0.55)"
                strokeWidth="2"
                strokeDasharray="5 7"
                strokeLinecap="round"
              />
            </svg>

            <div className="hiw-steps" role="list" aria-label="Four-step real estate process">
              {HOW_IT_WORKS_STEPS.map((step) => {
                const isActive = step.id === activeStep.id
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepId(step.id)}
                    className={`hiw-step ${isActive ? 'is-active' : ''}`}
                    aria-pressed={isActive}
                  >
                    <div className="hiw-visual-stage">
                      <StepIllustration stepId={step.id} />
                    </div>
                    <h3 className="hiw-step__title">{step.title}</h3>
                    <p className="hiw-step__desc">{step.description}</p>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="hiw-footer-cta">
            <span className="hiw-footer-note">
              <strong>
                {activeStep.number}. {activeStep.title}:
              </strong>{' '}
              {activeStep.detail}
            </span>
            
          </div>
        </div>
      </section>
    </div>
  )
}
