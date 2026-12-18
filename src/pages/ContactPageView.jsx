import { useState } from 'react'
import {
  HiCheckCircle,
  HiClock,
  HiEnvelope,
  HiMapPin,
  HiPhone,
} from 'react-icons/hi2'
import '../components/HomeSections.css'
import '../components/ListingShared.css'

export default function ContactPageView() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="ls-page">
      {/* Framed Contact Hero Banner */}
      <div className="ls-hero-bleed">
        <section className="ls-hero" aria-label="Contact RAP Venture">
          <div className="ls-hero__sage" aria-hidden="true" />
          <div className="ls-hero__inner">
            <div className="ls-hero__copy">
              <h1 className="ls-hero__title">
                Get In Touch.
              </h1>
              <p className="ls-hero__desc">
                Have questions about RERA-approved projects, clear-title plots, or scheduling a
                guided site visit? Reach out to our regional real estate specialists.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="rv-inner ls-details-wrap">
        {/* 3-Card Contact Summary Row */}
        <div className="ls-grid" style={{ marginBottom: '24px' }}>
          <div className="ls-detail-card" style={{ textAlign: 'center', padding: '24px 18px' }}>
            <h2>Address</h2>
            <p style={{ margin: 0, color: '#4b524d', fontSize: '13.5px', lineHeight: 1.6 }}>
              2nd Floor, Karuna Conclave, AD 42 &amp; 45, 4th Ave, Shanthi Colony, Anna Nagar,
              Chennai, Tamil Nadu 600040
            </p>
          </div>
          <div
            className="ls-detail-card"
            style={{
              textAlign: 'center',
              padding: '24px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <h2>Email</h2>
            <p style={{ margin: 0, color: '#4b524d', fontSize: '14px' }}>
              <a
                href="mailto:info@rankraze.com"
                style={{ color: '#0c6b4f', textDecoration: 'none', fontWeight: 600 }}
              >
                info@rankraze.com
              </a>
            </p>
          </div>
          <div
            className="ls-detail-card"
            style={{
              textAlign: 'center',
              padding: '24px 18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <h2>Call Us</h2>
            <p style={{ margin: 0, color: '#4b524d', fontSize: '14px' }}>
              <a
                href="tel:+919962262210"
                style={{ color: '#0c6b4f', textDecoration: 'none', fontWeight: 600 }}
              >
                +91 99622 62210
              </a>
            </p>
          </div>
        </div>

        <div className="ls-detail-grid">
          {/* Contact Information */}
          <section className="ls-detail-card" aria-label="Contact Details">
            <h2>Contact Information</h2>
            <ul className="ls-doc-list">
              <li>
                <HiMapPin aria-hidden="true" />
                <span>
                  2nd Floor, Karuna Conclave, AD 42 &amp; 45, 4th Ave, Shanthi Colony, Anna Nagar,
                  Chennai, Tamil Nadu 600040
                </span>
              </li>
              <li>
                <HiPhone aria-hidden="true" />
                <span>+91 99622 62210</span>
              </li>
              <li>
                <HiEnvelope aria-hidden="true" />
                <span>info@rankraze.com</span>
              </li>
              <li>
                <HiClock aria-hidden="true" />
                <span>Mon – Sat: 9:30 AM – 7:00 PM IST</span>
              </li>
            </ul>

            <div className="ls-map-frame" style={{ marginTop: '16px' }}>
              <iframe
                title="RAP Venture Office Location"
                src="https://maps.google.com/maps?q=Karuna%20Conclave%20Anna%20Nagar%20Chennai%20600040&t=&z=13&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </section>

          {/* Contact Form */}
          <section className="ls-detail-card" aria-label="Send Us a Message">
            <h2 style={{ marginBottom: '4px' }}>Send Us a Message</h2>
            <p style={{ margin: '0 0 18px', fontSize: '13.5px', color: '#4b524d' }}>
              Share your requirements and our advisory desk will prepare a curated shortlist.
            </p>
            {submitted ? (
              <div className="ls-form-success">
                <HiCheckCircle aria-hidden="true" />
                <span>
                  Thank you for reaching out! Our advisory team will respond within 1 business day.
                </span>
              </div>
            ) : (
              <form className="ls-form" onSubmit={handleSubmit}>
                <div className="ls-form-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh A. Patel"
                  />
                </div>

                <div className="ls-form-row">
                  <div className="ls-form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                    />
                  </div>
                  <div className="ls-form-field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="ls-form-field">
                  <label htmlFor="contact-topic">Topic of Interest</label>
                  <select id="contact-topic" defaultValue="Projects">
                    <option value="Projects">Projects</option>
                    <option value="Properties">Properties</option>
                    <option value="Plots">Plots</option>
                    <option value="Site Visit">Site Visit</option>
                    <option value="General">General Advisory</option>
                  </select>
                </div>

                <div className="ls-form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    required
                    placeholder="Tell us what you are looking for (location, budget, or specific project/plot)..."
                  />
                </div>

                <button type="submit" className="ls-btn-primary" style={{ padding: '12px 20px' }}>
                  Send Message
                </button>
                <p style={{ margin: '2px 0 0', fontSize: '12px', color: '#6b726d', textAlign: 'center' }}>
                  100% confidential · Zero spam · Response within 1 business day
                </p>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
