# Phase 3 Changelog

- **Fixed Product Enquiry 404s (`vercel.json`, `scripts/prerender-ssr.js`, `scripts/generate-sitemap.ts`)**:
  - Replaced legacy `routes` + `redirects` combination in `vercel.json` with modern `redirects` + `rewrites` (excluding static asset folders and files).
  - Added `/products`, `/products/mints-erp`, `/products/mints-erp/request-demo`, `/products/shielddesk`, `/products/shielddesk/early-access`, `/products/shielddesk/request-demo`, `/trust`, `/security`, and `/cyber-security/emergency-response` to `scripts/prerender-ssr.js` and `scripts/generate-sitemap.ts`.
  - Fixed `prerender-ssr.js` `<title>` and `<meta name="description">` replacement regex to prevent duplicate title tags in static HTML.
  - Guarded Firebase import in `scripts/generate-sitemap.ts` when `VITE_FIREBASE_API_KEY` is absent so `prebuild` never crashes offline.
- **Breadcrumbs & Enquiry Labels (`src/components/Breadcrumbs.tsx`, `src/lib/enquiry.ts`, `src/pages/Contact.tsx`)**:
  - Added `ROUTE_LABELS` mapping (`mints-erp` → `Mints ERP`, `shielddesk` → `ShieldDesk`, `request-demo` → `Request a demo`, `early-access` → `Early access`, `cyber-security` → `Cybersecurity`, `seo` → `SEO`, `ot-iot-security` → `OT/IoT security`) and project title resolution for `/work/:slug`.
  - Added stable enquiry codes (`MINTS_ERP_DEMO`, `SHIELDDESK_EARLY_ACCESS`, `SHIELDDESK_DEMO`, `GENERAL_ENQUIRY`, `SECURITY_ASSESSMENT`, `EMERGENCY_RESPONSE`) and non-repetitive labels (`Mints ERP — Product demonstration`, `ShieldDesk — Early access`).
- **SEO & Copy (`src/pages/Portfolio.tsx`, `src/lib/seo-data.ts`, `src/pages/MintsERP.tsx`, `src/pages/Home.tsx`)**:
  - Updated `/work` title to `Client Projects & Case Studies | Mints Global` and `/about` title to `About Mints Global | Software, Marketing & Cybersecurity`.
  - Refined Mints ERP copy for business clarity.
- **Route Validation & CI/CD (`scripts/validate-public-routes.mjs`, `scripts/test-enquiry-and-projects.mjs`, `.github/workflows/ci.yml`)**:
  - Added automated validation of 55 public routes against `dist/client` (`reports/route-validation.json`, `docs/ROUTE_VALIDATION.md`) and GitHub Actions CI workflow.
