import HeroSection from '../components/home/HeroSection'
import AboutHeroSection from '../components/home/AboutHeroSection'
import PortfolioCatalogSection from '../components/home/PortfolioCatalogSection'
import ServicesSection from '../components/shared/ServicesSection'
import WhyChooseUsSection from '../components/shared/WhyChooseUsSection'
import TestimonialsSection from '../components/shared/TestimonialsSection'
import LatestUpdatesSection from '../components/home/LatestUpdatesSection'

/**
 * Home Page — composes all Home sections from src/components.
 */
export default function HomePage() {
  return (
    <div className="page-stack page-stack--home">
      <HeroSection />
      <AboutHeroSection />
      <PortfolioCatalogSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <LatestUpdatesSection />
    </div>
  )
}
