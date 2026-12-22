import { motion } from 'framer-motion'
import { FileSignature, Headset, MessagesSquare, UserPlus } from 'lucide-react'
import Dunes from './Dunes'
import Orbits from './Orbits'
import SectionHeading from './SectionHeading'
import WhatsAppButton from './WhatsAppButton'

const steps = [
  { icon: FileSignature, title: 'Sign the Contract', text: ['We discuss your hosting requirements, explain our services and sign a service agreement outlining our responsibilities.'] },
  { icon: UserPlus, title: 'Invite Us as a Co-Host', text: ["Invite GharNuma to your Airbnb listing using Airbnb's built-in co-hosting feature.", 'Grant us only the permissions necessary to manage guest communication and bookings under the agreed service arrangement.', 'There is no need to share your Airbnb account password.'] },
  { icon: MessagesSquare, title: 'We Manage Your Inbox and Bookings', text: ['Our dedicated customer support team monitors your Airbnb inbox, responds to customer inquiries and assists with booking management around the clock.'] },
  { icon: Headset, title: 'We Assist Your Guests', text: ['Our team helps guests with their questions and provides phone assistance when appropriate. Any issues requiring your personal attention are escalated directly to you.'] },
]

export default function HowWeWork() {
  return (
    <section id="how-we-work" className="grain relative overflow-hidden pt-20 sm:pt-28">
      <Orbits className="absolute -top-72 -left-72 size-[50rem] text-ink/10" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading label="HOW WE WORK" title="Four Simple Steps to Stress-Free Hosting.">
          <p>Getting started with GharNuma is simple. We take care of everyday guest communication while you retain control of your Airbnb property.</p>
        </SectionHeading>

        <ol className="mt-14 grid lg:grid-cols-4 lg:gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title} className="relative pb-10 pl-20 last:pb-0 lg:pb-0 lg:pl-0"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
            >
              {i < steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-14 bottom-0 left-7 border-l-2 border-dashed border-ink/30 lg:top-7 lg:-right-8 lg:bottom-auto lg:left-14 lg:border-t-2 lg:border-l-0" />
              )}
              <motion.span whileHover={{ scale: 1.12, rotate: -6 }} className="absolute left-0 grid size-14 place-items-center rounded-full border border-ink bg-paper text-ink lg:static">
                <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
              </motion.span>
              <p className="font-dot text-base font-black text-rust lg:mt-6">Step {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-1 text-xl leading-snug font-bold">{title}</h3>
              <div className="mt-3 space-y-2 text-sm leading-6 text-muted">{text.map((t) => <p key={t}>{t}</p>)}</div>
            </motion.li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-start gap-6 border-t border-ink/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-2xl font-bold tracking-tight">Your property. Your rules. Our dedicated support.</p>
          <WhatsAppButton label="Get Started Today" className="w-full sm:w-auto" />
        </div>
      </div>
      <div className="mt-16"><Dunes className="text-paper" /></div>
    </section>
  )
}
