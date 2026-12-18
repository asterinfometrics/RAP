import { useState } from 'react'
import { HiCheckBadge } from 'react-icons/hi2'

/**
 * 1-on-1 Advisory Consultation booking section for ConsultationPage.
 */
export default function ConsultationBookingSection() {
  const [submitted, setSubmitted] = useState(false)
  const [interest, setInterest] = useState('Properties')

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section-card narrow-card" aria-label="Book a Consultation">
      <span className="eyebrow-pill">Private Advisory</span>
      <h1>Book a 1-on-1 Consultation</h1>
      <p className="muted-copy">
        Schedule a portfolio review, site visit, or legal title check with our senior advisors.
      </p>

      {submitted ? (
        <div className="success-banner">
          <HiCheckBadge />
          <div>
            <strong>Consultation Request Confirmed</strong>
            <p>
              Our {interest} specialist will reach out within 2 business hours.
            </p>
          </div>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setSubmitted(false)}
          >
            Book Another
          </button>
        </div>
      ) : (
        <form className="clean-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input type="text" required placeholder="Alex Morgan" />
          </label>
          <label>
            Email or Phone
            <input type="text" required placeholder="alex@example.com" />
          </label>
          <label>
            Focus Area
            <select value={interest} onChange={(e) => setInterest(e.target.value)}>
              <option value="Projects">Projects</option>
              <option value="Properties">Properties</option>
              <option value="Plots">Plots</option>
            </select>
          </label>
          <button type="submit" className="btn-primary">
            Confirm Consultation
          </button>
        </form>
      )}
    </section>
  )
}
