/**
 * SVG padding buffer around the pill bar so drop-shadows never clip at SVG boundaries.
 */
export const SVG_SHADOW_PADDING = 36

/**
 * Builds a closed clockwise SVG path for a rounded pill bar featuring a smooth
 * G1-continuous concave notch along its top edge centered at `cx`.
 *
 * @param {object} params
 * @param {number} params.width - Bar width in px.
 * @param {number} params.height - Bar height in px.
 * @param {number} params.cornerR - Outer corner radius in px.
 * @param {number} params.cx - Horizontal notch center relative to bar left edge.
 * @param {number} params.notchSpan - Half-width of the notch flare at the top edge.
 * @param {number} params.notchDepth - Maximum depth of the concave dip in px.
 * @param {number} [params.offset=SVG_SHADOW_PADDING] - Coordinate offset inside SVG canvas.
 * @returns {string} SVG path `d` string.
 */
export function buildNotchedPillPath({
  width,
  height,
  cornerR,
  cx,
  notchSpan,
  notchDepth,
  offset = SVG_SHADOW_PADDING,
}) {
  if (width <= 0 || height <= 0) return ''

  const r = Math.min(cornerR, height / 2, width / 4)
  const ox = offset
  const oy = offset

  // Clamp center so notch stays safely inside the bar top edge
  const safeCx = Math.max(r + 8, Math.min(width - r - 8, cx))

  const leftJoin = Math.max(ox + r, ox + safeCx - notchSpan)
  const rightJoin = Math.min(ox + width - r, ox + safeCx + notchSpan)

  const leftSpan = ox + safeCx - leftJoin
  const rightSpan = rightJoin - (ox + safeCx)

  const c1x = leftJoin + leftSpan * 0.45
  const c2x = ox + safeCx - leftSpan * 0.66
  const c3x = ox + safeCx + rightSpan * 0.66
  const c4x = rightJoin - rightSpan * 0.45

  const parts = [
    `M ${ox + r} ${oy}`,
    leftJoin > ox + r ? `L ${leftJoin} ${oy}` : '',
    `C ${c1x} ${oy}, ${c2x} ${oy + notchDepth}, ${ox + safeCx} ${oy + notchDepth}`,
    `C ${c3x} ${oy + notchDepth}, ${c4x} ${oy}, ${rightJoin} ${oy}`,
    rightJoin < ox + width - r ? `L ${ox + width - r} ${oy}` : '',
    `A ${r} ${r} 0 0 1 ${ox + width} ${oy + r}`,
    height > r * 2 ? `L ${ox + width} ${oy + height - r}` : '',
    `A ${r} ${r} 0 0 1 ${ox + width - r} ${oy + height}`,
    `L ${ox + r} ${oy + height}`,
    `A ${r} ${r} 0 0 1 ${ox} ${oy + height - r}`,
    height > r * 2 ? `L ${ox} ${oy + r}` : '',
    `A ${r} ${r} 0 0 1 ${ox + r} ${oy}`,
    'Z',
  ]

  return parts.filter(Boolean).join(' ')
}
