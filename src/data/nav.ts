import { visibleTestimonials } from './testimonials'

export const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#what-we-do', label: 'What We Do' },
  { href: '#how-we-work', label: 'How We Work' },
  { href: '#pricing', label: 'Pricing' },
  ...(visibleTestimonials.length ? [{ href: '#testimonials', label: 'Testimonials' }] : []),
]
