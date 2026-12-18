import { Link } from 'react-router-dom'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import archTowerImg from '../../assets/arch-tower.jpg'
import archHeroImg from '../../assets/arch-hero.jpg'
import archCourtyardImg from '../../assets/arch-courtyard.jpg'
import './AboutHeroSection.css'

const ABOUT_STRIPS = [
  {
    id: 'strip-1',
    image: archTowerImg,
    alt: 'Contemporary limestone and glass residential tower exterior',
    cropClass: 'is-crop-exterior',
    offsetClass: 'is-low',
  },
  {
    id: 'strip-2',
    image: archHeroImg,
    alt: 'Sunlit modern glass living room interior overlooking lakefront pines',
    cropClass: 'is-crop-interior',
    offsetClass: 'is-mid',
  },
  {
    id: 'strip-3',
    image: archCourtyardImg,
    alt: 'Landscaped courtyard reflecting pool and architectural pavilion',
    cropClass: 'is-crop-courtyard',
    offsetClass: 'is-high',
  },
]

const ABOUT_TRUST_MARQUEE = [
  {
    id: 'rera-verified',
    label: 'RERA Verified',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M17 4L7 8.4v8.2c0 6.8 4.3 12.8 10 14.9 5.7-2.1 10-8.1 10-14.9V8.4L17 4z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M12.2 16.5L17 12.4l4.8 4.1V22H12.2v-5.5z" fill="currentColor" />
        <circle cx="25.5" cy="24.5" r="6" fill="currentColor" />
        <path
          d="M23 24.5l1.7 1.7 3.3-3.4"
          stroke="#ffffff"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'ownership-chain',
    label: 'Ownership Chain',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect
          x="7"
          y="5"
          width="19"
          height="25"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="2.1"
        />
        <path d="M11.5 11h10M11.5 14.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M18 19l5.5 4.2V28h-11v-4.8L18 19z" fill="currentColor" />
        <rect x="26" y="13" width="3.5" height="9" rx="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'rera-sanctions',
    label: 'RERA & Sanctions',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 5.5v3M12 15a6 6 0 0112 0H12z" stroke="currentColor" strokeWidth="2.1" fill="currentColor" />
        <rect x="8.5" y="15" width="19" height="2.6" rx="1" fill="currentColor" />
        <path
          d="M11 18.5v7.5M15.6 18.5v7.5M20.4 18.5v7.5M25 18.5v7.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="7" y="27" width="22" height="2.4" rx="1" fill="currentColor" />
        <rect x="5" y="30" width="26" height="2.4" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'direct-cost-sheet',
    label: 'Direct Cost Sheet',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="7" y="5" width="17" height="24" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
        <rect x="10.5" y="8.5" width="10" height="3.6" rx="1" fill="currentColor" />
        <circle cx="11.8" cy="16" r="1.4" fill="currentColor" />
        <circle cx="15.5" cy="16" r="1.4" fill="currentColor" />
        <circle cx="11.8" cy="20" r="1.4" fill="currentColor" />
        <circle cx="15.5" cy="20" r="1.4" fill="currentColor" />
        <circle cx="11.8" cy="24" r="1.4" fill="currentColor" />
        <circle cx="24" cy="23.5" r="7" fill="currentColor" />
        <path
          d="M21.5 20.5h5M21.5 23h5M22 20.5c1.9 0 2.6 1 2.6 2.2s-.8 2.1-2.6 2.1l3 3.7"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'on-site-survey',
    label: 'On-Site Survey',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="12.5" cy="9.5" r="3" fill="currentColor" />
        <path
          d="M8.5 17.5c0-2.5 1.8-4 4-4s3.8 1.3 4.8 3.2l2.4.7-1.1 2.4-2.6-.7V29h-2.5v-5.5h-1.8V29H9.3V17.5h-.8z"
          fill="currentColor"
        />
        <rect x="21" y="13.5" width="8.5" height="4" rx="1.2" fill="currentColor" />
        <path
          d="M25.2 17.5L20 30M25.2 17.5V30M25.2 17.5L30.4 30"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'legal-documentation',
    label: 'Legal Documentation',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M18 6v23M12 29h12M8.5 10.5h19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M10.5 10.5L7 19h7l-3.5-8.5zM25.5 10.5L22 19h7l-3.5-8.5z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M6.8 19a4 4 0 007.4 0M21.8 19a4 4 0 007.4 0" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'title-verification',
    label: 'Title Verification',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect x="8" y="5" width="16" height="23" rx="2.4" stroke="currentColor" strokeWidth="2.1" />
        <path d="M12 11h8M12 15h8M12 19h4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="23.5" cy="22.5" r="4.8" fill="#ffffff" stroke="currentColor" strokeWidth="2.2" />
        <path d="M21.5 26.5l-.8 5 2.8-1.6 2.8 1.6-.8-5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'land-boundary-check',
    label: 'Land Boundary Check',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M5.5 28l6.5-10h12L30.5 28l-8 1.6-4.5-1.4-4.5 1.4-8-1.6z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path d="M12 18l1.5 10M24 18l-1.5 10" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M18 5.5a5.5 5.5 0 00-5.5 5.5c0 4.2 5.5 9.8 5.5 9.8s5.5-5.6 5.5-9.8A5.5 5.5 0 0018 5.5z"
          fill="currentColor"
        />
        <circle cx="18" cy="11" r="2.1" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: 'location-assessment',
    label: 'Location Assessment',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <ellipse cx="18" cy="27.5" rx="11.5" ry="3.5" fill="currentColor" opacity="0.22" />
        <path d="M8 29l4.5-6h11L28 29H8z" fill="currentColor" />
        <path
          d="M18 5.5a6.2 6.2 0 00-6.2 6.2c0 4.8 6.2 11.3 6.2 11.3s6.2-6.5 6.2-11.3A6.2 6.2 0 0018 5.5z"
          fill="currentColor"
        />
        <circle cx="18" cy="11.7" r="2.5" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: 'direct-builder-consult',
    label: 'Direct Builder Consultation',
    icon: (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path
          d="M6.5 15.5l4-5 5.2 2.4 2.3-1.4a3 3 0 013.4.3l3.9 2.7 4.2-3.8 2 4.5-4.3 4.8-5.4 5.2a2.2 2.2 0 01-3.1-.1l-2.6-2.6-2.4 2.4a2.2 2.2 0 01-3.1-.2l-4.1-4.2v-5z"
          fill="currentColor"
        />
        <path
          d="M13 21.5l3 3M16.5 19.5l3 3M20 17.5l2.8 2.8"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
]

/**
 * Editorial About Hero Section (Section 2 on HomePage & Hero on AboutPage).
 * Unified with Section 1 & Section 3: #f1f2ef architectural canvas,
 * sage-green geometric backdrop, white blueprint gridlines,
 * Archivo + DM Sans typography, and staggered vertical property frames.
 */
export default function AboutHeroSection({ isAboutPage = false }) {
  const HeadingTag = isAboutPage ? 'h1' : 'h2'

  return (
    <div className={`about-hero-bleed ${isAboutPage ? 'about-hero-bleed--top' : ''}`}>
      <section className="about-hero" aria-label="About RAP Venture">
        <div className="about-hero__inner">
          <div className="about-hero__grid">
            {/* Left Editorial Copy */}
            <div className="about-hero__copy">

              <HeadingTag className="about-hero__title">
                Find the Right Property.
                <br />
                <span>Make the Right Move.</span>
              </HeadingTag>

              <p className="about-hero__desc">
                RAP Venture brings together real estate opportunities, trusted builders, property
                consultants, and buyers on one platform. From discovering premium projects and
                exploring plots to connecting with industry professionals, we make your real
                estate journey simpler, smarter, and more transparent.
              </p>

              {/* Continuous Verification & Advisory Trust Marquee */}
              <div className="about-marquee" aria-label="RAP Venture trust and verification standards">
                <div className="about-marquee__track">
                  <div className="about-marquee__group">
                    {ABOUT_TRUST_MARQUEE.map((item) => (
                      <div key={item.id} className="about-marquee__card">
                        <span className="about-marquee__icon">{item.icon}</span>
                        <span className="about-marquee__label">{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="about-marquee__group" aria-hidden="true">
                    {ABOUT_TRUST_MARQUEE.map((item) => (
                      <div key={`${item.id}-dup`} className="about-marquee__card">
                        <span className="about-marquee__icon">{item.icon}</span>
                        <span className="about-marquee__label">{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="about-hero__actions">
                <Link to="/contact" className="about-hero__btn">
                  <span>Get in Touch</span>
                  <CurlyArrowIcon />
                </Link>
                <Link to="/projects" className="about-hero__btn-secondary">
                  Explore Projects
                </Link>
              </div>
            </div>

            {/* Right Staggered 3-Strip Architectural Photo Gallery */}
            <div className="about-hero__gallery">
              <div className="about-hero__strips">
                {ABOUT_STRIPS.map((strip) => (
                  <figure
                    key={strip.id}
                    className={`about-hero__strip ${strip.offsetClass}`}
                  >
                    <img
                      src={strip.image}
                      alt={strip.alt}
                      className={strip.cropClass}
                      loading="lazy"
                    />
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
