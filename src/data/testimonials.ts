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
}

export const testimonials: Testimonial[] = [
  {
    id: 'ayesha', name: 'Ayesha K.', location: 'Lahore', photo: ayesha, approved: true,
    quote: 'Pehle raat ko bhi baar baar phone check karna parta tha. Ab guests ko time pe reply mil jata hai aur weekend ki bookings bhi pehle se kaafi behtar ho gayi hain.',
  },
  {
    id: 'daniel', name: 'Daniel R.', location: 'Dubai', photo: daniel, approved: true,
    quote: 'Meri 3 properties hain aur sab manage karna kaafi mushkil ho raha tha. Ab GharNuma ki team 24/7 guests ko handle karti hai aur meri instructions ka bhi poora khayal rakhti hai 🙂',
  },
  {
    id: 'omar', name: 'Omar S.', location: 'Islamabad', photo: omar, approved: true,
    quote: 'Guests bhi communication se kaafi khush hain. Pehle sara time messages ka reply dene mein lag jata tha, ab property ko improve karne pe focus kar sakta hun.',
  },
]

export const visibleTestimonials = testimonials.filter((t) => t.approved)
