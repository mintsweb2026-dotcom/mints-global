# Mints Global — Website Audit

## 1. Architecture & Stack
- **Frontend**: React 19 + TypeScript + Vite 6 + Tailwind CSS v4 (`@tailwindcss/vite`, `@tailwindcss/typography`).
- **Routing**: `react-router-dom` v7 (`BrowserRouter` for CSR, `StaticRouter` via `entry-server.tsx` for build-time SSR prerendering).
- **CMS / Backend**: Firebase Firestore (`works`, `categories`, `posts`, `activityLog`) + Firebase Auth (`AdminPanel.tsx`) + EmailJS (`src/lib/emailService.ts`) + Vercel serverless config (`vercel.json`).
- **Internationalisation**: `i18next` + `react-i18next` (`en`, `ar`, `de`) with RTL direction switching in `Layout.tsx`.
- **Animation**: `motion/react` (Framer Motion) + `lenis` (`SmoothScroll.tsx`).

## 2. Critical Issues Identified
1. **Blocking Percentage Preloader**: `src/components/Preloader.tsx` renders a full-screen `z-[9999]` overlay with `0% -> 100%` fake progress and `overflow: hidden` on `body`, delaying LCP and blocking initial interaction with the astronaut hero.
2. **Conflicting Hero Headings & Overlays**: `Home.tsx` uses `<h1 className="sr-only">Best Digital Marketing Agency in Dubai</h1>` while hiding the visible hero headline (`aria-hidden="true"`), and layers particle-grid + noise + blur overlays over the astronaut artwork.
3. **AI-Generated Visual Clutter**: Oversized scrolling services ticker (`Marquee`) immediately below the hero, repetitive 3-column card grids, `SafeCountUp` counters starting at `0`, 5-star decorative ratings in testimonials, flag emojis, and repetitive uppercase copy.
4. **Empty Portfolio Categories & ID-based URLs**: `Portfolio.tsx` hardcodes 9 filter tabs including empty categories (`Cyber Security`, `Designs`, `IT Infrastructure`, `SEO & Branding`), and uses database `_id`s (`/work/69de17735514a13aa28eef5f`) instead of readable slugs.
5. **Broken Emergency Routing**: "Get Emergency Help" CTAs in `CyberSecurity.tsx` / `IncidentResponse.tsx` route to the generic `/contact` form instead of a dedicated `/cyber-security/emergency-response` page with incident triage and sensitive-data warnings.
6. **Missing Dedicated Product & Trust Routes**: No `/products`, `/products/mints-erp`, `/products/shielddesk`, or `/trust` Security & Trust Centre pages.
7. **Unverified Claims & Copywriting**: Unsubstantiated superlatives ("Best Digital Marketing Agency", "Military-grade protection", "100% secure") and unverified numerical claims (`250+`, `35+`, `99%`, `24/7`) rendered without verification metadata.
8. **Leadership Title Discrepancy**: `About.tsx` / `i18n.ts` / `Home.tsx` should be audited for consistent executive designations (e.g., CTO vs. Director of IT & Cybersecurity) and flagged for company confirmation rather than silently altered.
