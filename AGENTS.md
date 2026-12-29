# AGENTS.md — Velour Hair & Beauty (Concept Demo)

## Response etiquette
- Always start every response with the user's name, Angelo

## Commit rules
- Never commit changes or create PRs without the Angelo's explicit permission.

## Stack & Commands
- Framework: React 19 + TypeScript (strict) + Vite + Tailwind CSS v4.
- Package manager: `npm` (`npm run dev`, `npm run build`, `npm run lint`).
- Deployment target: Cloudflare Pages static output (`dist/`). Do NOT add SSR backends, databases, or paid third-party APIs.

## Demo Brand Identity
- Name: Velour Hair & Beauty
- Short/Wordmark: Velour
- Tagline: Modern Hair, Nails & Beauty Studio
- Address: 123 Example Street, Johannesburg (Demo Location)
- Phone: +27 (0)00 000 0000 (`tel:+27000000000`)
- Email: hello@velourstudio-demo.co.za
- Social: `@velourstudio.demo` (`#`)
- Hours: Mon–Thu 08:30–17:30 | Fri 08:30–18:00 | Sat 08:00–16:00 | Sun Closed
- Exact 15 Services (do not add or rename without approval): Hairdresser, Fringe trim, Curly hair, Hair colouring, Hair extensions, Hairstyling, Manicure, Pedicure, Updos, Blow Waves, Hair Cuts, Highlights, Perms, Sweet Treatments, Treatments.

## Engineering & UI Guardrails
- Keep every component under 180 lines; keep all business copy/data inside `src/data/`.
- Enforce WCAG AA contrast (min 4.5:1), semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), keyboard-accessible modal focus traps, and `alt` attributes on every `<img>`.
- Never embed raw hex codes in JSX when a Tailwind design token exists.
- Zero inline scripts or inline styles in HTML (exception: `application/ld+json` JSON-LD block); all behavior and presentation via CSS/TS modules.
- Verify `npm run build` exits with 0 TypeScript or bundling errors after every task.

velour-hair-beauty-demo/
├── AGENTS.md                     # Global rules for coding agents
├── public/
│   ├── _headers                  # Cloudflare Pages security headers
│   ├── favicon.svg               # Inline Velour monogram icon
│   └── icons.svg
├── src/
│   ├── data/
│   │   ├── salon.ts              # Demo address, hours, phone, email, social handle
│   │   ├── services.ts           # Exact 15 services & categories
│   │   ├── gallery.ts            # Stock gallery items
│   │   └── reviews.ts            # Demo client testimonials
│   ├── components/
│   │   ├── Navbar.tsx            # Sticky header + live SAST Open/Closed badge
│   │   ├── Hero.tsx              # Demo badge, tagline, primary CTAs
│   │   ├── ServiceMenu.tsx       # Category tabs + live search across all 15 services
│   │   ├── Gallery.tsx           # Lightbox + @velourstudio.demo CTA
│   │   ├── Reviews.tsx           # Client testimonials
│   │   ├── InlineBooking.tsx     # Inline demo booking request builder
│   │   ├── LocationFooter.tsx    # Demo location, hours, map, Concept Demo disclosure
│   │   ├── LogoCrest.tsx         # Crisp inline SVG Velour monogram
│   │   ├── BookingModal.tsx      # Service pre-select + demo notice on submit
│   │   └── Toast.tsx             # Accessible toast notification
│   └── App.tsx
└── index.html                    # Semantic meta tags + HairSalon JSON-LD
