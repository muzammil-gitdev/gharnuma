import { motion } from 'framer-motion'
import { CalendarCheck, Clock3, PhoneCall, Zap } from 'lucide-react'
import workspace from '../assets/photos/workspace.webp'
import Orbits from './Orbits'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import WhatsAppButton from './WhatsAppButton'

const services = [
  { icon: Clock3, title: '24/7 Customer Support', text: 'Our dedicated team monitors your Airbnb inbox around the clock, including nights, weekends and holidays.' },
  { icon: Zap, title: 'Fast Guest Responses', text: 'We aim to respond to guest inquiries within two minutes, helping reduce the risk of losing potential booking opportunities.' },
  { icon: CalendarCheck, title: 'Booking Management', text: 'We assist with reservation requests, booking inquiries and guest follow-ups according to your approved instructions.' },
  { icon: PhoneCall, title: 'Guest Phone Assistance', text: 'Our team provides phone assistance when appropriate to help guests resolve their queries and receive timely guidance.' },
]

const stats = [
  { value: '24/7', text: 'Customer support coverage.' },
  { value: '2 Minutes', text: 'Target first-response time.' },
  { value: '90%', text: "Airbnb's Superhost response-rate criterion." },
]

const link = 'font-medium text-sand underline underline-offset-4'

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="relative overflow-hidden bg-night py-20 text-white sm:py-28">
      <Orbits className="absolute -top-40 -right-56 size-[46rem] text-white/12" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading dark label="WHAT WE DO" title="We Handle Your Guests. You Focus on Your Business.">
          <p>Managing an Airbnb property shouldn't require you to stay available around the clock.</p>
          <p>At GharNuma, we help Airbnb hosts manage their guest communication and bookings through a dedicated customer support team that operates 24/7.</p>
          <p>From answering booking inquiries to assisting guests with their questions, our team ensures that your guests receive timely and professional assistance.</p>
        </SectionHeading>

        <Reveal className="mt-14">
          <figure className="relative overflow-hidden rounded-sm">
            <motion.img src={workspace} alt="A GharNuma support team member on a headset replying to guest messages" loading="lazy" className="aspect-[16/9] w-full object-cover sm:aspect-[21/9]" whileHover={{ scale: 1.04 }} transition={{ duration: 0.8, ease: "easeOut" }} />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-5 font-dot text-sm font-bold tracking-[0.18em] text-white sm:bottom-6 sm:left-8">REAL PEOPLE. REAL REPLIES. ALL NIGHT LONG.</figcaption>
          </figure>
        </Reveal>

        <ul className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.1}>
                <motion.article whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="border-t border-white/25 pt-6 transition-colors hover:border-sand">
                  <motion.span whileHover={{ rotate: 12, scale: 1.15 }} className="inline-block"><Icon className="size-7 text-sand" strokeWidth={1.4} aria-hidden="true" /></motion.span>
                  <h3 className="mt-8 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{text}</p>
                </motion.article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-16 border-y border-white/20 py-10">
          <dl className="grid gap-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.value} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-sm text-white/65">{s.text}</dt>
                <dd className="font-dot text-5xl font-black sm:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 border-t border-white/15 pt-5 text-sm leading-6 text-white/65">
            Timely responses can help encourage reservations and support listing visibility. Read Airbnb's guidance on{' '}
            <a className={link} href="https://www.airbnb.com/help/article/430" target="_blank" rel="noopener noreferrer">response rate and response time</a>{' '}
            and its <a className={link} href="https://www.airbnb.com/help/article/829" target="_blank" rel="noopener noreferrer">Superhost requirements</a>. The 90% figure is Airbnb's criterion, not a GharNuma result.
          </p>
        </Reveal>

        <div className="mt-10 flex justify-center">
          <WhatsAppButton label="Let Us Manage Your Guest Support" className="w-full !bg-paper !text-ink hover:!bg-sand sm:w-auto" />
        </div>
      </div>
    </section>
  )
}
