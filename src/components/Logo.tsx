/**
 * Web version of the HSM oval badge (green oval, yellow script wordmark).
 * Replace with HSM's vector logo file when the client supplies it.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 84" role="img" aria-label="HSM International" className={className}>
      <ellipse cx="90" cy="42" rx="86" ry="38" fill="#ffd52e" />
      <ellipse cx="90" cy="40" rx="80" ry="33" fill="#136b33" />
      <path d="M22 58 Q90 86 158 58" stroke="#ffd52e" strokeWidth="3" fill="none" />
      <text
        x="88"
        y="52"
        textAnchor="middle"
        fontFamily="var(--font-script), cursive"
        fontSize="40"
        fill="#ffd52e"
        stroke="#fff"
        strokeWidth="1"
        paintOrder="stroke"
      >
        Hsm
      </text>
      <g fill="#ffd52e" transform="translate(126 14)">
        <ellipse cx="3" cy="4" rx="2" ry="4" transform="rotate(-25 3 4)" />
        <ellipse cx="8" cy="4" rx="2" ry="4" transform="rotate(25 8 4)" />
        <ellipse cx="3" cy="11" rx="2" ry="4" transform="rotate(-25 3 11)" />
        <ellipse cx="8" cy="11" rx="2" ry="4" transform="rotate(25 8 11)" />
        <rect x="5" y="2" width="1.2" height="20" />
      </g>
      <text x="128" y="64" fontFamily="var(--font-jakarta), sans-serif" fontSize="6.5" fontWeight="700" letterSpacing="1" fill="#fff">
        INTERNATIONAL
      </text>
    </svg>
  )
}
