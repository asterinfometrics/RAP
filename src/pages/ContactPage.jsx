import ListingHeroSection from '../components/shared/ListingHeroSection'
import ContactCardsSection from '../components/contact/ContactCardsSection'
import ContactOfficeFormSection from '../components/contact/ContactOfficeFormSection'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

/**
 * Contact Page — composes hero banner, quick contact summary cards, office map, and inquiry form.
 */
export default function ContactPage() {
  return (
    <div className="ls-page">
      <ListingHeroSection
        ariaLabel="Contact RAP Venture"
        title="Get In Touch."
        description="Have questions about RERA-approved projects, clear-title plots, or scheduling a guided site visit? Reach out to our regional real estate specialists."
      />

      <div className="rv-inner ls-details-wrap">
        <ContactCardsSection />
        <ContactOfficeFormSection />
      </div>
    </div>
  )
}
