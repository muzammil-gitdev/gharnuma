import { motion } from 'framer-motion'
import welcome from '../assets/photos/welcome.webp'
import Dunes from './Dunes'
import Reveal from './Reveal'
import WhatsAppButton from './WhatsAppButton'

export default function GetStarted() {
  return (
    <section id="get-started" className="bg-night text-white">
      <div className="relative h-72 overflow-hidden bg-paper sm:h-[30rem]">
        <motion.img src={welcome} alt="A warm entryway welcoming guests, with fresh flowers, towels and a candle" loading="lazy" className="absolute inset-0 size-full object-cover object-[center_45%]" initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} whileHover={{ scale: 1.04 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeOut" }} />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-night/50" />
        <div className="absolute inset-x-0 bottom-0"><Dunes /></div>
      </div>
      <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 pt-14 pb-24 sm:px-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="font-dot text-sm font-black tracking-[0.22em] text-sand">LET'S GET STARTED</p>
          <h2 className="mt-5 text-4xl leading-[1.05] font-light uppercase sm:text-6xl">Ready to Make <strong className="block font-extrabold">Hosting Effortless?</strong></h2>
        </div>
        <div>
          <div className="space-y-3 leading-7 text-white/70">
            <p>Whether you manage one Airbnb property or multiple listings, GharNuma is here to help.</p>
            <p>Drop us a message on WhatsApp, and let's discuss your hosting requirements, our services and how we can work together.</p>
          </div>
          <WhatsAppButton label="Let's Talk on WhatsApp" variant="whatsapp" className="mt-8 w-full sm:w-auto sm:px-10" />
          <p className="font-dot mt-5 text-base font-bold text-white/80">24/7 support. Faster responses. Less stress.</p>
        </div>
      </Reveal>
    </section>
  )
}
