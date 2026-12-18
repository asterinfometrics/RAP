/**
 * Shared scroll-reveal animation props for About page cards.
 * Re-triggers smoothly whenever a section re-enters the viewport.
 */
export function getCardReveal(idx, prefersReducedMotion) {
  if (prefersReducedMotion) return {}
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.1 },
    transition: { duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] },
  }
}
