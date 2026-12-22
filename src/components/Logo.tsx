export default function Logo({ light = false, className = 'h-12' }: { light?: boolean; className?: string }) {
  return (
    <img
      src={light ? '/gnuma-logo-light.webp' : '/gnuma-logo-dark.webp'}
      alt="GharNuma — Har Ghar Apna Ghar"
      className={`w-auto ${className}`}
    />
  )
}
