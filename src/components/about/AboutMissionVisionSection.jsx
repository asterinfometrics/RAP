import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import '../../styles/HomeSections.css'
import './AboutStorySection.css'
import './AboutMissionVisionSection.css'

const MISSION_VISION_PILLARS = [
  {
    id: 'mv-1',
    num: '01',
    title: 'OUR MISSION',
    desc: 'Eliminate ambiguity through RERA-audited titles, verified valuations, and transparent homebuying across every corridor.',
    accent: 'gold',
    arrowTip: { x: 102, y: 134 },
    mainColor: '#c37b09',
    lightColor: '#e8a227',
  },
  {
    id: 'mv-2',
    num: '02',
    title: 'OUR VISION',
    desc: 'Establish India’s benchmark advisory hub uniting trusted developers, clear land parcels, and modern families.',
    accent: 'green',
    arrowTip: { x: 64, y: 212 },
    mainColor: '#0c6b4f',
    lightColor: '#39c958',
  },
  {
    id: 'mv-3',
    num: '03',
    title: 'DIRECT PRICING',
    desc: 'Standardized carpet-area cost sheets and direct developer pricing with zero hidden buyer commissions.',
    accent: 'blue',
    arrowTip: { x: 158, y: 178 },
    mainColor: '#1d4ed8',
    lightColor: '#4f7cf7',
  },
  {
    id: 'mv-4',
    num: '04',
    title: 'LIFECYCLE CARE',
    desc: 'Dedicated PIN-code advisors standing beside buyers from initial shortlist through registration and key handover.',
    accent: 'ink',
    arrowTip: { x: 176, y: 266 },
    mainColor: '#161816',
    lightColor: '#434a45',
  },
]

/**
 * Interactive Concentric Target Bullseye Section for Mission, Vision & Client Commitments.
 * Plays flying-dart strike and staggered slide animations on every viewport re-entry.
 */
export default function AboutMissionVisionSection() {
  const prefersReducedMotion = useReducedMotion()
  const mvLayoutRef = useRef(null)
  const isMvInView = useInView(mvLayoutRef, { once: false, amount: 0.12 })

  const [hoveredMvId, setHoveredMvId] = useState(null)
  const [autoMvIdx, setAutoMvIdx] = useState(0)
  const [mvCycleActive, setMvCycleActive] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || !isMvInView) {
      const resetTimer = window.setTimeout(() => {
        setMvCycleActive(false)
        setAutoMvIdx(0)
      }, 0)
      return () => window.clearTimeout(resetTimer)
    }

    const startTimer = window.setTimeout(() => {
      setMvCycleActive(true)
    }, 850)
    return () => window.clearTimeout(startTimer)
  }, [prefersReducedMotion, isMvInView])

  useEffect(() => {
    if (prefersReducedMotion || !mvCycleActive || hoveredMvId !== null) return undefined
    const timer = window.setInterval(() => {
      setAutoMvIdx((prev) => (prev + 1) % MISSION_VISION_PILLARS.length)
    }, 2400)
    return () => window.clearInterval(timer)
  }, [prefersReducedMotion, mvCycleActive, hoveredMvId])

  const activeMvId =
    hoveredMvId ??
    (prefersReducedMotion || !mvCycleActive ? null : MISSION_VISION_PILLARS[autoMvIdx]?.id)

  const leftPillars = MISSION_VISION_PILLARS.slice(0, 2)
  const rightPillars = MISSION_VISION_PILLARS.slice(2, 4)

  return (
    <div className="rv-bleed">
      <section className="rv-section rv-section--white" aria-label="Our Mission and Vision">
        <div className="rv-inner ab-inner">
          <motion.header
            className="ab-mv-header"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="ab-heading ab-heading--center">
              Purpose In Motion. <span>Built On Clarity.</span>
            </h2>
            <p className="ab-mv-subtitle">
              Every advisory decision centers on verified titles, fair valuations, and dedicated
              client advocacy from discovery through possession.
            </p>
          </motion.header>

          <div className="ab-mv-layout" ref={mvLayoutRef}>
            {/* Left Column: 01 & 02 */}
            <div className="ab-mv-col ab-mv-col--left">
              {leftPillars.map((item, idx) => {
                const highlighted = activeMvId === item.id
                return (
                  <motion.article
                    key={item.id}
                    className={`ab-mv-item ab-mv-item--left is-${item.accent} ${
                      highlighted ? 'is-highlighted' : ''
                    }`}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
                    animate={
                      prefersReducedMotion || isMvInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -24 }
                    }
                    transition={{
                      duration: 0.48,
                      delay: isMvInView ? 0.16 + idx * 0.14 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHoveredMvId(item.id)}
                    onMouseLeave={() => setHoveredMvId(null)}
                    onFocus={() => setHoveredMvId(item.id)}
                    onBlur={() => setHoveredMvId(null)}
                    tabIndex={0}
                  >
                    <div className="ab-mv-text">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                    <span className={`ab-mv-badge is-${item.accent}`} aria-hidden="true">
                      {item.num}
                    </span>
                  </motion.article>
                )
              })}
            </div>

            {/* Center Concentric Target & Precision Flying Arrows */}
            <div className="ab-mv-center" aria-hidden="true">
              <svg className="ab-mv-svg" viewBox="0 0 340 320" fill="none">
                <defs>
                  <filter id="mvArrowShadow" x="-25%" y="-25%" width="150%" height="150%">
                    <feDropShadow
                      dx="0"
                      dy="6"
                      stdDeviation="4"
                      floodColor="#161816"
                      floodOpacity="0.14"
                    />
                  </filter>
                </defs>

                {/* Concentric Target Rings with Draw-In Reveal */}
                <motion.g
                  style={{ transformOrigin: '158px 176px' }}
                  initial={prefersReducedMotion ? false : { scale: 0.78, opacity: 0 }}
                  animate={
                    prefersReducedMotion || isMvInView
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0.78, opacity: 0 }
                  }
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <circle cx="158" cy="176" r="102" stroke="#e4ebe5" strokeWidth="22" />
                  <circle
                    cx="158"
                    cy="176"
                    r="113"
                    stroke="rgba(22, 24, 22, 0.08)"
                    strokeWidth="1"
                  />
                  <circle cx="158" cy="176" r="64" stroke="#d5e2d8" strokeWidth="20" />
                  <circle cx="158" cy="176" r="24" fill="#c7d8cd" />
                  <circle
                    cx="158"
                    cy="176"
                    r="24"
                    stroke="#0c6b4f"
                    strokeWidth="2"
                    className="ab-mv-pulse-ring"
                  />
                  <circle cx="158" cy="176" r="9" fill="#0c6b4f" />
                </motion.g>

                {/* Four Vector Darts Flying Into the Target */}
                {MISSION_VISION_PILLARS.map((dart, idx) => {
                  const active = activeMvId === dart.id
                  return (
                    <g
                      key={dart.id}
                      transform={`translate(${dart.arrowTip.x}, ${dart.arrowTip.y}) rotate(135)`}
                      filter="url(#mvArrowShadow)"
                    >
                      <motion.g
                        style={{ transformOrigin: '0px 0px' }}
                        initial={prefersReducedMotion ? false : { x: -115, opacity: 0 }}
                        animate={
                          prefersReducedMotion
                            ? { x: 0, opacity: 1, scale: active ? 1.07 : 1 }
                            : isMvInView
                              ? {
                                  x: active ? 9 : 0,
                                  opacity: 1,
                                  scale: active ? 1.11 : 1,
                                }
                              : { x: -115, opacity: 0 }
                        }
                        transition={
                          !isMvInView || mvCycleActive || hoveredMvId !== null
                            ? { type: 'spring', stiffness: 300, damping: 20 }
                            : {
                                type: 'spring',
                                stiffness: 230,
                                damping: 20,
                                delay: 0.14 + idx * 0.13,
                              }
                        }
                      >
                        <line
                          x1="-130"
                          y1="0"
                          x2="-4"
                          y2="0"
                          stroke={dart.mainColor}
                          strokeWidth="5.2"
                          strokeLinecap="round"
                        />
                        <polygon points="4,0 -11,-4.2 -11,4.2" fill={dart.mainColor} />
                        <polygon
                          points="-88,-2.5 -118,-15 -138,-15 -114,-2.5"
                          fill={dart.lightColor}
                        />
                        <polygon
                          points="-88,2.5 -118,15 -138,15 -114,2.5"
                          fill={dart.mainColor}
                        />
                      </motion.g>
                    </g>
                  )
                })}
              </svg>
            </div>

            {/* Right Column: 03 & 04 */}
            <div className="ab-mv-col ab-mv-col--right">
              {rightPillars.map((item, idx) => {
                const highlighted = activeMvId === item.id
                return (
                  <motion.article
                    key={item.id}
                    className={`ab-mv-item ab-mv-item--right is-${item.accent} ${
                      highlighted ? 'is-highlighted' : ''
                    }`}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                    animate={
                      prefersReducedMotion || isMvInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 24 }
                    }
                    transition={{
                      duration: 0.48,
                      delay: isMvInView ? 0.44 + idx * 0.14 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHoveredMvId(item.id)}
                    onMouseLeave={() => setHoveredMvId(null)}
                    onFocus={() => setHoveredMvId(item.id)}
                    onBlur={() => setHoveredMvId(null)}
                    tabIndex={0}
                  >
                    <span className={`ab-mv-badge is-${item.accent}`} aria-hidden="true">
                      {item.num}
                    </span>
                    <div className="ab-mv-text">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
