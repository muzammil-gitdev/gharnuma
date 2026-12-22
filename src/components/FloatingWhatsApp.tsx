import { useEffect, useState } from 'react'
import { whatsappUrl } from '../config/site'
import WhatsAppIcon from './WhatsAppIcon'

export default function FloatingWhatsApp() {
  // Appears once the hero's own WhatsApp button has scrolled away, so it never covers it.
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with GharNuma on WhatsApp"
      className={`${show ? '' : 'invisible opacity-0'} fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full bg-whatsapp text-ink ring-4 ring-paper/80 transition hover:scale-105 sm:right-6 sm:bottom-6`}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  )
}
