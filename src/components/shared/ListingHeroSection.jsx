import { HiMagnifyingGlass } from 'react-icons/hi2'
import '../../styles/HomeSections.css'
import '../../styles/ListingShared.css'

/**
 * Framed sage-polygon hero banner reused across Projects, Properties, Plots, and Contact pages.
 */
export default function ListingHeroSection({
  ariaLabel,
  title,
  description,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  searchPlaceholder,
  searchAriaLabel,
  searchButtonLabel,
  inlineSearchLayout = false,
}) {
  const showSearch = typeof onSearchChange === 'function'

  return (
    <div className="ls-hero-bleed">
      <section className="ls-hero" aria-label={ariaLabel}>
        <div className="ls-hero__sage" aria-hidden="true" />
        <div className="ls-hero__inner">
          <div className="ls-hero__copy">
            <h1 className="ls-hero__title">{title}</h1>
            <p className="ls-hero__desc">{description}</p>

            {showSearch &&
              (inlineSearchLayout ? (
                <div className="ls-search-bar">
                  <HiMagnifyingGlass aria-hidden="true" />
                  <input
                    type="search"
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={searchPlaceholder}
                    aria-label={searchAriaLabel}
                  />
                  <button
                    type="button"
                    className="ls-btn-primary"
                    onClick={onSearchSubmit}
                  >
                    {searchButtonLabel}
                  </button>
                </div>
              ) : (
                <form
                  className="ls-search-bar"
                  onSubmit={(e) => {
                    e.preventDefault()
                    onSearchSubmit?.()
                  }}
                >
                  <div className="ls-search-input-wrap">
                    <HiMagnifyingGlass aria-hidden="true" />
                    <input
                      type="search"
                      placeholder={searchPlaceholder}
                      value={searchValue}
                      onChange={(e) => onSearchChange(e.target.value)}
                      aria-label={searchAriaLabel}
                    />
                  </div>
                  <div className="ls-search-actions">
                    <button type="submit" className="rv-btn-primary">
                      {searchButtonLabel}
                    </button>
                  </div>
                </form>
              ))}
          </div>
        </div>
      </section>
    </div>
  )
}
