import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PROPERTIES_CATALOG } from '../data/listingsData'
import PropertyHeaderGallerySection from '../components/properties/PropertyHeaderGallerySection'
import PropertySpecsMapSection from '../components/properties/PropertySpecsMapSection'
import PropertyEnquirySidebar from '../components/properties/PropertyEnquirySidebar'
import SimilarPropertiesSection from '../components/properties/SimilarPropertiesSection'
import ListingModal from '../components/shared/ListingModal'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

function PropertyDetailsContent({ property }) {
  const [similarContact, setSimilarContact] = useState(null)

  const similarProperties = PROPERTIES_CATALOG.filter((p) => p.id !== property.id).slice(0, 3)

  return (
    <div className="page-stack page-stack--home">
      <PropertyHeaderGallerySection property={property} />

      <div className="rv-bleed">
        <section className="rv-section rv-section--white">
          <div className="rv-inner ls-inner">
            <div className="ls-detail-split">
              <PropertySpecsMapSection property={property} />
              <PropertyEnquirySidebar property={property} />
            </div>
          </div>
        </section>
      </div>

      <SimilarPropertiesSection properties={similarProperties} onContact={setSimilarContact} />

      <ListingModal
        isOpen={Boolean(similarContact)}
        onClose={() => setSimilarContact(null)}
        title={similarContact ? similarContact.title : ''}
        subtitle={
          similarContact ? `${similarContact.type} · ${similarContact.priceLabel}` : ''
        }
        sellerMeta={
          similarContact
            ? {
                name: similarContact.sellerName,
                role: `${similarContact.sellerType} · ${similarContact.sellerPhone}`,
              }
            : null
        }
      />
    </div>
  )
}

/**
 * Property Details Page — remounts cleanly whenever the propertyId route parameter changes.
 */
export default function PropertyDetailsPage() {
  const { propertyId } = useParams()
  const property =
    PROPERTIES_CATALOG.find((p) => p.id === propertyId) ?? PROPERTIES_CATALOG[0]

  return <PropertyDetailsContent key={property.id} property={property} />
}
