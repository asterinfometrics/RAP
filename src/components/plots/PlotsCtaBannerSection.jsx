import { Link } from 'react-router-dom'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'

/**
 * Bottom land-advisory consultation callout banner on PlotsPage.
 */
export default function PlotsCtaBannerSection() {
  return (
    <section className="ls-cta-banner" aria-label="Plot Enquiry Call to Action">
      <div>
        <h2>Need help shortlisting an approved plot?</h2>
        <p>
          Speak with our land advisory team for mother-deed verification, layout plans, and guided
          site visits.
        </p>
      </div>
      <Link to="/consultation" className="ls-btn-primary">
        <span>Schedule Plot Advisory</span>
        <CurlyArrowIcon />
      </Link>
    </section>
  )
}
