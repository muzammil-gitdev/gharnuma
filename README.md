# GharNuma landing page

    npm install
    cp .env.example .env   # set VITE_WHATSAPP_NUMBER
    npm run dev            # or: npm run build

## Before going live
- Set `VITE_WHATSAPP_NUMBER` (digits with country code). Until then every WhatsApp button points to a placeholder.
- Add approved reviews in `src/data/testimonials.ts`. With none approved, production hides the section and its nav link.
- Add social links and, ideally, your own property photo in `src/config/site.ts`.
