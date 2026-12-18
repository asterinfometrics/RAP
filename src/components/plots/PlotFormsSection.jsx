import { useState } from 'react'
import { HiCheckCircle } from 'react-icons/hi2'

/**
 * Dual Book Site Visit and Plot Enquiry forms section on PlotDetailsPage.
 */
export default function PlotFormsSection({ plot }) {
  const [visitSubmitted, setVisitSubmitted] = useState(false)
  const [enquirySubmitted, setEnquirySubmitted] = useState(false)

  return (
    <div className="ls-detail-grid">
      <section className="ls-detail-card" aria-label="Book Site Visit">
        <h2>Book a Site Visit</h2>
        {visitSubmitted ? (
          <div className="ls-form-success">
            <HiCheckCircle aria-hidden="true" />
            <span>Site visit request confirmed for {plot.title}. Our advisor will call you.</span>
          </div>
        ) : (
          <form
            className="ls-form"
            onSubmit={(e) => {
              e.preventDefault()
              setVisitSubmitted(true)
            }}
          >
            <input type="text" required placeholder="Full Name" aria-label="Full Name" />
            <input type="tel" required placeholder="Phone Number" aria-label="Phone Number" />
            <input type="date" required aria-label="Preferred Visit Date" />
            <button type="submit" className="ls-btn-primary">
              Schedule Site Visit
            </button>
          </form>
        )}
      </section>

      <section className="ls-detail-card" aria-label="Plot Enquiry Form">
        <h2>Plot Enquiry</h2>
        {enquirySubmitted ? (
          <div className="ls-form-success">
            <HiCheckCircle aria-hidden="true" />
            <span>Enquiry sent! We will share the layout plan and approval documents shortly.</span>
          </div>
        ) : (
          <form
            className="ls-form"
            onSubmit={(e) => {
              e.preventDefault()
              setEnquirySubmitted(true)
            }}
          >
            <input type="text" required placeholder="Your Name" aria-label="Your Name" />
            <input type="email" required placeholder="Email Address" aria-label="Email Address" />
            <textarea
              rows="3"
              placeholder={`I am interested in ${plot.title} (${plot.plotNumber}). Please share layout & approval docs.`}
              aria-label="Enquiry Message"
            />
            <button type="submit" className="ls-btn-primary">
              Send Enquiry
            </button>
          </form>
        )}
      </section>
    </div>
  )
}
