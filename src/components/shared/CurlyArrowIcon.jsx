/**
 * Reusable hand-drawn curly loop arrow icon styled to match CTA pill buttons.
 */
export default function CurlyArrowIcon({ className = '' }) {
  return (
    <svg
      className={`rv-curly-arrow ${className}`.trim()}
      viewBox="0 0 120 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M 7 18 C 20 3, 36 10, 30 34 C 24 56, 40 66, 57 57 C 74 48, 75 24, 57 24 C 40 24, 41 48, 57 57 C 71 65, 84 62, 95 60"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 88 44 Q 100 54 114 58 Q 100 63 88 76 Q 102 60 88 44 Z"
        stroke="currentColor"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 93 52 L 99 50 M 95 57 L 105 55 M 95 62 L 109 58 M 93 68 L 103 63"
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
