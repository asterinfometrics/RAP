import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiClock, HiEnvelope, HiMapPin, HiPhone, HiXMark } from 'react-icons/hi2'
import logoImg from '../../assets/logo.png'
import footerBgImg from '../../assets/footer-bg.png'
import './SiteFooter.css'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Properties', to: '/properties' },
  { label: 'Plots', to: '/plots' },
  { label: 'Consultation', to: '/consultation' },
  { label: 'Agent Finder', to: '/agent-finder' },
  { label: 'Contact', to: '/contact' },
]

const POLICY_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    body: 'RAP Venture collects inquiry details solely to coordinate property briefings, RERA verification packs, and scheduled consultations. Contact data is never sold to third-party brokers.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'All project configurations, pricing bands, and availability timelines displayed on RAP Venture are curated from verified developer filings and updated prior to final allotment agreements.',
  },
  rera: {
    title: 'RERA Disclosures',
    body: 'Registered projects and residential/commercial plot phases adhere to state RERA norms. Original registration certificates and layout sanctions are provided during consultation.',
  },
  cookies: {
    title: 'Cookie Policy',
    body: 'Essential session preferences preserve your saved property selections and responsive filter filters locally within your browser.',
  },
}

/**
 * Full-bleed responsive site footer featuring Contact, Quick Links, Social Media,
 * and interactive Policy disclosures across all 8 breakpoints (320px–1920px).
 */
export default function SiteFooter() {
  const [activePolicy, setActivePolicy] = useState(null)

  const togglePolicy = (key) => {
    setActivePolicy((prev) => (prev === key ? null : key))
  }

  return (
    <div className="site-footer-bleed">
      <footer
        className="site-footer"
        aria-label="Footer"
        style={{ '--footer-bg-image': `url(${footerBgImg})` }}
      >
        <div className="site-footer__bg" aria-hidden="true" />
        <div className="site-footer__inner">
          <div className="site-footer__grid">
            {/* Brand & Social Media */}
            <div className="site-footer__brand-col">
              <Link to="/" className="site-footer__logo-link" aria-label="RAP Ventures Home">
                <img src={logoImg} alt="RAP Ventures" className="site-footer__logo" />
              </Link>
              <p className="site-footer__tagline">
                Unifying trusted builders, RERA-compliant plots, ready residences, and senior
                property advisory into one transparent real estate platform.
              </p>

              <div className="site-footer__socials" aria-label="Social Media">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                  </svg>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__social-btn"
                  aria-label="X (formerly Twitter)"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25H21.552L14.325 10.51L22.827 21.75H16.17L10.956 14.933L4.99 21.75H1.68L9.41 12.915L1.254 2.25H8.08L12.793 8.481L18.244 2.25ZM17.083 19.77H18.916L7.084 4.126H5.117L17.083 19.77Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Quick Links</h3>
              <ul className="site-footer__links">
                {QUICK_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Contact Us</h3>
              <ul className="site-footer__contact-list">
                <li>
                  <HiMapPin aria-hidden="true" />
                  <span>420 Emerald Crest Avenue, Suite 900</span>
                </li>
                <li>
                  <HiPhone aria-hidden="true" />
                  <a href="tel:+15552348900">+1 (555) 234-8900</a>
                </li>
                <li>
                  <HiEnvelope aria-hidden="true" />
                  <a href="mailto:hello@rapventures.example">hello@rapventures.example</a>
                </li>
                <li>
                  <HiClock aria-hidden="true" />
                  <span>Mon – Sun: 9:00 AM – 7:00 PM</span>
                </li>
              </ul>
            </div>

            {/* Policies */}
            <div className="site-footer__col">
              <h3 className="site-footer__col-title">Policies &amp; Legal</h3>
              <ul className="site-footer__policies">
                {Object.entries(POLICY_DOCS).map(([key, doc]) => (
                  <li key={key}>
                    <button
                      type="button"
                      className={`site-footer__policy-link ${activePolicy === key ? 'is-active' : ''}`}
                      onClick={() => togglePolicy(key)}
                      aria-expanded={activePolicy === key}
                    >
                      {doc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {activePolicy && POLICY_DOCS[activePolicy] && (
            <div className="site-footer__policy-drawer" role="region" aria-label={POLICY_DOCS[activePolicy].title}>
              <div>
                <strong>{POLICY_DOCS[activePolicy].title}</strong>
                <p>{POLICY_DOCS[activePolicy].body}</p>
              </div>
              <button
                type="button"
                className="site-footer__policy-close"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy details"
              >
                <HiXMark aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Bottom Copyright Row */}
          <div className="site-footer__bottom">
            <p>© {new Date().getFullYear()} RAP Venture. All rights reserved.</p>
            <span className="site-footer__rera-tag">RERA Verified Realty &amp; Land Advisory</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
