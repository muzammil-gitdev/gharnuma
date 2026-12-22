import { SOCIAL_LINKS } from '../config/site'
import { navLinks } from '../data/nav'
import Logo from './Logo'
import WhatsAppButton from './WhatsAppButton'

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-night pt-16 text-white pb-28 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Logo light className="h-14" />
            <p className="mt-4 font-display font-bold">Har Ghar Apna Ghar.</p>
            <p className="mt-2 max-w-sm text-sm leading-6 text-white/60">Airbnb co-hosting and customer support for hosts, with guest inquiries, booking management and dedicated human assistance around the clock.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-1 text-sm">
              {navLinks.map((l) => <li key={l.href}><a href={l.href} className="inline-block py-1.5 text-white/60 hover:text-white">{l.label}</a></li>)}
            </ul>
          </nav>
          <div>
            <WhatsAppButton label="Chat on WhatsApp" className="!bg-paper !text-ink" />
            {SOCIAL_LINKS.length > 0 && (
              <ul className="mt-5 flex gap-4 text-sm">
                {SOCIAL_LINKS.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}
              </ul>
            )}
          </div>
        </div>
        <div className="mt-12 space-y-2 border-t border-white/15 pt-6 text-xs leading-5 text-white/60">
          <p>GharNuma is an independent co-hosting service and is not officially affiliated with, endorsed by or sponsored by Airbnb.</p>
          <p>© {new Date().getFullYear()} GharNuma. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
