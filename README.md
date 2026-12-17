# Hair Junction & Beauty

Official website for **Hair Junction & Beauty** — a unisex hair & beauty salon established in 2009, located at Shop 13, Springsgate Shopping Centre, Cnr. Paul Kruger Rd & Connaught Ave, Geduld, Springs, 1559, South Africa.

Built with React 19, TypeScript (strict), Vite, and Tailwind CSS v4. Deployed to Cloudflare Pages as static HTML.

---

## Table of Contents

- [Stack & Commands](#stack--commands)
- [Business Ground Truth](#business-ground-truth)
- [Project Structure](#project-structure)
- [Components](#components)
- [Data Layer](#data-layer)
- [Accessibility (WCAG AA)](#accessibility-wcag-aa)
- [Security & Cloudflare Pages](#security--cloudflare-pages)
- [Business Guardrails](#business-guardrails)
- [Known Placeholders](#known-placeholders)
- [License](#license)

---

## Stack & Commands

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19.3.1 | UI framework |
| TypeScript | ~7.0.2 | Static typing (strict) |
| Vite | 8.4.3 | Build tool & dev server |
| Tailwind CSS | 4.3.5 | Utility-first CSS (via `@tailwindcss/vite`) |
| oxlint | 1.97.0 | Linting |

### Available scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # Type-check (tsc -b) + Vite production build -> dist/
npm run lint     # Run oxlint
npm run preview  # Preview production build locally
```

### Prerequisites

- Node.js 18+
- npm

### Install & run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Production output in dist/
npm run lint     # Lint check
```

---

## Business Ground Truth

The following facts are canonical and must not be altered without approval:

| Field | Value |
|-------|-------|
| Name | Hair Junction & Beauty |
| Established | 2009 |
| Address | Shop 13, Springsgate Shopping Centre, Cnr. Paul Kruger Rd & Connaught Ave, Geduld, Springs, 1559 |
| Landline | 011 362 3302 (`+27113623302`) |
| Facebook | https://www.facebook.com/HairJunctionAndBeauty/ |
| Google Rating | 4.3★ (31 reviews) |
| Hours | Mon–Thu 08:30–17:30 \| Fri 08:30–18:00 \| Sat 08:00–16:00 \| Sun Closed |
| Amenities | Wheelchair-accessible entrance & parking, on-site restroom, credit & debit cards, NFC tap-to-pay |

### Exact 15 Services

1. Hairdresser
2. Hair Cuts
3. Fringe trim
4. Blow Waves
5. Hairstyling
6. Updos
7. Hair colouring
8. Highlights
9. Hair extensions
10. Treatments
11. Sweet Treatments
12. Curly hair
13. Perms
14. Manicure
15. Pedicure

Do not add, remove, or rename services without approval.

---

## Project Structure

```
hair-junction-website/
├── AGENTS.md                    # Global rules for all coding agents
├── index.html                   # Entry HTML with meta tags, OG tags, JSON-LD HairSalon schema
├── package.json                 # Dependencies & scripts
├── tsconfig*.json               # TypeScript configuration
├── vite.config.ts               # Vite configuration
├── src/index.css                # Tailwind CSS v4 import + custom design tokens
├── public/
│   ├── _headers                 # Cloudflare Pages security headers
│   ├── favicon.svg
│   ├── icons.svg
│   ├── logo-crest.png           # Enhanced gold-accented high-res logo (served as /logo-crest.png)
│   └── images/gallery/          # (Expected) Optimized WebP salon & hair photos
├── src/
│   ├── App.tsx                  # Root component: layout, booking modal state, toast state
│   ├── main.tsx                 # React 19 createRoot entry point
│   ├── components/
│   │   ├── Navbar.tsx           # Sticky header, SAST Open/Closed badge, mobile menu, brand + Book CTA
│   │   ├── Hero.tsx             # Est. 2009 badge, Google rating, CTAs, hero image card
│   │   ├── ServiceMenu.tsx      # 4 category tabs, live search, 15 service cards, "Book This" pre-select
│   │   ├── Gallery.tsx          # 6-card WebP gallery, lightbox with Escape/backdrop/close
│   │   ├── BookingModal.tsx     # Service pre-select form, WhatsApp message builder, Escape handling
│   │   ├── Reviews.tsx          # 3 client testimonials with star ratings
│   │   ├── InlineBooking.tsx    # Inline WhatsApp booking form with copy-to-clipboard
│   │   ├── LocationFooter.tsx   # Footer: logo, address, hours, map, amenities, copyright
│   │   ├── LogoCrest.tsx        # Reusable logo image with SVG fallback and constrained sizing
│   │   └── Toast.tsx            # Accessible toast notification (aria-live="polite")
│   ├── data/
│   │   ├── salon.ts             # Salon info, hours, amenities, map URLs, whatsappNumber
│   │   ├── services.ts          # 15 services, 4 categories, filter/helpers
│   │   ├── gallery.ts           # 6 gallery items + DEFAULT_HERO_IMG
│   │   └── reviews.ts           # 3 reviews + Google rating constants
│   └── utils/
│       ├── whatsapp.ts          # WhatsApp link builder, message formatter, clipboard copy
│       └── salonHours.ts        # Africa/Johannesburg SAST open/closed status calculator
```

---

## Components

### Navbar (`src/components/Navbar.tsx`)
- Sticky header with backdrop blur and bottom border
- Brand: logo crest + "Hair Junction & Beauty" + "Est. 2009 • Springsgate" (2 lines, `whitespace-nowrap truncate`)
- Desktop nav links: Services (15), Gallery, Reviews, Hours & Location
- Live SAST Open/Closed badge (Africa/Johannesburg timezone)
- "Book Appointment" / "Book" (mobile) CTA button
- Hamburger toggle (`aria-label="Toggle Menu"`) opens mobile menu panel
- Mobile menu fits within 375px (iPhone SE) without overflow

### Hero (`src/components/Hero.tsx`)
- Est. 2009 heritage badge + Google 4.3★ rating + review count
- H1: Hair Junction & Beauty
- Tagline and descriptive paragraph
- Primary CTA: Book via WhatsApp; Secondary: Call landline
- Info grid: Location, Payments (Card & NFC Tap-to-Pay), Today's Hours
- Right-side hero image card with `object-cover`, meaningful `alt`, and `onError` fallback
- Logo crest overlay top-left; map pin anchor bottom-right

### ServiceMenu (`src/components/ServiceMenu.tsx`)
- Section id `services`
- Live search input (`aria-label="Search services"`) filtering by name, description, and category label
- Clear search button (`aria-label="Clear search"`)
- 4 category filter pills: All Services (15), Cuts & Styling, Colour & Extensions, Hair Treatments & Perms, Nails & Beauty
- 15 service cards (3-column grid on lg, 2 on md, 1 on xs)
- Each card: icon, category, badge, name, description, "Book This" button
- Empty state: "No matching services found" with "Show All 15 Services" button
- Generous spacing: `space-y-5 mb-10` between search and pills; `mb-10 sm:mb-12` between pills and grid

### Gallery (`src/components/Gallery.tsx`)
- Section id `gallery`
- 6 cards in responsive grid (1 col xs, 2 sm, 3 lg)
- Each card: image (`object-cover`, meaningful `alt`), tag badge, title, expand button (`aria-label="Expand image"`)
- Lightbox: backdrop click, close button (`aria-label="Close lightbox"`), `Escape` key to close; displays enlarged image + caption + "Book Appointment" button
- Facebook CTA link to `https://www.facebook.com/HairJunctionAndBeauty/`

### BookingModal (`src/components/BookingModal.tsx`)
- Modal dialog (`role="dialog"`, `aria-modal="true"`, `aria-label="Book Your Visit"`)
- Service pre-select from `preselectService` prop (defaults to first service)
- Form fields: Your Name (required), Selected Service (all 15, required), Preferred Date (required), Time Slot
- Live WhatsApp message preview
- Submit: opens WhatsApp URL if `whatsappNumber` is set, otherwise copies message to clipboard
- `Escape` key closes; focus restored to previous element on close
- Close button (`aria-label="Close modal"`); backdrop click closes

### Reviews (`src/components/Reviews.tsx`)
- Section id `reviews`
- Google 4.3★ rating display with 5-star visual
- 3 client testimonials with name, initials avatar, rating stars, source, role

### InlineBooking (`src/components/InlineBooking.tsx`)
- Section id `booking`
- Two-column layout: info panel (landline, policy) + booking form
- Form: Name, Service (all 15), Preferred Day (min = tomorrow), Preferred Time, optional notes
- Live WhatsApp preview with "Copy Text" button and toast notification
- Submit opens WhatsApp or copies to clipboard
- "Call 011 362 3302" tel link

### LocationFooter (`src/components/LocationFooter.tsx`)
- Footer id `location`
- Logo crest + "Est. 2009 Heritage" + address block
- Landline tel link with 📞 emoji
- Amenities & Payments chips
- Trading hours (Monday–Thursday, Friday, Saturday, Sunday Closed)
- Live SAST Open/Closed badge
- Springsgate map iframe with `title` attribute, lazy loading, sandbox
- "Get Directions" link to Google Maps
- Copyright + design credit (Angelo Puza, angelo-puza.co.za)
- `overflow-x-hidden` for mobile safety

### LogoCrest (`src/components/LogoCrest.tsx`)
- Renders `/logo-crest.png` as `` with `alt`, `object-cover block`, `decoding="async"`, `loading="eager"`, `onError` SVG fallback
- Constrained sizing via `!w-11 !h-11 min-w-11 min-h-11 shrink-0` wrapper (never expands or overflows)
- Sizes: sm (8×8), md (11×11), lg (16×16 / sm 20×20), xl (20×20)
- SVG fallback renders the crest inline with `role="img"` and `aria-label`

### Toast (`src/components/Toast.tsx`)
- Accessible toast (`role="status"`, `aria-live="polite"`)
- Auto-dismisses after 4.5 seconds

---

## Data Layer

### `src/data/services.ts`
Defines the 15 canonical services with `id`, `category`, `catLabel`, `icon`, `name`, `badge`, `desc`. Exports `SERVICES`, `CATEGORIES`, `SERVICE_COUNT`, and helpers `getServicesByCategory`, `getServiceById`, `getServiceByName`.

### `src/data/salon.ts`
Defines the `salon` object: name, tagline, established year, address, phone (display + href), whatsappNumber, Facebook URL, Google rating/count, map embed/directions URLs, amenities, and weekly hours (Mon–Sun).

### `src/data/gallery.ts`
Defines `GALLERY_ITEMS` (6 items: id, tag, title, img URL) plus `DEFAULT_HERO_IMG` and `GALLERY_COUNT`.

### `src/data/reviews.ts`
Defines `REVIEWS` (3 reviews) and `GOOGLE_RATING` / `GOOGLE_REVIEW_COUNT` constants.

### `src/utils/whatsapp.ts`
`buildWhatsAppLink(details)` constructs a `wa.me` URL using `salon.whatsappNumber`. Falls back to `{ url: null, message }` when the number is empty. `copyToClipboard()` uses Clipboard API with textarea fallback.

### `src/utils/salonHours.ts`
`getSalonStatus()` computes open/closed state using `Intl.DateTimeFormat` with `timeZone: "Africa/Johannesburg"`. Returns `isOpen`, `todayHours`, and `label`.

---

## Accessibility (WCAG AA)

- **Semantic landmarks**: `<header>`, `<main>`, `<section>` ×5, `<footer>`
- **One `<h1>`**: Hero page title
- **Logical heading order**: h1 → h2 → h3/h4 throughout
- **`alt` on all images**: LogoCrest, Hero image, all 6 Gallery cards (lightbox too)
- **`aria-label` on all icon-only buttons**: hamburger menu, modal close, lightbox close, gallery expand, clear search
- **Keyboard navigation**: `Escape` closes BookingModal and Gallery lightbox; focus is trapped and restored on modal close
- **Focus management**: modal opens focus on first focusable element; restores previous focus on close
- **Toast**: `aria-live="polite"` for screen reader announcements
- **Iframe**: `title` attribute on Google Maps embed
- **Links**: `rel="noopener noreferrer"` on all external `_blank` links; descriptive link text
- **Form labels**: explicit `<label>` elements with `required` attributes on required fields
- **Contrast**: uses Tailwind design tokens (cream, charcoal, gold, gold-dark, muted) meeting WCAG AA minimums; no raw hex codes in JSX

---

## Security & Cloudflare Pages

### `public/_headers`
```
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
Referrer-Policy: strict-origin-when-cross-origin
```

Deployed as static output to Cloudflare Pages (`dist/`). No SSR, no databases, no paid third-party APIs.

### Security best practices
- No `console.log`, `console.warn`, or `console.error` in source
- No TypeScript `any` types
- No unused imports
- No inline styles or inline scripts (except `application/ld+json` JSON-LD block)
- No raw hex codes in JSX (uses Tailwind design tokens from `src/index.css`)
- All external links use `rel="noopener noreferrer"`

---

## Business Guardrails

From `AGENTS.md`:

1. **Keep every component under 180 lines.** (Some components currently exceed this: `BookingModal.tsx` 198, `ServiceMenu.tsx` ~216, `InlineBooking.tsx` 225 — consider splitting if enforcing strictly.)
2. **Keep all business copy/data inside `src/data/`.**
3. **Enforce WCAG AA contrast** (min 4.5:1), semantic landmarks, keyboard-accessible modal focus traps, and `alt` attributes on every ``.
4. **Never embed raw hex codes in JSX** when a Tailwind design token exists.
5. **Zero inline scripts or inline styles in HTML** (exception: `application/ld+json` JSON-LD block).
6. **Verify `npm run build` exits with 0 TypeScript or bundling errors after every task.**

---

## Known Placeholders

These are intentional gaps that require owner input (values not present in business ground truth):

| Placeholder | Location | Impact |
|-------------|----------|--------|
| `whatsappNumber: ""` | `src/data/salon.ts:32` | WhatsApp deep-linking falls back to clipboard copy; no `wa.me` URL generated |
| Gallery images are Unsplash placeholders | `src/data/gallery.ts:9-44` | 6 images use `images.unsplash.com`; `public/images/gallery/` is empty — replace with real salon photos |
| `DEFAULT_HERO_IMG` unused | `src/data/gallery.ts:47-48` | Defined but not referenced anywhere |

---

## Deployment

### Cloudflare Pages (static)

1. Connect repository to Cloudflare Pages
2. Build command: `npm run build`
3. Build output directory: `dist`
4. The `public/_headers` file is automatically served with security headers

### Local preview

```bash
npm run build
npm run preview
```

---

## License

All rights reserved. Hair Junction & Beauty — Est. 2009. Website concept preview prepared by Angelo Puza (angelo-puza.co.za).
