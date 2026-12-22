/** Thin orbital rings with small bodies, used as quiet line art. */
export default function Orbits({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden="true" className={`pointer-events-none ${className}`}>
      {[90, 150, 215, 290].map((r) => <circle key={r} cx="300" cy="300" r={r} strokeDasharray={r === 215 ? '2 7' : undefined} />)}
      <circle cx="450" cy="300" r="26" />
      <circle cx="194" cy="194" r="10" />
      <g fill="currentColor" stroke="none"><circle cx="300" cy="85" r="6" /><circle cx="150" cy="300" r="4" /><circle cx="505" cy="505" r="7" /></g>
    </svg>
  )
}
