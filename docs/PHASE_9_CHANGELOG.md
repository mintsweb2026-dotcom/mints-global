# Phase 9 Changelog

- `index.html`: Removed unused `/images/hero-digital-agency-dubai.webp` preload, removed duplicate static JSON-LD block, and gated `gtag` script loading on `cookie-consent` (`analytics: true`).
- `src/components/CookieBanner.tsx`: Dispatched `cookie-consent-updated` event when consent preferences are saved/accepted.
- `src/components/layout/Layout.tsx`: Consolidated `#organization`, `#localbusiness`, and `#website` entities in `sitewideSchema` and replaced legacy `hero-digital-agency-dubai.webp` image reference with `og-mintsglobal-1200x630.jpg`.
- `src/lib/schema-helpers.ts`: Removed promotional entity name (`"Mints Global — Best Digital Marketing Agency Dubai"`) and updated service URLs.
- `src/pages/Home.tsx`, `About.tsx`, `Contact.tsx`, `DigitalMarketing.tsx`: Removed duplicate `#organization` / `#localbusiness` JSON-LD blocks; added `/web-1.webp` preload and `hero_primary_cta_clicked` / `hero_secondary_cta_clicked` tracking on `Home.tsx`.
- `src/pages/SoftwareDevelopment.tsx`, `CyberSecurity.tsx`, `DigitalMarketing.tsx`: Added contextual `?service=...` query parameters to primary enquiry CTAs.
- `src/lib/analytics.ts`: Added `hero_primary_cta_clicked`, `hero_secondary_cta_clicked`, `service_enquiry_clicked`, and `language_changed` events.
- `scripts/prerender-ssr.js`: Deduplicated hoisted `<head>` tags and emitted `dist/client/version.json`.
- `scripts/validate-seo.mjs`: Added automated JSON-LD duplicate `@id`, duplicate entity, promotional-name, and legacy preload assertions.
