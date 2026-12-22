export interface Testimonial {
  id: string
  name: string
  location: string
  quote: string
  /** Only set when verified on the host's profile. */
  status?: 'Airbnb Host' | 'Superhost'
  rating?: number
  photo?: string
  profileUrl?: string
  /** true only once the host has approved publishing this review. */
  approved: boolean
}

const placeholder = (n: number): Testimonial => ({
  id: `placeholder-${n}`,
  name: `Placeholder host ${n}`,
  location: 'Property location',
  quote: 'Placeholder text. A real, approved review from a GharNuma client will appear here.',
  approved: false,
})

export const testimonials: Testimonial[] = [placeholder(1), placeholder(2), placeholder(3)]

const showPlaceholders = import.meta.env.DEV || import.meta.env.VITE_SHOW_PLACEHOLDERS === 'true'

export const visibleTestimonials = testimonials.filter((t) => t.approved || showPlaceholders)
