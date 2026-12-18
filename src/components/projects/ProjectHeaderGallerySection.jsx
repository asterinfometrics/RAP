import { useState } from 'react'
import { Link } from 'react-router-dom'
import { HiArrowDownTray, HiMapPin, HiPlay } from 'react-icons/hi2'

/**
 * Top header, breadcrumbs, price bar, brochure download, and media gallery for ProjectDetailsPage.
 */
export default function ProjectHeaderGallerySection({
  project,
  brochureDownloaded,
  onDownloadBrochure,
}) {
  const [activeMediaIdx, setActiveMediaIdx] = useState(0)
  const [videoPlaying, setVideoPlaying] = useState(false)

  const activeMedia = project.gallery[activeMediaIdx] ?? project.gallery[0]

  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label={project.name}>
        <div className="rv-inner ls-inner">
          <nav className="ls-breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/projects">Projects</Link>
            <span>/</span>
            <span>{project.name}</span>
          </nav>

          <header className="ls-detail-header">
            <div>
              <div className="ls-detail-header__tags">
                <span className="ls-detail-pill">{project.status}</span>
                <span className="ls-detail-pill is-gold">{project.type}</span>
                <span className="ls-detail-pill">{project.approval}</span>
              </div>
              <h1>{project.name}</h1>
              <p className="ls-card__location">
                <HiMapPin aria-hidden="true" />
                <span>
                  By {project.builder} · {project.location}
                </span>
              </p>
            </div>

            <div className="ls-detail-price-box">
              <div>
                <small>Price Range</small>
                <br />
                <strong>{project.priceRange}</strong>
              </div>
              <button
                type="button"
                className="rv-btn-secondary"
                onClick={onDownloadBrochure}
              >
                <HiArrowDownTray aria-hidden="true" />
                <span>
                  {brochureDownloaded ? 'Brochure PDF Saved ✓' : 'Download Brochure PDF'}
                </span>
              </button>
            </div>
          </header>

          <div className="ls-gallery-grid" aria-label="Project Gallery">
            <div className="ls-gallery-main">
              <img src={activeMedia.src} alt={`${project.name} — ${activeMedia.label}`} />
              {activeMedia.type === 'video' && (
                <div className="ls-gallery-video-overlay">
                  <button
                    type="button"
                    className="ls-gallery-play-badge"
                    onClick={() => setVideoPlaying((v) => !v)}
                    aria-label={
                      videoPlaying ? 'Pause walkthrough preview' : 'Play walkthrough preview'
                    }
                  >
                    <HiPlay aria-hidden="true" />
                  </button>
                  <span>
                    {videoPlaying
                      ? `Playing Tour (${activeMedia.duration}) — Verified Walkthrough`
                      : `${activeMedia.label} (${activeMedia.duration})`}
                  </span>
                </div>
              )}
            </div>

            <div className="ls-gallery-thumbs">
              {project.gallery.map((item, idx) => (
                <button
                  key={item.label}
                  type="button"
                  className={`ls-thumb-btn ${idx === activeMediaIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveMediaIdx(idx)
                    setVideoPlaying(false)
                  }}
                >
                  <img src={item.src} alt={item.label} />
                  <span className="ls-thumb-tag">
                    {item.type === 'video' ? 'VIDEO' : item.label.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
