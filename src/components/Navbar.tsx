import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/nav'
import Logo from './Logo'
import WhatsAppButton from './WhatsAppButton'

export default function Navbar() {
  const [open, setOpen] = useState(false)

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
    <motion.header initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }} className="sticky top-0 z-50 border-b border-ink/8 bg-paper/92 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8">
        <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} href="#home" aria-label="GharNuma home" onClick={() => setOpen(false)}><Logo /></motion.a>
        <ul className="hidden gap-8 text-sm font-medium text-muted lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}><a href={l.href} className="py-2 transition hover:text-navy">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block"><WhatsAppButton label="Get Started" className="!min-h-11 !px-5 !py-2" /></div>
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
            id="mobile-menu" className="overflow-hidden border-t border-ink/8 lg:hidden"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
          >
            <ul className="px-5 py-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => { e.preventDefault(); target.current = l.href; setOpen(false) }} className="block py-3 text-base font-medium">{l.label}</a>
                </li>
              ))}
              <li className="py-3 sm:hidden"><WhatsAppButton label="Get Started" className="w-full" /></li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
