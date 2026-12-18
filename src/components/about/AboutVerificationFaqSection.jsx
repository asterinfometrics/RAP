import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { HiChevronDown } from 'react-icons/hi2'
import { getCardReveal } from '../../utils/aboutMotion'
import '../../styles/HomeSections.css'
import './AboutStorySection.css'
import './AboutVerificationFaqSection.css'

const VERIFICATION_CHECKS = [
  {
    code: '01',
    title: 'Ownership Chain',
    detail: '30-year title & encumbrance checks.',
  },
  {
    code: '02',
    title: 'RERA & Sanctions',
    detail: 'Approved plans & delivery timelines.',
  },
  {
    code: '03',
    title: 'Direct Cost Sheet',
    detail: 'All-in pricing with zero hidden fees.',
  },
  {
    code: '04',
    title: 'On-Site Survey',
    detail: 'Boundary pegs & approach-road audit.',
  },
]

const ABOUT_FAQS = [
  {
    id: 'faq-1',
    q: 'Are there buyer fees on builder projects?',
    a: 'No. Buyers receive direct builder pricing with RERA title review included.',
  },
  {
    id: 'faq-2',
    q: 'How are independent plots verified?',
    a: 'Every plot clears 30-year title, khata, zoning, and physical boundary checks.',
  },
  {
    id: 'faq-3',
    q: 'Can I compare builders by PIN code?',
    a: 'Yes. Regional advisors share unbiased side-by-side price and carpet-area sheets.',
  },
  {
    id: 'faq-4',
    q: 'How do developers partner with RAP Venture?',
    a: 'Schedule an onboarding session with sanctioned plans and RERA registration.',
  },
]

/**
 * Audit Protocol & Advisory Desk FAQs Split Section for AboutPage.
 */
export default function AboutVerificationFaqSection() {
  const prefersReducedMotion = useReducedMotion()
  const [openFaqId, setOpenFaqId] = useState('faq-1')

  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Audit Protocol and Key Questions">
        <div className="rv-inner ab-inner">
          <div className="ab-verify-split">
            <div className="ab-verify-col">
              <h2 className="ab-verify-heading">
                Four-Step <span>Audit Protocol.</span>
              </h2>
              <p className="ab-verify-sub">
                Every home, project, and plot is screened before listing.
              </p>

              <div className="ab-verify-grid">
                {VERIFICATION_CHECKS.map((item, idx) => (
                  <motion.article
                    key={item.code}
                    className={`ab-verify-card ${idx % 2 === 1 ? 'is-gold' : ''}`}
                    {...getCardReveal(idx, prefersReducedMotion)}
                  >
                    <span className="ab-verify-code">{item.code}</span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </motion.article>
                ))}
              </div>
            </div>

            <div className="ab-faq-col">
              <h2 className="ab-verify-heading">
                Key <span>Questions.</span>
              </h2>
              <p className="ab-verify-sub">
                Quick clarity on pricing, plots, and builder partnerships.
              </p>

              <div className="ab-faq-list">
                {ABOUT_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id
                  return (
                    <div key={faq.id} className={`ab-faq-row ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="ab-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      >
                        <span>{faq.q}</span>
                        <HiChevronDown aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={faq.id}
                            initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            style={{ overflow: 'hidden' }}
                          >
                            <p className="ab-faq-answer">{faq.a}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
