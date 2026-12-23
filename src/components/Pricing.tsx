import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { plan } from '../data/pricing'
import { whatsappUrl } from '../config/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import WhatsAppButton from './WhatsAppButton'

export default function Pricing() {
  return (
    <section id="pricing" className="bg-paper pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="PRICING" title="One Simple Plan. Everything Included.">
          <p>No hidden fees and no long forms. One fixed monthly price per property covers your complete guest support, from the first message to the post-checkout follow-up.</p>
        </SectionHeading>

        <Reveal className="mt-12">
          <div className="mx-auto max-w-4xl rounded-md bg-night p-3 text-white shadow-2xl shadow-navy/25 sm:p-4">
            <div className="rounded-md border border-sand/20 bg-navy p-6 sm:p-8">
              <p className="text-lg font-semibold">{plan.name}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold sm:text-5xl">{plan.price}</span>
                <span className="text-white/65">{plan.period}</span>
              </p>
              <p className="mt-2 text-white/75">{plan.unit}</p>
              <span className="mt-4 inline-block rounded-md bg-sand/20 px-3 py-1 text-xs font-semibold tracking-wide text-sand">{plan.badge}</span>
            </div>

            <div className="px-3 pt-8 pb-3 sm:px-5">
              <h3 className="font-display text-lg font-bold">{plan.heading}</h3>
              <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
                {plan.groups.map((g) => (
                  <div key={g.title}>
                    <p className="border-b border-white/15 pb-2 font-dot text-sm font-black tracking-[0.16em] text-sand uppercase">{g.title}</p>
                    <ul className="mt-4 space-y-3">
                      {g.items.map((f, i) => (
                        <motion.li
                          key={f} className="flex items-start gap-3 text-[15px] leading-6 text-white/85"
                          initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md bg-sand text-night"><Check className="size-3.5" strokeWidth={3} aria-hidden="true" /></span>
                          {f}
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <WhatsAppButton label="Get Started on WhatsApp" variant="whatsapp" className="w-full" />
                <p className="mt-4 text-center text-sm text-white/65">
                  {plan.note.split('Contact us')[0]}
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-sand underline underline-offset-4">Contact us</a>
                  {plan.note.split('Contact us')[1]}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
