import {
  HiHome,
  HiInformationCircle,
  HiBuildingOffice2,
  HiHomeModern,
  HiMap,
  HiUsers,
  HiPhone,
} from 'react-icons/hi2'

/**
 * Primary navigation routes for the application.
 */
export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    path: '/',
    icon: HiHome,
    description: 'Overview & featured portfolio',
    mobileOrder: 1,
  },
  {
    id: 'about',
    label: 'About',
    path: '/about',
    icon: HiInformationCircle,
    description: 'Our story & craftsmanship',
    mobileOrder: 5,
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    icon: HiBuildingOffice2,
    description: 'Upcoming & ongoing developments',
    mobileOrder: 2,
  },
  {
    id: 'properties',
    label: 'Properties',
    path: '/properties',
    icon: HiHomeModern,
    description: 'Ready-to-move homes & villas',
    mobileOrder: 3,
  },
  {
    id: 'plots',
    label: 'Plots',
    path: '/plots',
    icon: HiMap,
    description: 'Approved residential & commercial land',
    mobileOrder: 4,
  },

  {
    id: 'agent-finder',
    label: 'Agent Finder',
    path: '/agent-finder',
    icon: HiUsers,
    description: 'Connect with verified property experts',
    mobileOrder: 7,
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    icon: HiPhone,
    description: 'Offices, phone & direct support',
    mobileOrder: 8,
  },
]

/**
 * Responsive breakpoint specifications matching the requested viewport matrix.
 * Ordered descending by minWidth for fast breakpoint resolution.
 */
export const BREAKPOINT_SPECS = [
  {
    key: 'extra-large',
    name: 'Extra Large',
    minWidth: 1920,
    previewWidth: 1920,
    adjustment: 'Full-width layout',
    position: 'top',
    showMoreButton: false,
    directCount: 8,
    barHeight: 60,
    cornerR: 30,
    padX: 32,
    circleSize: 48,
    bubbleLift: 7,
    notchDepth: 24,
    notchSpan: 44,
    iconSize: 21,
    inactiveIconSize: 20,
    fontSize: 13,
    pillMaxWidth: 1340,
  },
  {
    key: 'large-desktop',
    name: 'Large Desktop',
    minWidth: 1440,
    previewWidth: 1440,
    adjustment: 'Wide desktop layout',
    position: 'top',
    showMoreButton: false,
    directCount: 8,
    barHeight: 60,
    cornerR: 28,
    padX: 28,
    circleSize: 46,
    bubbleLift: 6,
    notchDepth: 24,
    notchSpan: 42,
    iconSize: 20,
    inactiveIconSize: 19,
    fontSize: 12.5,
    pillMaxWidth: 1060,
  },
  {
    key: 'desktop',
    name: 'Desktop',
    minWidth: 1280,
    previewWidth: 1280,
    adjustment: 'Desktop layout',
    position: 'top',
    showMoreButton: false,
    directCount: 8,
    barHeight: 60,
    cornerR: 28,
    padX: 24,
    circleSize: 44,
    bubbleLift: 6,
    notchDepth: 23,
    notchSpan: 40,
    iconSize: 19,
    inactiveIconSize: 18,
    fontSize: 12,
    pillMaxWidth: 940,
  },
  {
    key: 'laptop',
    name: 'Laptop',
    minWidth: 1024,
    previewWidth: 1024,
    adjustment: 'Small laptop layout',
    position: 'top',
    showMoreButton: false,
    directCount: 8,
    barHeight: 60,
    cornerR: 26,
    padX: 22,
    circleSize: 42,
    bubbleLift: 5,
    notchDepth: 22,
    notchSpan: 38,
    iconSize: 19,
    inactiveIconSize: 18,
    fontSize: 11.5,
    pillMaxWidth: 820,
  },
  {
    key: 'tablet',
    name: 'Tablet',
    minWidth: 768,
    previewWidth: 768,
    adjustment: 'Tablet layout',
    position: 'top',
    showMoreButton: false,
    directCount: 8,
    barHeight: 58,
    cornerR: 18,
    padX: 18,
    circleSize: 40,
    bubbleLift: 5,
    notchDepth: 21,
    notchSpan: 32,
    iconSize: 18,
    inactiveIconSize: 17,
    fontSize: 10.2,
    pillMaxWidth: 638,
  },
  {
    key: 'mobile-large',
    name: 'Mobile Large',
    minWidth: 430,
    previewWidth: 430,
    adjustment: 'Large mobile layout',
    position: 'top',
    showMoreButton: true,
    directCount: 3,
    barHeight: 56,
    cornerR: 17,
    padX: 16,
    circleSize: 38,
    bubbleLift: 4,
    notchDepth: 20,
    notchSpan: 30,
    iconSize: 17,
    inactiveIconSize: 16,
    fontSize: 10,
    pillMaxWidth: 318,
  },
  {
    key: 'mobile',
    name: 'Mobile',
    minWidth: 375,
    previewWidth: 375,
    adjustment: 'Standard mobile layout',
    position: 'top',
    showMoreButton: true,
    directCount: 3,
    barHeight: 56,
    cornerR: 16,
    padX: 16,
    circleSize: 36,
    bubbleLift: 4,
    notchDepth: 19,
    notchSpan: 28,
    iconSize: 17,
    inactiveIconSize: 16,
    fontSize: 9.5,
    pillMaxWidth: 270,
  },
  {
    key: 'mobile-small',
    name: 'Mobile Small',
    minWidth: 320,
    previewWidth: 320,
    adjustment: 'Small mobile layout',
    position: 'top',
    showMoreButton: true,
    directCount: 2,
    barHeight: 54,
    cornerR: 15,
    padX: 14,
    circleSize: 34,
    bubbleLift: 3,
    notchDepth: 18,
    notchSpan: 27,
    iconSize: 16,
    inactiveIconSize: 15,
    fontSize: 9.8,
    pillMaxWidth: 227,
  },
]

/**
 * Ascending breakpoint order for UI tables and breakpoint selectors.
 */
export const BREAKPOINTS_ASCENDING = [...BREAKPOINT_SPECS].reverse()

/**
 * Resolves the active breakpoint spec for a given viewport width in pixels.
 */
export function getBreakpointSpec(width) {
  for (const spec of BREAKPOINT_SPECS) {
    if (width >= spec.minWidth) {
      return spec
    }
  }
  return BREAKPOINT_SPECS[BREAKPOINT_SPECS.length - 1]
}

/**
 * Splits NAV_ITEMS into visible bar tabs and overflow drawer items for a given breakpoint spec.
 */
export function partitionNavItems(spec) {
  if (!spec.showMoreButton || spec.directCount >= NAV_ITEMS.length) {
    return { primaryItems: NAV_ITEMS, overflowItems: [] }
  }

  const orderedByMobile = [...NAV_ITEMS].sort(
    (a, b) => a.mobileOrder - b.mobileOrder,
  )
  const primarySet = new Set(
    orderedByMobile.slice(0, spec.directCount).map((item) => item.id),
  )

  return {
    primaryItems: orderedByMobile.slice(0, spec.directCount),
    overflowItems: NAV_ITEMS.filter((item) => !primarySet.has(item.id)),
  }
}
