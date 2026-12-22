export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <img
      src="/gnuma-logo.webp"
      alt="GharNuma — Har Ghar Apna Ghar"
      className={light ? 'h-16 w-auto rounded-xl bg-white px-3' : 'h-12 w-auto mix-blend-multiply sm:h-14'}
    />
  )
}
