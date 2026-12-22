import { motion } from 'framer-motion'
import { CalendarCheck, CheckCheck, Clock3, Headset, Timer } from 'lucide-react'
import livingRoom from '../assets/photos/living.webp'
import WhatsAppButton from './WhatsAppButton'

const trust = [
  { icon: Clock3, text: '24/7 Customer Support' },
  { icon: Timer, text: '2-Minute Response Target' },
  { icon: Headset, text: 'Dedicated Human Support' },
]

const card = 'rounded-sm border border-white/20 bg-paper/95 p-3.5 text-[13px] leading-5 text-ink shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]'

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden bg-night text-white">
      <motion.img
        src={livingRoom} alt="A sunlit, welcoming living room in a well-hosted apartment"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
        initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: 'easeOut' }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night/90 via-navy/75 to-night/25 lg:via-navy/60 lg:to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-night/60 to-transparent" />

      <div className="mx-auto grid w-full max-w-[90rem] items-center gap-10 px-5 py-14 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="font-dot text-sm font-black tracking-[0.18em] text-sand">YOUR DEDICATED AIRBNB CO-HOSTING PARTNER</p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.02] font-extrabold tracking-[-0.035em] uppercase sm:text-6xl xl:text-[4.5rem]">
            Stop Missing Bookings. Start Hosting Smarter.
          </h1>
          <div className="mt-6 max-w-2xl space-y-3 leading-7 text-white/80">
            <p className="text-lg font-medium text-white">
              Are you tired of constantly managing your Airbnb bookings? Have you ever missed a potential booking because you couldn't respond to a customer's inquiry on time?
            </p>
            <p>GharNuma takes care of your guest inquiries, booking management and customer support around the clock, so you can focus on growing your hosting business.</p>
            <p>Our dedicated customer support team aims to respond to guest inquiries within two minutes, 24 hours a day, seven days a week.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton label="Let's Talk on WhatsApp" variant="whatsapp" />
            <a href="#how-we-work" className="inline-flex min-h-12 items-center justify-center rounded-sm border border-white/40 px-6 text-[15px] font-semibold text-white transition hover:bg-white/10">
              How It Works
            </a>
          </div>
          <ul className="mt-9 flex flex-col gap-3 border-t border-white/20 pt-6 text-sm font-medium sm:flex-row sm:flex-wrap sm:gap-x-8">
            {trust.map(({ icon: Icon, text }) => (
              <motion.li key={text} whileHover={{ x: 4 }} className="flex items-center gap-2"><Icon className="size-4 text-sand" aria-hidden="true" />{text}</motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="grid gap-3 sm:grid-cols-2 lg:ml-auto lg:max-w-md lg:grid-cols-1">
          <motion.div whileHover={{ scale: 1.04, rotate: -1 }} className={`${card} animate-float`}>
            <p className="font-semibold text-muted">New guest inquiry</p>
            <p className="mt-1">“Hi! Is your apartment available this weekend?”</p>
          </motion.div>
          <div className={`${card} animate-float [animation-delay:-2.3s] !border-sand/30 !bg-navy !text-white`}>
            <p className="font-semibold text-sand">GharNuma support</p>
            <p className="mt-1">“Hello! We'd be happy to assist you with your reservation.”</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-white/75"><CheckCheck className="size-3.5" aria-hidden="true" />Response sent</p>
          </div>
          <div className={`${card} flex items-center gap-3`}>
            <span className="grid size-9 place-items-center rounded-full bg-bone text-navy"><CalendarCheck className="size-4.5" aria-hidden="true" /></span>
            <span><strong className="block">Booking confirmed</strong><span className="text-muted">Friday to Sunday</span></span>
          </div>
          <div className={`${card} flex items-center gap-2 font-semibold`}>
            <span className="size-2 rounded-full bg-whatsapp" />Support online
          </div>
          <p className="text-xs text-white/70 sm:col-span-2 lg:col-span-1">Illustrative example, not a real conversation or performance record.</p>
        </motion.div>
      </div>
    </section>
  )
}
