import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  HiArrowUpRight,
  HiCheck,
  HiMapPin,
  HiShieldCheck,
  HiStar,
} from 'react-icons/hi2'
import CurlyArrowIcon from '../shared/CurlyArrowIcon'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import archHeroImg from '../../assets/arch-hero.jpg'
import archCourtyardImg from '../../assets/arch-courtyard.jpg'
import archTowerImg from '../../assets/arch-tower.jpg'
import heroFounderImg from '../../assets/hero-founder.png'
import heroSkylineBg from '../../assets/hero-skyline-bg.png'
import './HeroSection.css'

const SEARCH_MODES = ['Projects', 'Properties', 'Plots']

const FEATURE_SLIDES = [
  {
    id: 'feat-projects',
    tag: 'Projects',
    titleTop: 'Find your',
    titleBottom: 'best place.',
    description:
      'Explore signature residential towers and gated multi-story developments built with timeless stone and glass architecture.',
    linkLabel: 'Explore Projects',
    route: '/projects',
    image: archTowerImg,
    alt: 'Modern multi-story residential tower by RAP Ventures',
  },
  {
    id: 'feat-properties',
    tag: 'Properties',
    titleTop: 'Find your',
    titleBottom: 'best place.',
    description:
      'Discover ready-to-move luxury villas, penthouses, and lakefront residences verified with clean RERA documentation.',
    linkLabel: 'Explore Properties',
    route: '/properties',
    image: archHeroImg,
    alt: 'Ready luxury waterfront glass residence by RAP Ventures',
  },
  {
    id: 'feat-plots',
    tag: 'Plots',
    titleTop: 'Find your',
    titleBottom: 'best place.',
    description:
      'Invest in clear-title residential villa plots and commercial corner parcels across high-appreciation corridors.',
    linkLabel: 'Explore Plots',
    route: '/plots',
    image: archCourtyardImg,
    alt: 'Landscaped estate plot enclave parcel by RAP Ventures',
  },
]

const PORTFOLIO_ITEMS = [
  {
    id: 'p-1',
    name: 'Lakefront Glass Sanctuary',
    category: 'Properties',
    location: 'North Hill District',
    specs: '5 Bed · 6,400 Sq. Ft.',
    price: '$1,650,000',
    image: archHeroImg,
    route: '/properties',
  },
  {
    id: 'p-2',
    name: 'Reflecting Pool Pavilion',
    category: 'Properties',
    location: 'Riverside Boulevard',
    specs: '4 Bed · 4,850 Sq. Ft.',
    price: '$1,280,000',
    image: archCourtyardImg,
    route: '/properties',
  },
  {
    id: 'p-3',
    name: 'Amethyst Sky Residences',
    category: 'Projects',
    location: 'Tech Corridor East',
    specs: '148 Suites · RERA Approved',
    price: '$620k – $1.4M',
    image: archTowerImg,
    route: '/projects',
  },
  {
    id: 'p-4',
    name: 'Corner Villa Plot #18',
    category: 'Plots',
    location: 'Meadow Gardens',
    specs: '4,800 Sq. Ft. · East Facing',
    price: '$310,000',
    image: archCourtyardImg,
    route: '/plots',
  },
  {
    id: 'p-5',
    name: 'Verdant Terrace Homes',
    category: 'Projects',
    location: 'Riverside Boulevard',
    specs: '86 Courtyard Units',
    price: '$480k – $910k',
    image: archHeroImg,
    route: '/projects',
  },
  {
    id: 'p-6',
    name: 'Avenue Commercial Parcel',
    category: 'Plots',
    location: 'Tech Corridor East',
    specs: '9,600 Sq. Ft. · Mixed-Use',
    price: '$790,000',
    image: archTowerImg,
    route: '/plots',
  },
]

/**
 * Hero section faithfully matching real-estate-template-design/9899734.jpg
 * using Archivo typography, diagonal sage-green geometric framing, architectural
 * grid lines, real residential photography, interactive search, and key metrics.
 */
export default function HeroSection() {
  const [searchMode, setSearchMode] = useState('Properties')
  const [query, setQuery] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState(null)

  const matchingListings = useMemo(() => {
    const q = (submittedQuery ?? query).trim().toLowerCase()
    return PORTFOLIO_ITEMS.filter((item) => {
      const matchesMode = item.category === searchMode
      const matchesText =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      return q ? matchesText : matchesMode
    })
  }, [searchMode, query, submittedQuery])

  const handleSearch = (e) => {
    e.preventDefault()
    setSubmittedQuery(query)
  }

  return (
    <div className="hero-bundle">
      <div className="tpl-hero-bleed">
        <section className="tpl-hero" aria-label="RAP Ventures Hero">
          {/* Full-bleed dark emerald architectural skyline background */}
          <img
            src={heroSkylineBg}
            alt=""
            className="tpl-hero__bg-img"
            aria-hidden="true"
          />
          <div className="tpl-hero__scrim" aria-hidden="true" />
          <svg
            className="tpl-hero__gridlines"
            viewBox="0 0 1440 820"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line x1="0" y1="145" x2="1440" y2="145" />
            <line x1="0" y1="670" x2="1440" y2="670" />
            <line x1="360" y1="0" x2="920" y2="820" />
            <line x1="650" y1="0" x2="120" y2="820" />
            <line x1="1260" y1="0" x2="720" y2="820" />
            <line x1="990" y1="0" x2="1440" y2="680" />
          </svg>

          <div className="tpl-hero__container">
            <div className="tpl-hero__grid">
              {/* LEFT COLUMN: Auto-Scrolling Feature Split (Projects/Properties/Plots) + Search + Stats */}
              <div className="tpl-hero__left">
                <div className="tpl-feature-showcase">

                  <Swiper
                    modules={[Autoplay]}
                    slidesPerView={1}
                    spaceBetween={0}
                    speed={600}
                    loop
                    observer
                    observeParents
                    resizeObserver
                    autoplay={{
                      delay: 2400,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true,
                    }}
                    className="tpl-feature-swiper"
                  >
                    {FEATURE_SLIDES.map((slide) => (
                      <SwiperSlide key={slide.id}>
                        <div className="tpl-feature-row">
                          <div className="tpl-feature-media">
                            <img src={slide.image} alt={slide.alt} loading="eager" />
                            <span className="tpl-feature-media__tag">{slide.tag}</span>
                          </div>

                          <div className="tpl-feature-copy">
                            <h2 className="tpl-feature-copy__title">
                              {slide.titleTop}
                              <br />
                              {slide.titleBottom}
                            </h2>
                            <p className="tpl-feature-copy__desc">{slide.description}</p>
                            <Link to={slide.route} className="tpl-feature-copy__link">
                              <span>{slide.linkLabel}</span>
                              <CurlyArrowIcon />
                            </Link>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>

                {/* Search Block */}
                <div className="tpl-search-block">
                  <div className="tpl-search-block__head">
                    <h3>Find your best place.</h3>
                    <div className="tpl-mode-tabs" role="tablist" aria-label="Property category">
                      {SEARCH_MODES.map((mode) => {
                        const isActive = searchMode === mode
                        return (
                          <button
                            key={mode}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            className={`tpl-mode-tab ${isActive ? 'is-active' : ''}`}
                            onClick={() => {
                              setSearchMode(mode)
                              setSubmittedQuery(null)
                            }}
                          >
                            {mode}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <form className="tpl-search-form" onSubmit={handleSearch}>
                    <input
                      type="search"
                      className="tpl-search-input"
                      placeholder={`Find ${searchMode}...`}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      aria-label={`Find ${searchMode}`}
                    />
                    <button type="submit" className="tpl-search-btn">
                      Search
                    </button>
                  </form>
                </div>

                <div className="about-hero__proof-strip" aria-label="Ratings and recognition">
                  <div className="about-proof-item">
                    <span className="about-proof-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path
                          fill="#4285F4"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                      </svg>
                    </span>
                    <div className="about-proof-meta">
                      <span className="about-proof-label">Google Reviews</span>
                      <div className="about-proof-rating">
                        <span className="about-proof-stars" aria-hidden="true">
                          ★★★★<span className="is-half">★</span>
                        </span>
                        <strong>4.5/5</strong>
                      </div>
                      <small>21k+ Happy Reviews</small>
                    </div>
                  </div>

                  <div className="about-proof-forbes">
                    <span className="about-proof-forbes__badge">Forbes</span>
                    <strong>Forbes Listed Company</strong>
                    <small>20 May 2016</small>
                  </div>

                  <div className="about-proof-item">
                    <span className="about-proof-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path fill="#34A853" d="M3.6 2.3L13.8 12.5 17 9.3 4.9 2.1C4.3 1.7 3.6 1.9 3.6 2.3z" />
                        <path fill="#4285F4" d="M3.6 2.3v19.4c0 .4.2.7.5.8l9.7-9.7L3.6 2.3z" />
                        <path fill="#FBBC05" d="M17 15.7l3.5-2c.8-.5.8-1.9 0-2.4L17 9.3l-3.2 3.2L17 15.7z" />
                        <path fill="#EA4335" d="M4.1 22.5c.3.1.6.1.9-.1l12-6.7-3.2-3.2-9.7 10z" />
                      </svg>
                    </span>
                    <div className="about-proof-meta">
                      <span className="about-proof-label">Google Playstore</span>
                      <div className="about-proof-rating">
                        <span className="about-proof-stars" aria-hidden="true">
                          ★★★★<span className="is-half">★</span>
                        </span>
                        <strong>4.7/5</strong>
                      </div>
                      <small>1 Lakhs + Downloads</small>
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Display Headline + Transparent Founder Advisory Showcase */}
              <div className="tpl-hero__right">
                <div className="tpl-advisor-stage">
                  {/* Trust Pills: Clean horizontal row on Mobile, floating badges on Tablet/Desktop */}
                  <div className="tpl-advisor-pills">
                    <div className="tpl-advisor-pill tpl-advisor-pill--top">
                      <span className="tpl-advisor-pill__icon">
                        <HiCheck aria-hidden="true" />
                      </span>
                      <span>RERA &amp; Title Approved</span>
                    </div>

                    <div className="tpl-advisor-pill tpl-advisor-pill--mid">
                      <span className="tpl-advisor-pill__icon is-gold">
                        <HiShieldCheck aria-hidden="true" />
                      </span>
                      <span>Direct Builder Pricing</span>
                    </div>

                    <div className="tpl-advisor-pill tpl-advisor-pill--right">
                      <span className="tpl-advisor-pill__icon is-gold">
                        <HiStar aria-hidden="true" />
                      </span>
                      <span>4.9 / 5 Client Trust</span>
                    </div>
                  </div>

                  {/* Tight-Cropped Transparent Alpha-Cutout Portrait */}
                  <div className="tpl-advisor-portrait-wrap">
                    <img
                      src={heroFounderImg}
                      alt="Rajesh A. Patel — Founder and Principal Real Estate Advisor at RAP Venture"
                      className="tpl-advisor-portrait"
                      loading="eager"
                    />
                  </div>

                  {/* Bottom Signature Nameplate Card */}
                  <div className="tpl-advisor-nameplate">
                    <div className="tpl-advisor-nameplate__info">
                      <strong>Rajesh A. Patel</strong>
                      <span>Founder &amp; Principal Advisor · RAP Venture</span>
                    </div>
                    <Link to="/consultation" className="tpl-advisor-nameplate__cta">
                      <span>Book Consult</span>
                      <CurlyArrowIcon />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Expandable Matching Results Panel when searching or filtering */}
            {submittedQuery !== null && (
              <div className="tpl-results-drawer" aria-live="polite">
                <div className="tpl-results-drawer__head">
                  <span>
                    Showing <strong>{matchingListings.length}</strong> matches
                    {submittedQuery ? ` for "${submittedQuery}"` : ` in ${searchMode}`}
                  </span>
                  <button
                    type="button"
                    className="tpl-results-clear"
                    onClick={() => {
                      setQuery('')
                      setSubmittedQuery(null)
                    }}
                  >
                    Clear Search
                  </button>
                </div>

                <div className="tpl-results-grid">
                  {matchingListings.map((item) => (
                    <Link key={item.id} to={item.route} className="tpl-result-card">
                      <img src={item.image} alt={item.name} />
                      <div className="tpl-result-card__info">
                        <span className="tpl-result-card__loc">
                          <HiMapPin aria-hidden="true" /> {item.location}
                        </span>
                        <strong>{item.name}</strong>
                        <small>{item.specs}</small>
                        <div className="tpl-result-card__foot">
                          <span>{item.price}</span>
                          <HiArrowUpRight aria-hidden="true" />
                        </div>
                      </div>
                    </Link>
                  ))}
                  {matchingListings.length === 0 && (
                    <p className="tpl-results-empty">
                      No matching listings found. Try &ldquo;Villa&rdquo;, &ldquo;Plot&rdquo;, or
                      &ldquo;Riverside&rdquo;.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
