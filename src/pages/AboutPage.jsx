import AboutPageBackground from '../components/about/AboutPageBackground'
import AboutPageHero from '../components/about/AboutPageHero'
import AboutMissionVisionSection from '../components/about/AboutMissionVisionSection'
import AboutVerificationFaqSection from '../components/about/AboutVerificationFaqSection'
import HowItWorksSection from '../components/shared/HowItWorksSection'
import WhyChooseUsSection from '../components/shared/WhyChooseUsSection'
import ClientsSection from '../components/about/ClientsSection'
import TestimonialsSection from '../components/shared/TestimonialsSection'

/**
 * About Page — composes all About & shared trust sections from src/components.
 */
export default function AboutPage() {
  return (
    <div className="page-stack page-stack--home page-stack--about">
      <AboutPageBackground />
      <AboutPageHero />
      <AboutMissionVisionSection />
      <AboutVerificationFaqSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <ClientsSection />
      <TestimonialsSection />
    </div>
  )
}
