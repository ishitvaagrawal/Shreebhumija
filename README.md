# Shreebhumija

Production B2B single-page website for **Shreebhumija** — dealing in **organic cotton** and helping farmers grow on-farm to connect with suitable B2B marketplaces, alongside **ashwagandha**, **khas khas (poppy seeds)**, **turmeric**, **forest produce**, and **psyllium**.

## Features

- **Theme & Reusable Components:** Built with **Nuxt 3**, **Vue 3**, and **Tailwind CSS** using a fixed brand palette (`forest-green`, `field-green`, `harvest-cream`, `turban-crimson`, `surface`) and reusable UI primitives (`BaseSection`, `SectionHeading`, `BaseButton`, `BaseCard`).
- **Organic Commodities Catalog:** Filterable showcase for Organic Cotton, Ashwagandha, Khas Khas, Turmeric, Forest Produce, and Psyllium, plus a custom crop enquiry CTA that pre-fills the quote form.
- **Global Trade Footprint:** Interactive trade-corridor map covering **India**, **Tanzania**, **East Africa**, and expanding corridors in **West Africa**.
- **SEO Ready:** Meta tags, OpenGraph/Twitter tags, and JSON-LD `Organization` structured data in `nuxt.config.ts`.
- **B2B Email Quote API:** Server route `POST /api/contact` (`server/api/contact.post.ts`) with validation, honeypot spam protection, and SMTP email delivery via `nodemailer`.
- **3D & Scroll Motion:** Lightweight CSS 3D card hover tilts (`useTilt3D`) and scroll-reveal animations (`useScrollReveal`) respecting `prefers-reduced-motion`.
- **Standalone Shareable Preview:** Self-contained `shreebhumija-preview.html` with embedded transparent logo and crop images for local `file://` viewing.

## Project Structure

- `app.vue` — Root single-page layout
- `data/siteContent.ts` — Centralized company info, copy, locations, and product catalog
- `components/ui/` — Reusable themed UI primitives
- `components/sections/` — Page sections (`AppHeader`, `HeroSection`, `ValueChainSection`, `WhyChooseSection`, `ProductsSection`, `PresenceSection`, `ContactSection`, `AppFooter`)
- `components/products/` — `ProductCard.vue`
- `composables/` — `useTilt3D.ts`, `useScrollReveal.ts`
- `server/api/contact.post.ts` — B2B quote email endpoint
- `server/middleware/security-headers.ts` — Production security headers
- `public/images/` — Transparent PNG logo (`logo.png`) and free-use crop photos (`crops/`)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev
```

## Production Build & Cloudflare Pages Hosting

1. Copy `.env.example` to `.env` and fill in your Resend API credentials:
   ```bash
   cp .env.example .env
   ```
   - `NUXT_RESEND_API_KEY` — Resend API key from [resend.com](https://resend.com/)
   - `NUXT_CONTACT_FROM_EMAIL` — Verified sender on your domain (e.g. `noreply@shreebhumija.com`)
   - `NUXT_CONTACT_TO_EMAIL` — Destination inbox for B2B quote enquiries (e.g. `contact@shreebhumija.com`)
2. Typecheck and build (outputs to `dist/` via the `cloudflare_pages` Nitro preset):
   ```bash
   npm run typecheck
   npm run build
   ```
