import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/nav'
import Logo from './Logo'
import WhatsAppButton from './WhatsAppButton'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll only after the menu has finished closing; its collapse would otherwise cancel the scroll.
  const target = useRef<string | null>(null)
  const scrollToTarget = () => {
    if (!target.current) return
    document.querySelector(target.current)?.scrollIntoView()
    history.pushState(null, '', target.current)
    target.current = null
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }} className={`fixed inset-x-0 top-0 z-50 text-white transition-[padding] duration-500 ${scrolled ? 'px-3 pt-3 sm:px-6' : 'px-0 pt-0'}`}>
      <div className={`mx-auto transition-all duration-500 ${scrolled || open ? 'max-w-6xl rounded-2xl border border-white/10 bg-night/80 shadow-xl shadow-black/30 backdrop-blur-md' : 'max-w-[90rem] border border-transparent bg-transparent'}`}>
      <nav aria-label="Main" className="flex h-16 items-center justify-between px-5 sm:px-8">
        <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#home" aria-label="GharNuma home" onClick={() => setOpen(false)}><Logo light className="h-9 sm:h-10" /></motion.a>
        <ul className="hidden gap-10 text-xs font-semibold tracking-[0.2em] text-white/75 uppercase lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} className="py-2 transition hover:text-sand">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><WhatsAppButton label="Get Started" variant="whatsapp" className="!min-h-11 !rounded-none !px-6 !py-2 text-xs uppercase tracking-wider" /></div>
          <button
            type="button" className="grid size-11 place-items-center rounded-full lg:hidden"
            aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <AnimatePresence onExitComplete={scrollToTarget}>
        {open && (
          <motion.div
            id="mobile-menu" className="overflow-hidden border-t border-white/10 lg:hidden"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
          >
            <ul className="px-5 py-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); target.current = l.href; setOpen(false) }} className="block py-3 text-sm font-semibold tracking-[0.2em] uppercase text-white/85 hover:text-sand">{l.label}</a>
                </li>
              ))}
              <li className="py-3 sm:hidden"><WhatsAppButton label="Get Started" variant="whatsapp" className="w-full !rounded-none uppercase" /></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </motion.header>
  )
}
