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

## Production Build & Hosting

1. Copy `.env.example` to `.env` and fill in your SMTP credentials:
   ```bash
   cp .env.example .env
   ```
   - `NUXT_SMTP_HOST` — SMTP server hostname (e.g. `smtp.gmail.com`)
   - `NUXT_SMTP_PORT` — SMTP port (`465` for SSL or `587` for STARTTLS)
   - `NUXT_SMTP_SECURE` — `true` for port `465`, `false` for port `587`
   - `NUXT_SMTP_USER` — Authenticated sender email address
   - `NUXT_SMTP_PASS` — SMTP password or provider App Password
   - `NUXT_SMTP_FROM` — Sender display name and email (e.g. `"Shreebhumija Website <sender@example.com>"`)
   - `NUXT_CONTACT_TO_EMAIL` — Destination inbox for B2B quote enquiries
2. Typecheck and build:
   ```bash
   npm run typecheck
   npm run build
   ```
3. Start the production Nitro server:
   ```bash
   node .output/server/index.mjs
   ```
