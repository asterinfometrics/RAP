import { useState } from 'react'
import { HiCheckCircle, HiShieldCheck } from 'react-icons/hi2'

/**
 * Sticky enquiry form and direct builder consultation sidebar for ProjectDetailsPage.
 */
export default function ProjectEnquirySidebar({ project }) {
  const [sidebarMode, setSidebarMode] = useState('enquiry')
  const [formSubmitted, setFormSubmitted] = useState(false)

  return (
    <aside className="ls-detail-sidebar" aria-label="Enquiry and Builder Consultation">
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
            className={`ls-sidebar-tab ${sidebarMode === 'consult' ? 'is-active' : ''}`}
            onClick={() => {
              setSidebarMode('consult')
              setFormSubmitted(false)
            }}
          >
            Builder Consult
          </button>
        </div>

        <div className="ls-modal__seller">
          <strong>
            {sidebarMode === 'consult'
              ? `Connect With ${project.builder}`
              : `Enquire About ${project.name}`}
          </strong>
          <span>
            <HiShieldCheck aria-hidden="true" /> Direct Pricing · Zero Buyer Fee
          </span>
        </div>

        {formSubmitted ? (
          <div className="ls-form-success">
            <HiCheckCircle aria-hidden="true" />
            <div>
              <strong>
                {sidebarMode === 'consult'
                  ? 'Builder Consultation Scheduled'
                  : 'Enquiry Submitted'}
              </strong>
              <p>
                Our senior specialist has queued your {project.name} dossier and will reach out
                shortly.
              </p>
            </div>
            <button
              type="button"
              className="rv-btn-secondary"
              onClick={() => setFormSubmitted(false)}
            >
              Send Another Note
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
              <span>Name</span>
              <input type="text" required placeholder="Your full name" />
            </label>
            <label className="ls-form-field">
              <span>Mobile</span>
              <input type="tel" required placeholder="+1 (555) 000-0000" />
            </label>
            <label className="ls-form-field">
              <span>Email</span>
              <input type="email" required placeholder="you@domain.com" />
            </label>
            <label className="ls-form-field">
              <span>
                {sidebarMode === 'consult' ? 'Preferred Consultation Mode' : 'Requirements'}
              </span>
              <textarea
                rows={3}
                placeholder={
                  sidebarMode === 'consult'
                    ? 'Direct builder video call or private on-site inspection timing...'
                    : 'Share preferred BHK configuration, budget, or payment plan question...'
                }
              />
            </label>
            <button type="submit" className="rv-btn-primary ls-form-submit">
              {sidebarMode === 'consult'
                ? 'Connect With Builder'
                : 'Request Pricing & Floor Plans'}
            </button>
          </form>
        )}
      </div>
    </aside>
  )
}
