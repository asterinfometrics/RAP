import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiArrowsPointingOut,
  HiBuildingOffice2,
  HiChevronDown,
  HiHeart,
  HiHomeModern,
  HiMagnifyingGlass,
  HiMap,
  HiMapPin,
  HiOutlineHeart,
  HiStar,
} from 'react-icons/hi2'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import archHeroImg from '../../assets/arch-hero.jpg'
import archCourtyardImg from '../../assets/arch-courtyard.jpg'
import archTowerImg from '../../assets/arch-tower.jpg'
import './PortfolioCatalogSection.css'

const CATEGORIES = [
  {
    id: 'All',
    label: 'All',
    titleTop: 'Explore Properties.',
    titleHighlight: 'Across RAP Venture.',
    subtitle: 'Find and explore verified projects, homes, offices, and plots across RAP Venture',
  },
  {
    id: 'Featured Projects',
    label: 'Featured Projects',
    titleTop: 'Featured Projects.',
    titleHighlight: 'Selected Developments.',
    subtitle: 'Display selected real estate projects',
  },
  {
    id: 'Residential Projects',
    label: 'Residential Projects',
    titleTop: 'Residential Projects.',
    titleHighlight: 'Apartments, Villas & Homes.',
    subtitle: 'Apartments, villas, independent houses',
  },
  {
    id: 'Commercial Projects',
    label: 'Commercial Projects',
    titleTop: 'Commercial Projects.',
    titleHighlight: 'Offices, Shops & Spaces.',
    subtitle: 'Offices, shops, commercial spaces',
  },
  {
    id: 'Featured Plots',
    label: 'Featured Plots',
    titleTop: 'Featured Plots.',
    titleHighlight: 'Prime Land & Parcels.',
    subtitle: 'Available residential and commercial plots',
  },
]

const LISTINGS = [
  {
    id: 'rp-1',
    category: 'Featured Projects',
    title: 'Amethyst Sky Residences — Signature 3 & 4 BHK Suites',
    price: '$840,000',
    priceValue: 840000,
    rating: '4.9',
    reviews: 204,
    location: 'North Hill',
    status: 'Launching Q3',
    specOne: { label: '3–4 Bed', icon: 'home' },
    specTwo: { label: '2,650 SqFt', icon: 'area' },
    image: archTowerImg,
    route: '/projects',
  },
  {
    id: 'rp-2',
    category: 'Featured Projects',
    title: 'Lakefront Glass Sanctuary — Waterfront Flagship Enclave',
    price: '$1,650,000',
    priceValue: 1650000,
    rating: '5.0',
    reviews: 168,
    location: 'Lakeview',
    status: 'Ready to Move',
    specOne: { label: '5 Bed Villa', icon: 'home' },
    specTwo: { label: '6,400 SqFt', icon: 'area' },
    image: archHeroImg,
    route: '/projects',
  },
  {
    id: 'rp-3',
    category: 'Residential Projects',
    title: 'Courtyard Reflecting Villa — Independent Private House',
    price: '$1,280,000',
    priceValue: 1280000,
    rating: '4.9',
    reviews: 142,
    location: 'Riverside',
    status: 'Ready to Move',
    specOne: { label: '4 Bed Villa', icon: 'home' },
    specTwo: { label: '4,850 SqFt', icon: 'area' },
    image: archCourtyardImg,
    route: '/properties',
  },
  {
    id: 'rp-4',
    category: 'Residential Projects',
    title: 'Verdant Terrace Apartments — Bright 2 & 3 BHK Homes',
    price: '$545,000',
    priceValue: 545000,
    rating: '4.8',
    reviews: 186,
    location: 'Meadow Park',
    status: 'Under Construction',
    specOne: { label: '2–3 Bed', icon: 'home' },
    specTwo: { label: '1,720 SqFt', icon: 'area' },
    image: archHeroImg,
    route: '/properties',
  },
  {
    id: 'rp-5',
    category: 'Commercial Projects',
    title: 'Lumen Business Plaza — Grade-A Offices & Retail Suites',
    price: '$960,000',
    priceValue: 960000,
    rating: '4.9',
    reviews: 118,
    location: 'Tech Corridor',
    status: 'Ready to Move',
    specOne: { label: 'Office Hub', icon: 'office' },
    specTwo: { label: '3,800 SqFt', icon: 'area' },
    image: archTowerImg,
    route: '/projects',
  },
  {
    id: 'rp-6',
    category: 'Commercial Projects',
    title: 'Boulevard Galleria — High-Street Shops & Showrooms',
    price: '$690,000',
    priceValue: 690000,
    rating: '4.8',
    reviews: 95,
    location: 'Central Ave',
    status: 'Launching Q3',
    specOne: { label: 'Retail Space', icon: 'office' },
    specTwo: { label: '2,150 SqFt', icon: 'area' },
    image: archCourtyardImg,
    route: '/projects',
  },
  {
    id: 'rp-7',
    category: 'Featured Plots',
    title: 'Meadow Gardens Plot #18 — East-Facing Residential Parcel',
    price: '$310,000',
    priceValue: 310000,
    rating: '4.9',
    reviews: 132,
    location: 'Meadow Park',
    status: 'Ready to Move',
    specOne: { label: 'Villa Plot', icon: 'plot' },
    specTwo: { label: '4,800 SqFt', icon: 'area' },
    image: archCourtyardImg,
    route: '/plots',
  },
  {
    id: 'rp-8',
    category: 'Featured Plots',
    title: 'Avenue Commercial Parcel #04 — Main Boulevard Corner Lot',
    price: '$790,000',
    priceValue: 790000,
    rating: '5.0',
    reviews: 84,
    location: 'Tech Corridor',
    status: 'Ready to Move',
    specOne: { label: 'Commercial', icon: 'plot' },
    specTwo: { label: '9,600 SqFt', icon: 'area' },
    image: archHeroImg,
    route: '/plots',
  },
  {
    id: 'rp-9',
    category: 'Featured Projects',
    title: 'Crestline Garden Pavilion — Sky-Deck Penthouses',
    price: '$1,420,000',
    priceValue: 1420000,
    rating: '4.9',
    reviews: 156,
    location: 'Central Ave',
    status: 'Ready to Move',
    specOne: { label: '4 Bed Sky', icon: 'home' },
    specTwo: { label: '4,100 SqFt', icon: 'area' },
    image: archCourtyardImg,
    route: '/projects',
  },
  {
    id: 'rp-10',
    category: 'Residential Projects',
    title: 'Willowbrook Townhomes — Duple & Courtyard Residences',
    price: '$620,000',
    priceValue: 620000,
    rating: '4.8',
    reviews: 112,
    location: 'North Hill',
    status: 'Launching Q3',
    specOne: { label: '3 Bed Home', icon: 'home' },
    specTwo: { label: '2,280 SqFt', icon: 'area' },
    image: archTowerImg,
    route: '/properties',
  },
  {
    id: 'rp-11',
    category: 'Commercial Projects',
    title: 'Vertex Tech Campus — Flagship Corporate Wing',
    price: '$1,850,000',
    priceValue: 1850000,
    rating: '5.0',
    reviews: 92,
    location: 'Tech Corridor',
    status: 'Under Construction',
    specOne: { label: 'Corporate HQ', icon: 'office' },
    specTwo: { label: '7,500 SqFt', icon: 'area' },
    image: archHeroImg,
    route: '/projects',
  },
  {
    id: 'rp-12',
    category: 'Featured Plots',
    title: 'Lakeview Crest Plot #09 — Elevated Panorama Parcel',
    price: '$445,000',
    priceValue: 445000,
    rating: '4.9',
    reviews: 108,
    location: 'Lakeview',
    status: 'Launching Q3',
    specOne: { label: 'Luxury Plot', icon: 'plot' },
    specTwo: { label: '6,200 SqFt', icon: 'area' },
    image: archTowerImg,
    route: '/plots',
  },
]

function SpecIcon({ type }) {
  if (type === 'home') return <HiHomeModern aria-hidden="true" />
  if (type === 'office') return <HiBuildingOffice2 aria-hidden="true" />
  if (type === 'plot') return <HiMap aria-hidden="true" />
  return <HiArrowsPointingOut aria-hidden="true" />
}

/**
 * Third landing section displaying Featured Projects, Residential Projects,
 * Commercial Projects, and Featured Plots in a clean Dwellio-inspired card grid
 * with search, filters, favorites, and Grid/List layout toggle.
 */
export default function PortfolioCatalogSection() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')
  const [favorites, setFavorites] = useState(() => new Set(['rp-2']))

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const activeCategoryMeta =
    CATEGORIES.find((cat) => cat.id === activeCategory) ?? CATEGORIES[0]

  const filteredListings = useMemo(() => {
    const q = searchTerm.trim().toLowerCase()
    return LISTINGS.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false
      if (statusFilter !== 'All' && item.status !== statusFilter) return false
      if (priceFilter === 'under-600' && item.priceValue >= 600000) return false
      if (
        priceFilter === '600-1200' &&
        (item.priceValue < 600000 || item.priceValue > 1200000)
      ) {
        return false
      }
      if (priceFilter === 'above-1200' && item.priceValue <= 1200000) return false

      if (q) {
        const hay = `${item.title} ${item.location} ${item.category} ${item.specOne.label}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [activeCategory, searchTerm, statusFilter, priceFilter])

  const renderListingCard = (item) => {
    const isFav = favorites.has(item.id)
    return (
      <article className="catalog-card">
        <div className="catalog-card__media-wrap">
          <Link to={item.route} className="catalog-card__media">
            <img src={item.image} alt={item.title} loading="lazy" />
            <span className="catalog-card__scrim" aria-hidden="true" />
          </Link>

          <span className="catalog-card__badge">
            <span className="catalog-card__badge-dot" aria-hidden="true" />
            {item.status}
          </span>

          <button
            type="button"
            className={`catalog-fav-btn ${isFav ? 'is-liked' : ''}`}
            onClick={() => toggleFavorite(item.id)}
            aria-label={isFav ? `Remove ${item.title} from saved` : `Save ${item.title}`}
            aria-pressed={isFav}
          >
            {isFav ? <HiHeart /> : <HiOutlineHeart />}
          </button>
        </div>

        <div className="catalog-card__body">
          <div className="catalog-card__eyebrow-row">
            <span className="catalog-card__category">{item.category}</span>
            <span className="catalog-card__rating">
              <HiStar className="catalog-card__star" aria-hidden="true" />
              <b>{item.rating}</b>
              <small>({item.reviews})</small>
            </span>
          </div>

          <Link to={item.route} className="catalog-card__title">
            {item.title}
          </Link>

          <div className="catalog-card__specs-grid">
            <span className="catalog-spec-cell">
              <HiMapPin aria-hidden="true" />
              <span>{item.location}</span>
            </span>
            <span className="catalog-spec-cell">
              <SpecIcon type={item.specOne.icon} />
              <span>{item.specOne.label}</span>
            </span>
            <span className="catalog-spec-cell">
              <SpecIcon type={item.specTwo.icon} />
              <span>{item.specTwo.label}</span>
            </span>
          </div>

          <div className="catalog-card__footer">
            <div className="catalog-card__price-wrap">
              <small>Starting Price</small>
              <strong className="catalog-card__price">{item.price}</strong>
            </div>

            <Link to={item.route} className="catalog-card__cta">
              <span>Explore</span>
              <CurlyArrowIcon />
            </Link>
          </div>
        </div>
      </article>
    )
  }

  return (
    <div className="catalog-bleed">
      <section className="catalog-section" aria-label="Featured real estate catalog">
        <div className="catalog-inner">
          <div className="catalog-top-row">
            {/* Section Heading (Left Side) */}
            <div className="catalog-header">
              <div className="catalog-header__copy">
                <h2 className="catalog-heading">
                  {activeCategoryMeta.titleTop}
                  <br />
                  <span>{activeCategoryMeta.titleHighlight}</span>
                </h2>
                <p className="catalog-subtitle">{activeCategoryMeta.subtitle}</p>
              </div>
            </div>

            {/* Right Column: Category Filter Strip + Search & Dropdown Toolbar */}
            <div className="catalog-filters-col">
              {/* Category Filter Strip */}
              <div className="catalog-categories" role="tablist" aria-label="Portfolio categories">
                {CATEGORIES.map((cat) => {
                  const isSelected = activeCategory === cat.id
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`catalog-cat-pill ${isSelected ? 'is-active' : ''}`}
                      onClick={() => setActiveCategory(cat.id)}
                    >
                      {cat.label}
                    </button>
                  )
                })}
              </div>

              {/* Search & Dropdown Filter Bar */}
              <div className="catalog-toolbar">
                <div className="catalog-search-box">
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search projects, apartments, offices, or plots..."
                    aria-label="Search portfolio"
                  />
                  <HiMagnifyingGlass className="catalog-search-icon" aria-hidden="true" />
                </div>

                <div className="catalog-dropdowns">
                  <label className="catalog-select-wrap">
                    <span className="sr-only">Filter by status</span>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      aria-label="Filter by status"
                    >
                      <option value="All">Status: All</option>
                      <option value="Ready to Move">Ready to Move</option>
                      <option value="Launching Q3">Launching Q3</option>
                      <option value="Under Construction">Under Construction</option>
                    </select>
                    <HiChevronDown aria-hidden="true" />
                  </label>

                  <label className="catalog-select-wrap">
                    <span className="sr-only">Filter by price range</span>
                    <select
                      value={priceFilter}
                      onChange={(e) => setPriceFilter(e.target.value)}
                      aria-label="Filter by price range"
                    >
                      <option value="All">Price: Any</option>
                      <option value="under-600">Under $600k</option>
                      <option value="600-1200">$600k – $1.2M</option>
                      <option value="above-1200">Above $1.2M</option>
                    </select>
                    <HiChevronDown aria-hidden="true" />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Cards Carousel (3 cards on Desktop, 1s Autoplay) */}
          {filteredListings.length === 0 ? (
            <div className="catalog-empty">
              <p>No properties matched your current filters.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setActiveCategory('All')
                  setSearchTerm('')
                  setStatusFilter('All')
                  setPriceFilter('All')
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="catalog-carousel-wrap">
              <Swiper
                key={`${activeCategory}-${statusFilter}-${priceFilter}-${searchTerm}`}
                modules={[Autoplay]}
                slidesPerView={1}
                spaceBetween={14}
                speed={550}
                loop={filteredListings.length >= 4}
                rewind={filteredListings.length < 4}
                autoplay={{
                  delay: 1000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  320: { slidesPerView: 1, spaceBetween: 14 },
                  375: { slidesPerView: 1, spaceBetween: 14 },
                  430: { slidesPerView: 1, spaceBetween: 16 },
                  768: { slidesPerView: 2, spaceBetween: 18 },
                  1024: { slidesPerView: 3, spaceBetween: 20 },
                  1280: { slidesPerView: 3, spaceBetween: 24 },
                  1440: { slidesPerView: 3, spaceBetween: 24 },
                  1920: { slidesPerView: 3, spaceBetween: 28 },
                }}
                className="catalog-swiper"
              >
                {filteredListings.map((item) => (
                  <SwiperSlide key={item.id} className="catalog-swiper-slide">
                    {renderListingCard(item)}
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
