import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import heroImage from '../assets/photos/hero.webp'

const stats = [
  { value: '24/7', label: 'Guest support' },
  { value: '2 min', label: 'Response target' },
  { value: '100%', label: 'Human team' },
]

export default function Hero() {
  return (
    <section id="home" className="relative isolate min-h-svh overflow-hidden bg-night text-white">
      <motion.img
        src={heroImage} alt="A wall of beautiful Airbnb properties, from mountain homes to city apartments"
        className="absolute inset-0 -z-20 size-full object-cover object-center"
        initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: 'easeOut' }}
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-night/60 via-night/20 to-night/70" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night/80 via-night/30 to-transparent" />

      <div className="relative mx-auto flex min-h-svh w-full max-w-[90rem] flex-col justify-between px-5 pt-28 pb-8 sm:px-10 sm:pt-36">
        <motion.div className="my-auto py-10" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <h1 className="max-w-4xl text-[2rem] leading-[1.05] font-extrabold tracking-[0.01em] uppercase sm:text-5xl xl:text-[4.25rem]">
            Your Dedicated <span className="text-sand">24/7 Airbnb</span> Guest Support Team.
          </h1>
          <p className="mt-5 text-xl font-medium text-sand sm:text-2xl">Never Miss a Guest Message Again.</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href="#how-we-work" className="group flex items-center gap-4 text-sm font-semibold tracking-[0.2em] uppercase">
              <span className="grid size-14 place-items-center rounded-md border border-white/70 transition group-hover:bg-white group-hover:text-night">
                <ArrowDown className="size-5 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
              </span>
              How it works
            </a>
          </div>
        </motion.div>

        <div className="mt-16 grid items-end gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div aria-hidden="true" className="hidden lg:block" />

          <motion.dl
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-between gap-8 sm:gap-16"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <dd className="text-3xl font-semibold sm:text-4xl">{s.value}</dd>
                <dt className="mt-1 text-sm text-white/65">{s.label}</dt>
              </div>
            ))}
          </motion.dl>

          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
            className="rounded-md border-l-2 border-sand bg-night/55 p-5 backdrop-blur-sm lg:ml-auto lg:max-w-xs"
          >
            <p className="text-sm font-bold tracking-wider uppercase">GharNuma</p>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Your dedicated Airbnb co-hosting partner. We handle guest inquiries and bookings around the clock, so you can focus on growing your business.
            </p>
          </motion.div>
        </div>
      </div>

      <div aria-hidden="true" className="absolute top-1/2 right-6 hidden -translate-y-1/2 flex-col items-center gap-3 text-xs tracking-widest text-white/70 xl:flex">
        <span>01</span>
        <span className="h-32 w-px bg-white/30"><span className="block h-1/4 w-px bg-sand" /></span>
        <span>04</span>
      </div>
    </section>
  )
}
