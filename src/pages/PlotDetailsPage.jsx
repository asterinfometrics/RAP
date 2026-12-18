import { useParams } from 'react-router-dom'
import { PLOTS_CATALOG } from '../data/listingsData'
import PlotHeaderGallerySection from '../components/plots/PlotHeaderGallerySection'
import PlotSpecificationsSection from '../components/plots/PlotSpecificationsSection'
import PlotLocationNearbySection from '../components/plots/PlotLocationNearbySection'
import PlotFormsSection from '../components/plots/PlotFormsSection'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

/**
 * Plot Details Page — composes plot gallery, technical specifications, map, and enquiry sections.
 */
export default function PlotDetailsPage() {
  const { id } = useParams()
  const plot = PLOTS_CATALOG.find((p) => p.id === id) || PLOTS_CATALOG[0]

  return (
    <div className="ls-page" key={plot.id}>
      <div className="rv-inner ls-details-wrap">
        <PlotHeaderGallerySection plot={plot} />
        <PlotSpecificationsSection plot={plot} />
        <PlotLocationNearbySection plot={plot} />
        <PlotFormsSection plot={plot} />
      </div>
    </div>
  )
}
