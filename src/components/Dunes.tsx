/** Layered dune horizon. `className` sets the front colour so it merges into the section below. */
export default function Dunes({ className = 'text-night' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true" className={`block h-24 w-full sm:h-44 ${className}`}>
      <path d="M0 30C170 190 330 200 520 140S820 60 1010 130s300 50 430-60v150H0Z" fill="#9DB5A3" fillOpacity="0.85" />
      <path d="M0 120c190 80 330 40 500-20 140-50 260 40 430 70s340 0 510-50v100H0Z" fill="#2F6B4B" />
      <path d="M0 190c250-40 420 20 700 0s490-60 740-10v40H0Z" fill="currentColor" />
    </svg>
  )
}
