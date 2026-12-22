import Reveal from './Reveal'

interface Props { label: string; title: string; children: React.ReactNode; dark?: boolean }

export default function SectionHeading({ label, title, children, dark = false }: Props) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      <div>
        <p className={`font-dot text-sm font-black tracking-[0.22em] ${dark ? 'text-sand' : 'text-rust'}`}>{label}</p>
        <h2 className="mt-4 text-3xl leading-[1.08] font-bold tracking-tight sm:text-5xl">{title}</h2>
        <span aria-hidden="true" className="mt-6 block h-0.5 w-6 bg-current" />
      </div>
      <div className={`space-y-3 leading-7 lg:pt-9 ${dark ? 'text-white/65' : 'text-muted'}`}>{children}</div>
    </Reveal>
  )
}
