import { useState } from 'react'
import { HiCheckCircle, HiXMark } from 'react-icons/hi2'

/**
 * Reusable modal drawer for "Enquire Now" (Projects/Plots) and "Contact Seller" (Properties).
 */
export default function ListingModal({
  isOpen,
  item,
  onClose,
  title,
  subtitle,
  sellerMeta,
  defaultNote,
}) {
  const modalOpen = Boolean(item) || Boolean(isOpen)
  const modalTitle = title ?? item?.title ?? ''
  const modalSubtitle = subtitle ?? item?.subtitle ?? ''

  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [notes, setNotes] = useState(defaultNote ?? '')

  if (!modalOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div
      className="ls-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={modalTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="ls-modal">
        <div className="ls-modal__head">
          <div>
            <span className="ls-modal__kicker">{modalSubtitle}</span>
            <h3>{modalTitle}</h3>
          </div>
          <button
            type="button"
            className="ls-modal__close"
            onClick={onClose}
            aria-label="Close enquiry popup"
          >
            <HiXMark aria-hidden="true" />
          </button>
        </div>

        {sellerMeta && (
          <div className="ls-modal__seller">
            <strong>{sellerMeta.name}</strong>
            <span>{sellerMeta.role}</span>
          </div>
        )}

        {submitted ? (
          <div className="ls-form-success">
            <HiCheckCircle aria-hidden="true" />
            <div>
              <strong>Request Received</strong>
              <p>
                Thank you, {name || 'Client'}. An advisor will reach out on {mobile || 'your number'}{' '}
                within 2 business hours with full documentation.
              </p>
            </div>
            <button type="button" className="rv-btn-secondary" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="ls-form" onSubmit={handleSubmit}>
            <label className="ls-form-field">
              <span>Full Name</span>
              <input
                type="text"
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="ls-form-field">
              <span>Mobile Number</span>
              <input
                type="tel"
                required
                placeholder="+1 (555) 000-0000"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </label>
            <label className="ls-form-field">
              <span>Email Address</span>
              <input
                type="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="ls-form-field">
              <span>Requirements / Questions</span>
              <textarea
                rows={3}
                placeholder="Share preferred configuration, floor preference, or callback timing..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
            <button type="submit" className="rv-btn-primary ls-form-submit">
              Submit Request
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
