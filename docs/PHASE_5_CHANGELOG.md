# Phase 5 Changelog

- **Eliminated Duplicate `<title>` and `<meta name="description">` Tags (`scripts/prerender-ssr.js`)**:
  - Updated `prerender-ssr.js` to extract React 19-hoisted `<title>`, `<meta>`, and `<link rel="canonical|alternate">` tags from `#root` into `<head>` while stripping the default `index.html` `<title>` and `<meta name="description">`, and keeping `<script type="application/ld+json">` untouched inside `<Helmet>`.
- **Canonical URL Corrections (`src/components/SEO.tsx`, `IncidentResponse.tsx`, `PrivacyPolicy.tsx`, `Terms.tsx`)**:
  - Updated `SEO.tsx` to default `canonical` to `useLocation().pathname` when omitted, and added explicit self-referencing `canonical` props on `/cyber-security/incident-response`, `/privacy-policy`, and `/terms-of-service`.
- **Fixed `/europe-services` 404 (`src/pages/EuropeServices.tsx`, `src/App.tsx`, `scripts/generate-sitemap.ts`, `scripts/prerender-ssr.js`)**:
  - Created the European Services overview page (`/europe-services`) linking to Software Engineering, Cybersecurity, and Digital Marketing regional pages, and included it in `sitemap.xml` and SSR pre-rendering.
- **Resolved `?lang=ar` and `?lang=de` React #418 & Added Translations (`src/i18n.ts`, `Layout.tsx`, `Navbar.tsx`, `Home.tsx`)**:
  - Initialised `i18n` deterministically in `'en'` during SSR & initial `hydrateRoot()` and applied `?lang=` / stored language preferences post-hydration in `Layout.tsx`.
  - Added Arabic (`ar`) and German (`de`) translations for hero, navigation, and homepage section headings; preserved current route & query parameters when switching languages.
- **Mobile Landscape & Cookie Consent (`src/index.css`, `Home.tsx`, `CookieBanner.tsx`, `Layout.tsx`)**:
  - Tuned `@media (max-height: 520px)` landscape hero so primary CTAs sit within `390px` viewport height (`ctaBottom: 315px`).
  - Added `ResizeObserver`-driven `--cookie-banner-height` bottom padding on `Layout.tsx` so all footer and form actions scroll cleanly above the cookie bar.
- **SEO Validation Automation (`scripts/validate-seo.mjs`, `.github/workflows/ci.yml`, `scripts/test-multilingual-and-seo.mjs`)**:
  - Verified `59/59` pages pass single-title, single-description, canonical, H1, Open Graph, and JSON-LD validation (`reports/seo-audit.json`, `reports/seo-audit.csv`).
