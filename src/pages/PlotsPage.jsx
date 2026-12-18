import { useMemo, useRef, useState } from 'react'
import { PLOTS_CATALOG } from '../data/listingsData'
import ListingHeroSection from '../components/shared/ListingHeroSection'
import PlotsCatalogSection from '../components/plots/PlotsCatalogSection'
import PlotsCtaBannerSection from '../components/plots/PlotsCtaBannerSection'
import ListingModal from '../components/shared/ListingModal'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

/**
 * Plots Listing Page — composes search hero, plot collection catalog, advisory CTA, and enquiry modal.
 */
export default function PlotsPage() {
  const catalogRef = useRef(null)

  const [collection, setCollection] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [enquiryPlot, setEnquiryPlot] = useState(null)

  const filteredPlots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return PLOTS_CATALOG.filter((p) => {
      if (collection === 'featured' && !p.featured) return false
      if (collection === 'residential' && p.category !== 'Residential') return false
      if (collection === 'commercial' && p.category !== 'Commercial') return false
      if (collection === 'approved' && !p.approvedLayout) return false
      if (collection === 'premium' && p.tier !== 'Premium') return false
      if (collection === 'recent' && !p.recentlyAdded) return false

      if (q) {
        const hay = `${p.title} ${p.layoutName} ${p.location} ${p.pin} ${p.approvalType}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [collection, searchQuery])

  const resetFilters = () => {
    setCollection('all')
    setSearchQuery('')
  }

  return (
    <div className="ls-page">
      <ListingHeroSection
        ariaLabel="Plots Hero Banner"
        title="Clear-Title Plots."
        description="Explore RERA, BDA, BMRDA, DTCP, and HMDA approved residential and commercial plots with verified mother deeds, road-width specs, and transparent per-sq.ft pricing."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' })}
        searchPlaceholder="Search by plot name, layout, location, or PIN code..."
        searchAriaLabel="Search plots"
        searchButtonLabel="Find Plots"
        inlineSearchLayout
      />

      <div className="rv-inner" ref={catalogRef}>
        <PlotsCatalogSection
          collection={collection}
          onCollectionChange={setCollection}
          plots={filteredPlots}
          onEnquiry={setEnquiryPlot}
          onResetFilters={resetFilters}
        />

        <PlotsCtaBannerSection />
      </div>

      {enquiryPlot && (
        <ListingModal
          item={{
            title: enquiryPlot.title,
            subtitle: `${enquiryPlot.location} · ${enquiryPlot.priceLabel}`,
          }}
          onClose={() => setEnquiryPlot(null)}
        />
      )}
    </div>
  )
}
