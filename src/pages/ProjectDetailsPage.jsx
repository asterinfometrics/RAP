import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PROJECTS_CATALOG, downloadProjectBrochurePdf } from '../data/listingsData'
import ProjectHeaderGallerySection from '../components/projects/ProjectHeaderGallerySection'
import ProjectOverviewSection from '../components/projects/ProjectOverviewSection'
import ProjectSpecsPricingSection from '../components/projects/ProjectSpecsPricingSection'
import ProjectPlansLocationSection from '../components/projects/ProjectPlansLocationSection'
import ProjectEnquirySidebar from '../components/projects/ProjectEnquirySidebar'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

function ProjectDetailsContent({ project }) {
  const [brochureDownloaded, setBrochureDownloaded] = useState(false)

  const handleDownloadBrochure = () => {
    downloadProjectBrochurePdf(project)
    setBrochureDownloaded(true)
  }

  return (
    <div className="page-stack page-stack--home">
      <ProjectHeaderGallerySection
        project={project}
        brochureDownloaded={brochureDownloaded}
        onDownloadBrochure={handleDownloadBrochure}
      />

      <div className="rv-bleed">
        <section className="rv-section rv-section--white">
          <div className="rv-inner ls-inner">
            <div className="ls-detail-split">
              <div className="ls-detail-main">
                <ProjectOverviewSection project={project} />
                <ProjectSpecsPricingSection project={project} />
                <ProjectPlansLocationSection
                  project={project}
                  onDownloadBrochure={handleDownloadBrochure}
                />
              </div>

              <ProjectEnquirySidebar project={project} />
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

/**
 * Project Details Page — remounts section view cleanly per project route param.
 */
export default function ProjectDetailsPage() {
  const { projectId } = useParams()
  const project = PROJECTS_CATALOG.find((p) => p.id === projectId) ?? PROJECTS_CATALOG[0]

  return <ProjectDetailsContent key={project.id} project={project} />
}
