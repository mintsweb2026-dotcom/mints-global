# Phase 10 Changelog

- `src/lib/services-registry.ts`: Created central registry of all 18 services across Cybersecurity (6), Digital Marketing (6), and Software Development (6).
- `src/pages/CyberSecurity.tsx`: Fixed all 6 capability cards to link to `/cyber-security/*` detail pages instead of `/contact`; removed duplicate `localBusinessSchema` and trailing-slash URLs in `serviceSchema`.
- `src/pages/DigitalMarketing.tsx`: Fixed `Performance Marketing`, `Brand Strategy`, `Video Production`, and `Photography & Graphics` cards to link to `/digital-marketing/*` detail pages instead of `/contact`.
- `src/pages/About.tsx`: Added `id="leadership" tabIndex={-1}` and `scroll-mt-28` to the leadership section.
- `src/components/layout/Layout.tsx`: Added hash fragment scrolling (`location.hash`) respecting `prefers-reduced-motion` and focus accessibility.
- `src/lib/enquiry.ts`, `src/pages/Contact.tsx`, `src/locales/phase8.ts`: Added `resolveServiceContext`, mapped all 18 service slugs, added cybersecurity assessment heading/subheading (`EN`/`AR`/`DE`), displayed selected category/service context banner, and included `Originating Service` in submission details.
- `scripts/validate-phase10.mjs`: Added Puppeteer regression suite covering `/version.json`, all 18 service card destinations, `/about#leadership` scrolling, and `/contact?service=...` preselection & fallback.

