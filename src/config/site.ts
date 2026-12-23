/**
 * ===== SITE DETAILS: edit everything contact-related here =====
 * Every WhatsApp button and link on the site uses these values.
 */

/** Digits only, with country code, no "+" or spaces (e.g. 923444344448). */
export const WHATSAPP_NUMBER = "923349446903";

/** The pre-filled message guests send when they tap a WhatsApp button. */
export const WHATSAPP_MESSAGE =
  "Hello GharNuma Team! I'm interested in your Airbnb co-hosting and customer support services. I'd like to discuss how you can help manage my Airbnb property.";

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, "")}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/** Add real profiles here; icons stay hidden while this is empty. */
export const SOCIAL_LINKS: {
  label: "Instagram" | "Facebook" | "LinkedIn";
  href: string;
}[] = [];
