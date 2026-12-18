import AboutMissionVisionSection from './AboutMissionVisionSection'
import AboutVerificationFaqSection from './AboutVerificationFaqSection'
import './AboutStorySection.css'

export {
  AboutMissionVisionSection,
  AboutVerificationFaqSection,
}

/**
 * Composite About Story Section calling all individual About subsections.
 */
export default function AboutStorySection() {
  return (
    <>

      <AboutMissionVisionSection />

      <AboutVerificationFaqSection />
    </>
  )
}
