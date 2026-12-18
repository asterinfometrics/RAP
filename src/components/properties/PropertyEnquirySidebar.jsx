import { useState } from 'react'
import { HiCheckCircle, HiPhone } from 'react-icons/hi2'

/**
 * Sticky enquiry and schedule-visit sidebar for PropertyDetailsPage.
 */
export default function PropertyEnquirySidebar({ property }) {
  const [sidebarMode, setSidebarMode] = useState('enquiry')
  const [formSubmitted, setFormSubmitted] = useState(false)

  return (
    <aside className="ls-detail-sidebar" aria-label="Enquiry and Schedule Site Visit">
      <div className="ls-sidebar-card">
        <div className="ls-sidebar-tabs">
          <button
            type="button"
            className={`ls-sidebar-tab ${sidebarMode === 'enquiry' ? 'is-active' : ''}`}
            onClick={() => {
              setSidebarMode('enquiry')
              setFormSubmitted(false)
            }}
          >
            Enquiry Form
          </button>
          <button
            type="button"
            className={`ls-sidebar-tab ${sidebarMode === 'visit' ? 'is-active' : ''}`}
            onClick={() => {
              setSidebarMode('visit')
              setFormSubmitted(false)
            }}
          >
            Schedule Visit
          </button>
        </div>

        <div className="ls-modal__seller">
          <strong>{property.sellerName}</strong>
          <span>
            <HiPhone aria-hidden="true" /> {property.sellerPhone} · {property.sellerType}
          </span>
        </div>

        {formSubmitted ? (
          <div className="ls-form-success">
            <HiCheckCircle aria-hidden="true" />
            <div>
              <strong>
                {sidebarMode === 'visit' ? 'Site Visit Scheduled' : 'Seller Enquiry Sent'}
              </strong>
              <p>
                Your request for {property.title} ({property.verifiedId}) is confirmed. Our team
                will coordinate access details cleanly.
              </p>
            </div>
            <button
              type="button"
              className="rv-btn-secondary"
              onClick={() => setFormSubmitted(false)}
            >
              Modify Request
            </button>
          </div>
        ) : (
          <form
            className="ls-form"
            onSubmit={(e) => {
              e.preventDefault()
              setFormSubmitted(true)
            }}
          >
            <label className="ls-form-field">
              <span>Full Name</span>
              <input type="text" required placeholder="Your full name" />
            </label>
            <label className="ls-form-field">
              <span>Mobile Number</span>
              <input type="tel" required placeholder="+1 (555) 000-0000" />
            </label>
            <label className="ls-form-field">
              <span>Email Address</span>
              <input type="email" required placeholder="you@domain.com" />
            </label>

            {sidebarMode === 'visit' ? (
              <>
                <label className="ls-form-field">
                  <span>Preferred Visit Date</span>
                  <input type="date" required />
                </label>
                <label className="ls-form-field">
                  <span>Preferred Time Slot</span>
                  <select defaultValue="10:30 AM – 12:00 PM">
                    <option>10:30 AM – 12:00 PM</option>
                    <option>2:00 PM – 4:00 PM</option>
                    <option>4:30 PM – 6:30 PM</option>
                  </select>
                </label>
              </>
            ) : (
              <label className="ls-form-field">
                <span>Message to {property.sellerType}</span>
                <textarea
                  rows={3}
                  placeholder={`Ask about ${property.title}, payment terms, or legal papers...`}
                />
              </label>
            )}

            <button type="submit" className="rv-btn-primary ls-form-submit">
              {sidebarMode === 'visit' ? 'Confirm Site Visit' : 'Send Enquiry'}
            </button>
          </form>
        )}
      </div>
    </aside>
  )
}
