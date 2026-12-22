# Phase 8 Changelog

- `src/lib/url-normalizer.ts`: Added `extractLangFromPath`, `stripLanguagePrefix`, `buildLocalizedPath`, `normalizeCanonicalUrl`.
- `src/locales/phase8.ts` & `src/i18n.ts`: Added 125 new EN/AR/DE keys (357 total) and synchronous `/ar` & `/de` path prefix detection matching SSR hydration.
- `src/App.tsx`, `src/entry-server.tsx`, `scripts/prerender-ssr.js`: Mounted `/ar/*` and `/de/*` route trees and pre-rendered 92 static HTML files with localized `<html lang dir>`, `<title>`, `<meta name="description">`, and `canonical`.
- `src/components/SEO.tsx`: Normalized canonicals and reciprocal `hreflang` URLs (`en`, `ar`, `de`, `x-default`).
- `src/components/Breadcrumbs.tsx`: Removed trailing slashes from `BreadcrumbList` schema, stripped `/ar`/`/de` segments, and translated breadcrumb labels.
- `src/components/layout/Layout.tsx`, `Navbar.tsx`, `Footer.tsx`: Localized footer and skip link, preserved language prefix navigation, added `MINTS IT & ADVERTISEMENT FZC LLC` legal entity name.
- `src/pages/Contact.tsx`, `src/pages/Products.tsx`, `src/pages/Home.tsx`: Wired remaining form labels, enquiry dropdown labels, product feature lists, and localized SEO metadata.
- `src/pages/CyberSecurity.tsx`, `src/pages/SoftwareDevelopment.tsx`: Fixed trailing-slash canonicals, updated hero visuals to ShieldDesk and Mints ERP screenshots, and refined copy.
- `src/index.css`: Added `320–359px` hero art direction and refined `max-height: 520px` landscape hero CTA clearance.
- `scripts/validate-seo.mjs`: Updated root canonical expectation (`https://www.mintsglobal.ae/`) and added strict mismatch reporting.
