import { motion } from 'framer-motion'
import { ExternalLink, Quote, Star, UserRound } from 'lucide-react'
import type { Testimonial } from '../data/testimonials'

export default function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <motion.figure whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 22 }} className="flex h-full flex-col rounded-md border border-t-2 border-ink/10 border-t-navy bg-white/60 p-7 transition-shadow hover:shadow-xl hover:shadow-navy/10">
      <div className="flex items-center justify-between">
        <Quote className="size-7 text-rust" aria-hidden="true" />
      </div>
      <blockquote className="mt-5 grow leading-7">{t.quote}</blockquote>
      {t.rating != null && (
        <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold"><Star className="size-4 fill-sand text-sand" aria-hidden="true" />{t.rating.toFixed(1)} rating</p>
      )}
      <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
        {t.photo
          ? <img src={t.photo} alt={t.name} width={48} height={48} loading="lazy" className="size-12 rounded-md object-cover" />
          : <span className="grid size-12 place-items-center rounded-md bg-bone text-navy"><UserRound aria-hidden="true" /></span>}
        <span className="text-sm">
          <strong className="block">{t.name}</strong>
          <span className="text-muted">{t.location}{t.status && `, ${t.status}`}</span>
        </span>
      </figcaption>
      {t.profileUrl && <a href={t.profileUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-navy">View Airbnb Profile<ExternalLink className="size-4" aria-hidden="true" /></a>}
    </motion.figure>
  )
}
