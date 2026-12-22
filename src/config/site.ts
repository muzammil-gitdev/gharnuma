export const WHATSAPP_NUMBER: string = import.meta.env.VITE_WHATSAPP_NUMBER || 'WHATSAPP_NUMBER'

export const WHATSAPP_MESSAGE =
  "Hello GharNuma Team! I'm interested in your Airbnb co-hosting and customer support services. I'd like to discuss how you can help manage my Airbnb property."

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

/** Add real profiles here; icons stay hidden while this is empty. */
export const SOCIAL_LINKS: { label: 'Instagram' | 'Facebook' | 'LinkedIn'; href: string }[] = []
