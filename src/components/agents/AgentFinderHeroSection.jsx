import { HiMagnifyingGlass, HiMapPin } from 'react-icons/hi2'
import heroSkylineBg from '../../assets/hero-skyline-bg.png'
import { AGENT_PIN_SHORTCUTS } from '../../data/agentsData'
import './AgentFinder.css'

/**
 * Framed dark-emerald hero section for AgentFinderPage matching Home Hero typography & palette.
 */
export default function AgentFinderHeroSection({
  searchQuery,
  onSearchChange,
  selectedPin,
  onSelectPin,
  onSearchSubmit,
}) {
  return (
    <div className="af-hero-bleed">
      <section className="af-hero" aria-label="Find a Verified RAP Venture Advisor">
        <img
          src={heroSkylineBg}
          alt=""
          className="af-hero__bg-img"
          aria-hidden="true"
        />
        <div className="af-hero__scrim" aria-hidden="true" />
        <svg
          className="af-hero__gridlines"
          viewBox="0 0 1440 680"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line x1="0" y1="140" x2="1440" y2="140" />
          <line x1="0" y1="540" x2="1440" y2="540" />
          <line x1="940" y1="0" x2="540" y2="680" />
          <line x1="1260" y1="0" x2="1040" y2="680" />
        </svg>

        <div className="af-hero__container">
          <div className="af-hero__grid">
            <div className="af-hero__main">
              <h1 className="af-hero__title">
                Find Your Verified{' '}
                Local Advisor.
              </h1>
              <p className="af-hero__desc">
                Connect directly with RERA-certified RAP Venture specialists matched by exact PIN
                code, neighborhood corridor, and asset class — zero broker spam, 100% clear-title
                guidance.
              </p>

              <form
                className="af-search-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  onSearchSubmit?.()
                }}
              >
                <HiMagnifyingGlass className="af-search-form__icon" aria-hidden="true" />
                <input
                  type="search"
                  className="af-search-input"
                  placeholder="Search by PIN code (560024, 600040), city, or advisor name..."
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  aria-label="Search advisors by PIN code, city, or name"
                />
                <button type="submit" className="af-search-btn">
                  Find Agent
                </button>
              </form>

              <div className="af-pin-shortcuts" role="tablist" aria-label="Quick PIN code filters">
                {AGENT_PIN_SHORTCUTS.map((pin) => {
                  const isActive = selectedPin === pin.id
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`af-pin-chip ${isActive ? 'is-active' : ''}`}
                      onClick={() => onSelectPin(pin.id)}
                    >
                      <HiMapPin aria-hidden="true" />
                      <span>{pin.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
