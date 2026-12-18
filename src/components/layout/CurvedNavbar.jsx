import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from 'motion/react'
import { HiBuildingOffice2, HiSparkles, HiSquares2X2, HiXMark } from 'react-icons/hi2'
import {
  getBreakpointSpec,
  partitionNavItems,
} from '../../config/navigation'
import { SVG_SHADOW_PADDING, buildNotchedPillPath } from '../../utils/notchPath'
import logoImg from '../../assets/logo.png'
import './CurvedNavbar.css'

/**
 * Tracks live viewport width unless overridden by `forcedWidth` (used in breakpoint previews).
 */
function useEffectiveWidth(forcedWidth) {
  const [windowWidth, setWindowWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )

  useEffect(() => {
    if (forcedWidth != null) return undefined
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [forcedWidth])

  return forcedWidth ?? windowWidth
}

/**
 * Responsive curved-notch floating navigation bar inspired by liquid-cutout pill menus.
 * Adapts layout, visible item partitioning, and notch proportions across all 8 breakpoints
 * from Mobile Small (320px) through Extra Large (1920px).
 */
export default function CurvedNavbar({
  activePath: controlledPath,
  onSelectPath,
  forcedWidth = null,
  isPreview = false,
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const prefersReducedMotion = useReducedMotion()

  const effectiveWidth = useEffectiveWidth(forcedWidth)
  const spec = useMemo(() => getBreakpointSpec(effectiveWidth), [effectiveWidth])

  const currentPath = controlledPath ?? location.pathname
  const [moreOpen, setMoreOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(() =>
    !isPreview && typeof window !== 'undefined' ? window.scrollY > 12 : false,
  )

  useEffect(() => {
    if (isPreview) return undefined
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isPreview])

  const handleNavigate = useCallback(
    (path) => {
      setMoreOpen(false)
      if (onSelectPath) {
        onSelectPath(path)
      } else {
        navigate(path)
      }
    },
    [navigate, onSelectPath],
  )

  const { primaryItems, overflowItems } = useMemo(
    () => partitionNavItems(spec),
    [spec],
  )

  const isPathMatch = useCallback(
    (itemPath) =>
      itemPath === '/'
        ? currentPath === '/'
        : currentPath === itemPath || currentPath.startsWith(`${itemPath}/`),
    [currentPath],
  )

  const activeOverflowItem = useMemo(
    () => overflowItems.find((item) => isPathMatch(item.path)) ?? null,
    [overflowItems, isPathMatch],
  )

  // Construct rendered slots inside the pill bar
  const slots = useMemo(() => {
    const base = primaryItems.map((item) => ({
      ...item,
      isMoreTrigger: false,
      isActive: isPathMatch(item.path),
    }))

    if (spec.showMoreButton && overflowItems.length > 0) {
      base.push({
        id: '__more__',
        label: activeOverflowItem ? activeOverflowItem.label : 'More',
        path: activeOverflowItem ? activeOverflowItem.path : null,
        icon: activeOverflowItem ? activeOverflowItem.icon : HiSquares2X2,
        isMoreTrigger: true,
        isActive: Boolean(activeOverflowItem),
      })
    }

    return base
  }, [primaryItems, overflowItems, spec.showMoreButton, activeOverflowItem, isPathMatch])

  const activeSlotIndex = useMemo(() => {
    const idx = slots.findIndex((slot) => slot.isActive)
    return idx >= 0 ? idx : 0
  }, [slots])

  const activeSlot = slots[activeSlotIndex] ?? slots[0]

  // DOM refs for pixel-exact SVG notch synchronization
  const shellRef = useRef(null)
  const pillBarRef = useRef(null)
  const svgRef = useRef(null)
  const svgPathRef = useRef(null)
  const bubbleRef = useRef(null)
  const itemRefs = useRef([])
  const barSizeRef = useRef({ width: 0, height: spec.barHeight })
  const prevLayoutKeyRef = useRef(`${spec.key}-${slots.length}`)
  const hasMountedRef = useRef(false)

  const rawCx = useMotionValue(0)
  const smoothCx = useSpring(rawCx, {
    stiffness: 380,
    damping: 30,
    mass: 0.85,
  })

  const applyNotchGeometry = useCallback(
    (cx) => {
      const { width, height } = barSizeRef.current
      if (!width || !height) return

      if (svgPathRef.current) {
        const d = buildNotchedPillPath({
          width,
          height,
          cornerR: spec.cornerR,
          cx,
          notchSpan: spec.notchSpan,
          notchDepth: spec.notchDepth,
          offset: SVG_SHADOW_PADDING,
        })
        svgPathRef.current.setAttribute('d', d)
      }

      if (bubbleRef.current) {
        const x = cx - spec.circleSize / 2
        const y = -(spec.circleSize / 2 + spec.bubbleLift)
        bubbleRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
    },
    [spec.cornerR, spec.notchSpan, spec.notchDepth, spec.circleSize, spec.bubbleLift],
  )

  useMotionValueEvent(smoothCx, 'change', applyNotchGeometry)

  const measureSlotCenter = useCallback((index) => {
    const btn = itemRefs.current[index]
    const bar = pillBarRef.current
    if (!btn || !bar) return bar ? bar.offsetWidth / 2 : 0
    return btn.offsetLeft + btn.offsetWidth / 2
  }, [])

  const syncLayout = useCallback(
    (instant) => {
      const bar = pillBarRef.current
      if (!bar) return

      const width = bar.offsetWidth
      const height = bar.offsetHeight || spec.barHeight
      barSizeRef.current = { width, height }

      if (svgRef.current) {
        const totalW = width + SVG_SHADOW_PADDING * 2
        const totalH = height + SVG_SHADOW_PADDING * 2
        svgRef.current.setAttribute('viewBox', `0 0 ${totalW} ${totalH}`)
      }

      const targetCx = measureSlotCenter(activeSlotIndex)
      if (instant || prefersReducedMotion) {
        rawCx.jump(targetCx)
        smoothCx.jump(targetCx)
        applyNotchGeometry(targetCx)
      } else {
        rawCx.set(targetCx)
      }
    },
    [
      spec.barHeight,
      measureSlotCenter,
      activeSlotIndex,
      prefersReducedMotion,
      rawCx,
      smoothCx,
      applyNotchGeometry,
    ],
  )

  // Measure on mount, active tab switch, and breakpoint/slot transitions
  useLayoutEffect(() => {
    const layoutKey = `${spec.key}-${slots.length}`
    const layoutChanged = prevLayoutKeyRef.current !== layoutKey
    const shouldJump = !hasMountedRef.current || layoutChanged

    prevLayoutKeyRef.current = layoutKey
    syncLayout(shouldJump)
    hasMountedRef.current = true
  }, [spec.key, slots.length, activeSlotIndex, syncLayout])

  // Keep SVG notch locked during live resizing via ResizeObserver
  useEffect(() => {
    const bar = pillBarRef.current
    if (!bar || typeof ResizeObserver === 'undefined') return undefined

    const observer = new ResizeObserver(() => {
      syncLayout(true)
    })
    observer.observe(bar)
    return () => observer.disconnect()
  }, [syncLayout])

  // Close overflow drawer on outside click or Escape key
  useEffect(() => {
    if (!moreOpen) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') setMoreOpen(false)
    }
    const handlePointerDown = (e) => {
      if (shellRef.current && !shellRef.current.contains(e.target)) {
        setMoreOpen(false)
      }
    }
    window.addEventListener('keydown', handleKey)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [moreOpen])

  // Close More drawer if viewport resizes to Tablet+ where all 8 items fit directly
  useEffect(() => {
    if (!moreOpen) return undefined
    const handleResize = () => {
      const nextWidth = forcedWidth ?? window.innerWidth
      if (!getBreakpointSpec(nextWidth).showMoreButton) {
        setMoreOpen(false)
      }
    }
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [moreOpen, forcedWidth])

  const isDrawerOpen = moreOpen && spec.showMoreButton && overflowItems.length > 0

  const handleKeyDown = (e, index) => {
    let nextIndex = null
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % slots.length
    else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + slots.length) % slots.length
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = slots.length - 1

    if (nextIndex !== null) {
      e.preventDefault()
      itemRefs.current[nextIndex]?.focus()
    }
  }

  const ActiveIcon = activeSlot?.icon ?? HiBuildingOffice2
  const isTopLayout = spec.position === 'top'

  const cssVars = {
    '--nav-bar-height': `${spec.barHeight}px`,
    '--nav-pad-x': `${spec.padX}px`,
    '--nav-circle-size': `${spec.circleSize}px`,
    '--nav-icon-size': `${spec.iconSize}px`,
    '--nav-inactive-icon-size': `${spec.inactiveIconSize}px`,
    '--nav-font-size': `${spec.fontSize}px`,
    '--nav-pill-max-width': `${spec.pillMaxWidth}px`,
    '--svg-pad': `${SVG_SHADOW_PADDING}px`,
  }

  return (
    <div
      ref={shellRef}
      className={[
        'curved-nav-shell',
        isTopLayout ? 'curved-nav-shell--top' : 'curved-nav-shell--bottom',
        isScrolled && !isPreview ? 'is-scrolled' : '',
        isPreview ? 'curved-nav-shell--preview' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-bp={spec.key}
      style={cssVars}
    >
      {/* Mobile / Tablet compact top bar */}
      {!isTopLayout && (
        <header className="curved-nav-mobile-header">
          <button
            type="button"
            className="curved-nav-brand"
            aria-label="RAP Ventures Home"
            onClick={() => handleNavigate('/')}
          >
            <img
              src={logoImg}
              alt="RAP Ventures"
              className="curved-nav-brand__logo"
            />
          </button>

          <div className="curved-nav-mobile-header__actions">
            {isPreview && (
              <span className="curved-nav-bp-chip" title={`${spec.name} (${spec.minWidth}px+)`}>
                {spec.name} · {effectiveWidth}px
              </span>
            )}
            <button
              type="button"
              className="curved-nav-cta curved-nav-cta--compact"
              onClick={() => handleNavigate('/contact')}
            >
              Contact
            </button>
          </div>
        </header>
      )}

      {/* Main navigation bar container */}
      <div className="curved-nav-bar-region">
        {isTopLayout && (
          <button
            type="button"
            className="curved-nav-brand curved-nav-brand--desktop"
            aria-label="RAP Ventures Home"
            onClick={() => handleNavigate('/')}
          >
            <img
              src={logoImg}
              alt="RAP Ventures"
              className="curved-nav-brand__logo"
            />
          </button>
        )}

        <nav
          className="curved-nav"
          aria-label="Primary navigation"
        >
          {/* Mobile overflow drawer sheet */}
          <AnimatePresence>
            {isDrawerOpen && (
              <motion.div
                className="curved-nav-drawer"
                initial={{ opacity: 0, y: isTopLayout ? -12 : 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: isTopLayout ? -10 : 12, scale: 0.96 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                role="dialog"
                aria-label="More navigation pages"
              >
                <div className="curved-nav-drawer__header">
                  <span>More Sections</span>
                  <button
                    type="button"
                    className="curved-nav-drawer__close"
                    onClick={() => setMoreOpen(false)}
                    aria-label="Close more navigation"
                  >
                    <HiXMark />
                  </button>
                </div>
                <div className="curved-nav-drawer__grid">
                  {overflowItems.map((item) => {
                    const ItemIcon = item.icon
                    const selected = isPathMatch(item.path)
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`curved-nav-drawer__item ${selected ? 'is-active' : ''}`}
                        onClick={() => handleNavigate(item.path)}
                        aria-current={selected ? 'page' : undefined}
                      >
                        <span className="curved-nav-drawer__icon">
                          <ItemIcon />
                        </span>
                        <span className="curved-nav-drawer__label">{item.label}</span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* The pure-white curved-notch floating pill */}
          <div ref={pillBarRef} className="curved-nav__pill">
            <svg
              ref={svgRef}
              className="curved-nav__svg"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              <path
                ref={svgPathRef}
                className="curved-nav__svg-path"
                fill="#FFFFFF"
              />
            </svg>

            {/* Floating circular icon bubble synchronized with the notch center */}
            <div ref={bubbleRef} className="curved-nav__bubble" aria-hidden="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeSlot?.id}
                  className="curved-nav__bubble-icon"
                  initial={prefersReducedMotion ? false : { scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { scale: 0.72, opacity: 0 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                >
                  <ActiveIcon />
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Interactive navigation items */}
            <div className="curved-nav__track">
              {slots.map((slot, index) => {
                const Icon = slot.icon
                const isSelected = slot.isActive
                return (
                  <button
                    key={slot.id}
                    ref={(el) => {
                      itemRefs.current[index] = el
                    }}
                    type="button"
                    className={`curved-nav__item ${isSelected ? 'is-active' : ''}`}
                    aria-current={isSelected && !slot.isMoreTrigger ? 'page' : undefined}
                    aria-expanded={slot.isMoreTrigger ? isDrawerOpen : undefined}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onClick={() => {
                      if (slot.isMoreTrigger) {
                        setMoreOpen((open) => !open)
                      } else {
                        handleNavigate(slot.path)
                      }
                    }}
                  >
                    <span className="curved-nav__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="curved-nav__label">
                      {slot.label}
                      {slot.isMoreTrigger && activeOverflowItem ? (
                        <span className="curved-nav__more-dot" aria-hidden="true" />
                      ) : null}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </nav>

        {isTopLayout && (
          <div className="curved-nav-right-cluster">
            {isPreview && (
              <span className="curved-nav-bp-chip" title={`${spec.name} (${spec.minWidth}px+)`}>
                {spec.name} · {effectiveWidth}px
              </span>
            )}
            <button
              type="button"
              className="curved-nav-cta"
              onClick={() => handleNavigate('/consultation')}
            >
              <HiSparkles />
              <span>Book Consult</span>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
