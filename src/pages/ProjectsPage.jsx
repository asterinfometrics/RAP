import { useMemo, useRef, useState } from 'react'
import { PROJECTS_CATALOG } from '../data/listingsData'
import ListingHeroSection from '../components/shared/ListingHeroSection'
import ProjectsCategoriesSection from '../components/projects/ProjectsCategoriesSection'
import ProjectsGridSection from '../components/projects/ProjectsGridSection'
import ProjectsLocationSection from '../components/projects/ProjectsLocationSection'
import ListingModal from '../components/shared/ListingModal'
import '../styles/HomeSections.css'
import '../styles/ListingShared.css'

/**
 * Projects Listing Page — composes search hero, categories, project grids, corridor tabs, and enquiry modal.
 */
export default function ProjectsPage() {
  const catalogRef = useRef(null)

  const [searchQuery, setSearchQuery] = useState('')
  const [projectType, setProjectType] = useState('All')
  const [locationTab, setLocationTab] = useState('all')
  const [enquiryProject, setEnquiryProject] = useState(null)

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return PROJECTS_CATALOG.filter((p) => {
      if (projectType !== 'All' && p.type !== projectType) return false
      if (q) {
        const hay = `${p.name} ${p.builder} ${p.city} ${p.area} ${p.pin} ${p.type}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [searchQuery, projectType])

  const featuredProjects = useMemo(() => PROJECTS_CATALOG.filter((p) => p.isFeatured), [])
  const recentProjects = useMemo(() => PROJECTS_CATALOG.filter((p) => p.isRecent), [])
  const upcomingProjects = useMemo(() => PROJECTS_CATALOG.filter((p) => p.isUpcoming), [])

  const locationProjects = useMemo(() => {
    if (locationTab === 'all') return PROJECTS_CATALOG
    return PROJECTS_CATALOG.filter((p) => p.pin === locationTab || p.city === locationTab)
  }, [locationTab])

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const resetAllFilters = () => {
    setSearchQuery('')
    setProjectType('All')
  }

  const handleCategorySelect = (type) => {
    setProjectType((prev) => (prev === type ? 'All' : type))
    scrollToCatalog()
  }

  return (
    <div className="page-stack page-stack--home">
      <ListingHeroSection
        ariaLabel="Search Real Estate Projects"
        title="Signature Real Estate Projects."
        description="Search RERA-verified apartments, waterfront villas, commercial hubs, and plotted developments across top growth corridors with clear pricing and possession timelines."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToCatalog}
        searchPlaceholder="Search by project name, builder, city, area, or PIN code..."
        searchAriaLabel="Search real estate projects"
        searchButtonLabel="Search Projects"
      />

      <ProjectsCategoriesSection
        activeType={projectType}
        onSelectCategory={handleCategorySelect}
      />

      <ProjectsGridSection
        ariaLabel="Featured Projects"
        titlePrefix="Featured"
        titleHighlight="Projects."
        subtitle="Flagship developments selected for architecture and yield"
        countPill={`${featuredProjects.length} Curated Selections`}
        projects={featuredProjects}
        onEnquire={setEnquiryProject}
      />

      <ProjectsGridSection
        sectionRef={catalogRef}
        ariaLabel="All Projects Catalog"
        titlePrefix="All"
        titleHighlight="Projects."
        subtitle="Filter across type, location, budget, configuration & approvals"
        countPill={`Showing ${filteredProjects.length} of ${PROJECTS_CATALOG.length} Projects`}
        projects={filteredProjects}
        onEnquire={setEnquiryProject}
        emptyMessage="No projects match your current filter combination."
        onResetFilters={resetAllFilters}
      />

      <ProjectsLocationSection
        activeZone={locationTab}
        onZoneChange={setLocationTab}
        projects={locationProjects}
        onEnquire={setEnquiryProject}
      />

      <ProjectsGridSection
        ariaLabel="Recently Added Projects"
        titlePrefix="Recently Added"
        titleHighlight="Projects."
        subtitle="Freshly audited residential, commercial, and plotted additions"
        projects={recentProjects}
        onEnquire={setEnquiryProject}
      />

      <ProjectsGridSection
        ariaLabel="Upcoming Projects"
        titlePrefix="Upcoming"
        titleHighlight="Projects."
        subtitle="Priority early-access launches verified prior to public allocation"
        countPill={`${upcomingProjects.length} Upcoming Launches`}
        projects={upcomingProjects}
        onEnquire={setEnquiryProject}
      />

      <ListingModal
        isOpen={Boolean(enquiryProject)}
        onClose={() => setEnquiryProject(null)}
        title={enquiryProject ? enquiryProject.name : ''}
        subtitle={enquiryProject ? `${enquiryProject.type} · ${enquiryProject.status}` : ''}
        sellerMeta={
          enquiryProject
            ? {
                name: `${enquiryProject.builder} Direct Desk`,
                role: `${enquiryProject.approval} · ${enquiryProject.reraNumber}`,
              }
            : null
        }
        defaultNote={
          enquiryProject
            ? `Interested in floor plans, pricing sheet, and unit availability for ${enquiryProject.name}.`
            : ''
        }
      />
    </div>
  )
}
