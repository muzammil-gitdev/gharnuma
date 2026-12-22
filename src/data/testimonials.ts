import ayesha from '../assets/people/ayesha.webp'
import daniel from '../assets/people/daniel.webp'
import omar from '../assets/people/omar.webp'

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
  /** Mock content shown with a "Sample review" badge. Remove once real reviews are in. */
  sample?: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: 'sample-1', name: 'Ayesha K.', location: 'Lahore', status: 'Superhost', rating: 5,
    photo: ayesha, approved: true, sample: true,
    quote: 'I used to dread checking my phone at night. Now every inquiry gets a friendly reply within minutes, and my weekend bookings have clearly picked up.',
  },
  {
    id: 'sample-2', name: 'Daniel R.', location: 'Dubai', status: 'Airbnb Host', rating: 4.9,
    photo: daniel, approved: true, sample: true,
    quote: 'Managing three listings across time zones was exhausting. The GharNuma team handles guest questions around the clock and always follows my house rules.',
  },
  {
    id: 'sample-3', name: 'Omar S.', location: 'Islamabad', status: 'Airbnb Host', rating: 5,
    photo: omar, approved: true, sample: true,
    quote: 'Guests keep mentioning how quick and polite the communication is. I finally have time to focus on improving the property instead of living in my inbox.',
  },
]

export const visibleTestimonials = testimonials.filter((t) => t.approved)
