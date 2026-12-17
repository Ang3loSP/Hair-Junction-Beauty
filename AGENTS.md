# AGENTS.md — Hair Junction & Beauty Website

## Response etiquette
- Always start every response with the user's name, Angelo

## Commit rules
- Never commit changes or create PRs without the Angelo's explicit permission.

## Stack & Commands
- Framework: React 19 + TypeScript (strict) + Vite + Tailwind CSS v4.
- Package manager: `npm` (`npm run dev`, `npm run build`, `npm run lint`).
- Deployment target: Cloudflare Pages static output (`dist/`). Do NOT add SSR backends, databases, or paid third-party APIs.

## Business Ground Truth (Never Hallucinate)
- Name: Hair Junction & Beauty (Est. 2009)
- Address: Shop 13, Springsgate Shopping Centre, Cnr. Paul Kruger Rd & Connaught Ave, Geduld, Springs, 1559
- Landline: 011 362 3302 (`+27113623302`)
- Facebook: https://www.facebook.com/HairJunctionAndBeauty/
- Hours: Mon–Thu 08:30–17:30 | Fri 08:30–18:00 | Sat 08:00–16:00 | Sun Closed
- Exact 15 Services (do not add or rename without approval): Hairdresser, Fringe trim, Curly hair, Hair colouring, Hair extensions, Hairstyling, Manicure, Pedicure, Updos, Blow Waves, Hair Cuts, Highlights, Perms, Sweet Treatments, Treatments.

## Engineering & UI Guardrails
- Keep every component under 180 lines; keep all business copy/data inside `src/data/`.
- Enforce WCAG AA contrast (min 4.5:1), semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), keyboard-accessible modal focus traps, and `alt` attributes on every `<img>`.
- Never embed raw hex codes in JSX when a Tailwind design token exists.
- Zero inline scripts or inline styles in HTML (exception: `application/ld+json` JSON-LD block); all behavior and presentation via CSS/TS modules.
- Verify `npm run build` exits with 0 TypeScript or bundling errors after every task.

hair-junction-website/
├── AGENTS.md                     # Global rules for agy, opencode & kilocode
├──TheHairJunction&Beauty.png     # This can be moved to the appropriate place.
├──hair_junction_beauty_website_mockup.html   # Website Mockup that we are going to be recreating.
├── .agents/
│   └── skills/
│       ├── salon-brand/SKILL.md  # Colors, Est. 2009 crest rules, typography, tone
│       └── local-seo/SKILL.md    # JSON-LD HairSalon schema, Springsgate geo tags
├── public/
│   ├── logo-crest.png            # Official circular black/white EST. 2009 logo
│   ├── favicon.ico               # Generated from crest
│   ├── og-cover.jpg              # 1200x630 WhatsApp/Facebook share card
│   └── images/gallery/           # Optimized WebP salon & hair photos
├── src/
│   ├── data/
│   │   ├── salon.ts              # Address, hours, phone, Facebook URL, coordinates
│   │   └── services.ts           # Exact 15 services, categories, durations, price flags
│   ├── components/
│   │   ├── Navbar.tsx            # Sticky header + live SAST Open/Closed badge
│   │   ├── Hero.tsx              # Est. 2009 trust badge, 4.3★ Google proof, primary CTAs
│   │   ├── ServiceMenu.tsx       # Category tabs + live search across all 15 services
│   │   ├── Gallery.tsx           # WebP lightbox + Facebook (@HairJunctionAndBeauty) CTA
│   │   ├── LocationHours.tsx     # Springsgate map, Mon–Sun hours, wheelchair/NFC badges
│   │   └── BookingModal.tsx      # Service pre-select + WhatsApp message builder
│   └── App.tsx
└── index.html                    # Semantic meta tags + LocalBusiness JSON-LD