import logoImg from '../../assets/logo.png'
import './WhyChooseUsSection.css'

const LEFT_PILLARS = [
  {
    id: 'why-trust',
    title: 'Unwavering Trust',
    description:
      'Every project, luxury residence, and land parcel undergoes strict multi-point title audits, RERA compliance screening, and builder track-record verification before listing.',
  },
  {
    id: 'why-transparency',
    title: 'Total Transparency',
    description:
      'Receive standardized carpet-area sheets, itemized pricing schedules, and legal document previews upfront — with zero hidden charges or surprise clauses.',
  },
]

const RIGHT_PILLARS = [
  {
    id: 'why-guidance',
    title: 'Expert Guidance',
    description:
      'Partner directly with seasoned architects, legal advisors, and PIN-code property specialists who guide every step from your first shortlist to key handover.',
  },
  {
    id: 'why-verified',
    title: 'Clear-Title & RERA Backed',
    description:
      '18+ years of regional real estate stewardship connecting buyers and builders through verified documentation, fair valuations, and seamless registration.',
  },
]

function PillarItem({ title, description }) {
  return (
    <article className="why-hub__item">
      <h3 className="why-hub__item-title">{title}</h3>
      <p className="why-hub__item-desc">{description}</p>
    </article>
  )
}

/**
 * Why Choose Us radial medallion hub section:
 * Centered two-tone heading, left/right 2x2 editorial pillars,
 * and glowing RAP Venture emblem medallion at the center.
 */
export default function WhyChooseUsSection() {
  return (
    <div className="why-hub-bleed">
      <section className="why-hub" aria-label="Built On Trust, Driven By Clarity">
        <div className="why-hub__inner">
          <header className="why-hub__header">
            <h2 className="why-hub__title">
              Built On Trust, <span>Driven By Clarity.</span>
            </h2>
          </header>

          <div className="why-hub__layout">
            {/* Left Pillar Column */}
            <div className="why-hub__col why-hub__col--left">
              {LEFT_PILLARS.map((item) => (
                <PillarItem
                  key={item.id}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>

            {/* Center Illuminated RAP Venture Medallion */}
            <div className="why-hub__center">
              <div className="why-hub__halo">
                <div className="why-hub__medallion">
                  <svg
                    className="why-hub__orbit-svg"
                    viewBox="0 0 220 220"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="110"
                      cy="110"
                      r="102"
                      stroke="rgba(255, 255, 255, 0.85)"
                      strokeWidth="2.5"
                      strokeDasharray="96 64 52 98"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="94"
                      stroke="rgba(57, 201, 88, 0.55)"
                      strokeWidth="1.2"
                      strokeDasharray="60 45"
                    />
                  </svg>

                  <div className="why-hub__core">
                    <img
                      src={logoImg}
                      alt="RAP Ventures Emblem"
                      className="why-hub__logo"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Pillar Column */}
            <div className="why-hub__col why-hub__col--right">
              {RIGHT_PILLARS.map((item) => (
                <PillarItem
                  key={item.id}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
