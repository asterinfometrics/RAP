import { useEffect, useRef, useState } from 'react'
import { HiChevronLeft, HiChevronRight, HiPause, HiPlay, HiStar } from 'react-icons/hi2'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import archHeroImg from '../../assets/arch-hero.jpg'
import archCourtyardImg from '../../assets/arch-courtyard.jpg'
import archTowerImg from '../../assets/arch-tower.jpg'
import logoImg from '../../assets/logo.png'
import '../../styles/HomeSections.css'
import './TestimonialsSection.css'

const CLIENT_STORIES = [
  {
    id: 'st-1',
    videoTitle: 'Life at Lakefront Glass Sanctuary | Resident Story',
    author: 'Vikram & Meera Nair',
    property: 'Lakefront Glass Sanctuary · PIN 560034',
    zoneTag: 'PIN 560034',
    rating: '5.0',
    duration: '01:24',
    quote:
      '“RAP Venture made buying our lakeside villa effortless. Every land document was checked before our first visit, with zero surprises at registration.”',
    image: archHeroImg,
  },
  {
    id: 'st-2',
    quote:
      '“Comparing plots through RAP Venture saved us weeks. We reviewed soil reports, East boundaries, and clean RERA approvals in one afternoon.”',
    videoTitle: 'Living the Meadow Gardens Dream | Handover Story',
    author: 'Siddharth Kulkarni',
    property: 'Meadow Gardens Plot #18 · PIN 560102',
    zoneTag: 'PIN 560102',
    rating: '4.9',
    duration: '01:48',
    image: archCourtyardImg,
  },
  {
    id: 'st-3',
    videoTitle: 'Inside Lumen Business Plaza | Commercial Brief',
    author: 'Priya Menon',
    property: 'Lumen Business Plaza · PIN 560066',
    zoneTag: 'PIN 560066',
    rating: '5.0',
    duration: '02:05',
    quote:
      '“From shortlisting office suites to reviewing lease yields during consultation, direct developer transparency gave our leadership team complete clarity.”',
    image: archTowerImg,
  },
  {
    id: 'st-4',
    videoTitle: 'Moving Into Amethyst Sky Suites | Homebuyer Tour',
    author: 'Arjun & Kavya Rao',
    property: 'Amethyst Sky Residences · PIN 560024',
    zoneTag: 'PIN 560024',
    rating: '5.0',
    duration: '01:36',
    quote:
      '“Their senior advisor compared projects honestly side-by-side and coordinated every single inspection seamlessly right through key handover day.”',
    image: archHeroImg,
  },
  {
    id: 'st-5',
    videoTitle: 'Walking Crestview Horizon Villas | Buyer Insights',
    author: 'Rohan Deshmukh',
    property: 'Crestview Horizon Villas · PIN 560048',
    zoneTag: 'PIN 560048',
    rating: '4.9',
    duration: '01:52',
    quote:
      '“Having one verified platform for title audits, builder pricing, and scheduled site tours turned a stressful search into a smooth decision.”',
    image: archCourtyardImg,
  },
  {
    id: 'st-6',
    videoTitle: 'Family Life at Whitefield Terraces | Client Story',
    author: 'Ananya & Karthik Iyer',
    property: 'Terraces at Whitefield · PIN 560067',
    zoneTag: 'PIN 560067',
    rating: '5.0',
    duration: '01:41',
    quote:
      '“Every floor plan matched exact sunlight orientation shown in review, and documentation support stayed transparent until final key delivery.”',
    image: archTowerImg,
  },
]

function VideoStoryCard({ story, isSelected, isPlaying, progress, onClick }) {
  return (
    <button
      type="button"
      className={`tm-video-card ${isSelected ? 'is-selected' : ''} ${isPlaying ? 'is-playing' : ''}`}
      onClick={onClick}
      aria-pressed={isPlaying}
    >
      {/* Dark Channel Top Strip */}
      <span className="tm-vc-top">
        <span className="tm-vc-avatar">
          <img src={logoImg} alt="" />
        </span>
        <span className="tm-vc-top-text">
          <strong>{story.videoTitle}</strong>
          <small>RAP Venture Stories</small>
        </span>
      </span>

      {/* Middle Poster Frame With Center Play Button */}
      <span className="tm-vc-media">
        <img src={story.image} alt={story.videoTitle} loading="lazy" />
        <span className="tm-vc-scrim" aria-hidden="true" />
        <span className="tm-vc-badge">TESTIMONIAL ★</span>

        <span className="tm-vc-play-btn" aria-hidden="true">
          {isPlaying ? <HiPause /> : <HiPlay />}
        </span>

        <span className="tm-vc-duration">{story.duration}</span>

        {isPlaying && (
          <span className="tm-vc-progress" aria-hidden="true">
            <span style={{ width: `${progress}%` }} />
          </span>
        )}
      </span>

      {/* Bottom White Speaker Name Strip */}
      <span className="tm-vc-bottom">
        <span className="tm-vc-speaker">{story.author}</span>
        <span className="tm-vc-loc">{story.zoneTag}</span>
      </span>
    </button>
  )
}

/**
 * Testimonials Section:
 * - Auto-moving synced testimonial content box + video story carousel across all breakpoints.
 * - Mobile (<768px): 1 card view | Tablet/Desktop (>=768px): 3 equal-height video cards.
 */
export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0)
  const [playingId, setPlayingId] = useState(null)
  const [progress, setProgress] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const swiperRef = useRef(null)

  const total = CLIENT_STORIES.length
  const activeTestimonial = CLIENT_STORIES[activeIdx % total]

  useEffect(() => {
    const swiper = swiperRef.current
    if (!swiper || !swiper.autoplay) return
    if (playingId || isPaused) {
      swiper.autoplay.stop()
    } else {
      swiper.autoplay.start()
    }
  }, [playingId, isPaused])

  useEffect(() => {
    if (!playingId) return undefined
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlayingId(null)
          return 0
        }
        return prev + 4
      })
    }, 220)
    return () => window.clearInterval(timer)
  }, [playingId])

  const handleStep = (delta) => {
    setPlayingId(null)
    setProgress(0)
    const swiper = swiperRef.current
    if (swiper) {
      if (delta > 0) swiper.slideNext()
      else swiper.slidePrev()
    } else {
      setActiveIdx((prev) => (prev + delta + total) % total)
    }
  }

  const handleVideoClick = (story) => {
    const storyIdx = CLIENT_STORIES.findIndex((item) => item.id === story.id)
    if (storyIdx >= 0) setActiveIdx(storyIdx)

    if (playingId === story.id) {
      setPlayingId(null)
    } else {
      setPlayingId(story.id)
      setProgress(12)
    }
  }

  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Client Testimonials and Video Stories">
        <div className="rv-inner">
          <div className="tm-split">
            {/* LEFT SIDE: Heading + Copy + Auto-Syncing Testimonial Box */}
            <div className="tm-left">
              <div className="tm-heading-group">
                <h2 className="tm-title">
                  Trusted By Families,
                  <br />
                  <span>Builders &amp; Investors.</span>
                </h2>
                <p className="tm-desc">
                  Explore real homeowner reviews and video stories sharing natural light, build
                  transparency, and seamless buying across RAP Venture.
                </p>
              </div>

              <article
                className="tm-testimonial-box"
                aria-live="polite"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div key={activeTestimonial.id} className="tm-box-content">
                  <div className="tm-box-top">
                    <span className="tm-box-stars" aria-label={`Rated ${activeTestimonial.rating} out of 5`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <HiStar key={i} aria-hidden="true" />
                      ))}
                      <b>{activeTestimonial.rating}</b>
                    </span>
                    <span className="tm-box-tag">Verified Client</span>
                  </div>

                  <p className="tm-box-quote">{activeTestimonial.quote}</p>
                </div>

                <div className="tm-box-footer">
                  <div key={`${activeTestimonial.id}-author`} className="tm-box-author">
                    <strong>{activeTestimonial.author}</strong>
                    <span>{activeTestimonial.property}</span>
                  </div>

                  <div className="tm-box-controls">
                    <button
                      type="button"
                      className="tm-nav-arrow"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous testimonial and video"
                    >
                      <HiChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="tm-nav-arrow"
                      onClick={() => handleStep(1)}
                      aria-label="Next testimonial and video"
                    >
                      <HiChevronRight aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* RIGHT SIDE: Equal-Height Auto-Moving Video Carousel (1 card <768px, 3 cards >=768px) */}
            <div className="tm-right">
              <Swiper
                modules={[Autoplay]}
                onSwiper={(swiper) => {
                  swiperRef.current = swiper
                }}
                slidesPerView={1}
                spaceBetween={12}
                loop
                observer
                observeParents
                resizeObserver
                speed={650}
                autoplay={{
                  delay: 2800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  768: { slidesPerView: 3, spaceBetween: 14 },
                  1024: { slidesPerView: 3, spaceBetween: 12 },
                  1280: { slidesPerView: 3, spaceBetween: 16 },
                  1440: { slidesPerView: 3, spaceBetween: 18 },
                  1920: { slidesPerView: 3, spaceBetween: 24 },
                }}
                onSlideChange={(swiper) => {
                  setActiveIdx(swiper.realIndex)
                  setPlayingId(null)
                  setProgress(0)
                }}
                className="tm-videos-swiper"
                aria-label="Client video stories"
              >
                {CLIENT_STORIES.map((story) => (
                  <SwiperSlide key={story.id}>
                    <VideoStoryCard
                      story={story}
                      isSelected={story.id === activeTestimonial.id}
                      isPlaying={playingId === story.id}
                      progress={progress}
                      onClick={() => handleVideoClick(story)}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
