import { useMemo, useRef, useState } from 'react'
import { PROPERTIES_CATALOG } from '../data/listingsData'
import ListingHeroSection from '../components/shared/ListingHeroSection'
import PropertiesGridSection from '../components/properties/PropertiesGridSection'
import ListingModal from '../components/shared/ListingModal'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

/**
 * Properties Listing Page — composes search hero, featured/all/residential/commercial/recent bands, and seller modal.
 */
export default function PropertiesPage() {
  const catalogRef = useRef(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [contactProperty, setContactProperty] = useState(null)

  const filteredProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return PROPERTIES_CATALOG
    return PROPERTIES_CATALOG.filter((p) => {
      const hay = `${p.title} ${p.location} ${p.pin} ${p.type} ${p.bhk} ${p.sellerName}`.toLowerCase()
      return hay.includes(q)
    })
  }, [searchQuery])

  const featuredProps = useMemo(() => PROPERTIES_CATALOG.filter((p) => p.isFeatured), [])
  const residentialProps = useMemo(
    () => PROPERTIES_CATALOG.filter((p) => p.segment === 'Residential'),
    [],
  )
  const commercialProps = useMemo(
    () => PROPERTIES_CATALOG.filter((p) => p.segment === 'Commercial'),
    [],
  )
  const recentProps = useMemo(() => PROPERTIES_CATALOG.filter((p) => p.isRecent), [])

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page-stack page-stack--home">
      <ListingHeroSection
        ariaLabel="Search Individual Properties"
        title="Verified Homes & Commercial Spaces."
        description="Explore inspected apartments, independent pool villas, sky penthouses, and turnkey office suites directly from vetted builders, owners, and certified PIN advisors."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToCatalog}
        searchPlaceholder="Search properties by title, PIN code, BHK, owner, or builder..."
        searchAriaLabel="Search properties"
        searchButtonLabel="Search Properties"
      />

      <PropertiesGridSection
        ariaLabel="Featured Properties"
        titlePrefix="Featured"
        titleHighlight="Properties."
        subtitle="Standout ready residences and institutional workspaces"
        countPill={`${featuredProps.length} Featured Handpicks`}
        properties={featuredProps}
        onContact={setContactProperty}
      />

      <PropertiesGridSection
        sectionRef={catalogRef}
        ariaLabel="All Properties Catalog"
        titlePrefix="All"
        titleHighlight="Properties."
        subtitle="Filter by location, type, budget, BHK, area & furnishing"
        countPill={`Showing ${filteredProperties.length} of ${PROPERTIES_CATALOG.length} Listings`}
        properties={filteredProperties}
        onContact={setContactProperty}
        emptyMessage="No properties match your active filters."
        onResetFilters={() => setSearchQuery('')}
      />

      <PropertiesGridSection
        ariaLabel="Residential Properties"
        titlePrefix="Residential"
        titleHighlight="Properties."
        subtitle="Apartments, independent pool villas, and turnkey penthouses"
        countPill={`${residentialProps.length} Homes`}
        properties={residentialProps}
        onContact={setContactProperty}
      />

      <PropertiesGridSection
        ariaLabel="Commercial Properties"
        titlePrefix="Commercial"
        titleHighlight="Properties."
        subtitle="Grade-A offices, tech wings, and retail storefronts"
        countPill={`${commercialProps.length} Commercial Units`}
        properties={commercialProps}
        onContact={setContactProperty}
      />

      <PropertiesGridSection
        ariaLabel="Recently Added Properties"
        titlePrefix="Recently Added"
        titleHighlight="Properties."
        subtitle="Newest owner, builder, and advisor-verified listings"
        properties={recentProps}
        onContact={setContactProperty}
      />

      <ListingModal
        isOpen={Boolean(contactProperty)}
        onClose={() => setContactProperty(null)}
        title={contactProperty ? contactProperty.title : ''}
        subtitle={
          contactProperty ? `${contactProperty.type} · ${contactProperty.priceLabel}` : ''
        }
        sellerMeta={
          contactProperty
            ? {
                name: contactProperty.sellerName,
                role: `${contactProperty.sellerType} · ${contactProperty.sellerPhone}`,
              }
            : null
        }
        defaultNote={
          contactProperty
            ? `Hi, I am interested in inspecting ${contactProperty.title} (${contactProperty.verifiedId}).`
            : ''
        }
      />
    </div>
  )
}
