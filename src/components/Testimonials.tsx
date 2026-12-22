import { useRef, useState } from 'react'
import { visibleTestimonials } from '../data/testimonials'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TestimonialCard from './TestimonialCard'

export default function Testimonials() {
  const track = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  if (!visibleTestimonials.length) return null

  const step = () => (track.current?.children[0] as HTMLElement).offsetWidth + 16
  const goTo = (i: number) => track.current?.scrollTo({ left: i * step(), behavior: 'smooth' })

  return (
    <section id="testimonials" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="CUSTOMER TESTIMONIALS" title="What Airbnb Hosts Say About Us.">
          <p>Discover how GharNuma helps hosts simplify their daily responsibilities and deliver a better guest experience.</p>
        </SectionHeading>
        <Reveal className="mt-12">
          <ul
            ref={track} onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / step()))}
            className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0"
          >
            {visibleTestimonials.map((t) => (
              <li key={t.id} className="w-[84%] shrink-0 snap-start md:w-auto"><TestimonialCard t={t} /></li>
            ))}
          </ul>
          <div className="mt-4 flex justify-center md:hidden">
            {visibleTestimonials.map((t, i) => (
              <button key={t.id} type="button" onClick={() => goTo(i)} aria-label={`Show testimonial ${i + 1}`} aria-current={active === i} className="grid size-11 place-items-center">
                <span className={`h-2 rounded-full transition-all ${active === i ? 'w-6 bg-navy' : 'w-2 bg-navy/25'}`} />
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
