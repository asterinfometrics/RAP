import { useState } from 'react'
import {
  HiCheckCircle,
  HiClock,
  HiEnvelope,
  HiMapPin,
  HiPhone,
} from 'react-icons/hi2'

/**
 * Office details with embedded map and message inquiry form section for ContactPage.
 */
export default function ContactOfficeFormSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="ls-detail-grid">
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
              <input id="contact-name" type="text" required placeholder="e.g. Rajesh A. Patel" />
            </div>

            <div className="ls-form-row">
              <div className="ls-form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input id="contact-email" type="email" required placeholder="you@company.com" />
              </div>
              <div className="ls-form-field">
                <label htmlFor="contact-phone">Phone Number</label>
                <input id="contact-phone" type="tel" required placeholder="+91 98765 43210" />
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
  )
}
