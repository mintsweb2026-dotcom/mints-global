# Phase 3 Baseline Audit

## Architecture Confirmed
- **Frontend**: React 19 + TypeScript + `react-router-dom` v7 (`BrowserRouter` CSR, `StaticRouter` SSR).
- **Build & Pre-rendering**: Vite 6 (`vite build` → `dist/client`, `vite build --ssr` → `dist/server`) + `scripts/prerender-ssr.js` generating static HTML per route into `dist/client/`.
- **Hosting**: Vercel (`vercel.json`, `outputDirectory: "dist/client"`, `cleanUrls: true`).

## Confirmed Root Causes
1. **Product Enquiry 404s (`/products/mints-erp/request-demo`, `/products/shielddesk/early-access`, `/products/shielddesk/request-demo`)**:
   - `scripts/prerender-ssr.js` reads routes exclusively from `dist/client/sitemap.xml` (plus `/impressum`). `public/sitemap.xml` was stale and did not include the new `/products/*`, `/trust`, or `/cyber-security/emergency-response` routes, so no pre-rendered HTML files were generated for them.
   - `vercel.json` mixed legacy `routes` (`{ "handle": "filesystem" }`, `{ "src": "/.*", "dest": "/index.html" }`) with `redirects`, which is invalid/unreliable in Vercel configuration and can cause 404s on nested paths.
2. **Duplicate `<title>` in Pre-rendered HTML (`scripts/prerender-ssr.js`)**:
   - `prerender-ssr.js` only stripped the legacy hardcoded `<title>Best Digital Marketing Agency Dubai | Mints Global</title>`, leaving the updated `<title>` alongside the Helmet-injected `<title>`.
3. **Product Breadcrumb Capitalisation (`src/components/Breadcrumbs.tsx`)**:
   - `formatPath()` blindly title-cased every hyphenated segment (`mints-erp` → `Mints Erp`, `shielddesk` → `Shielddesk`, `seo` → `Seo`).
4. **Repetitive Product Enquiry Labels (`src/pages/Contact.tsx`, `src/lib/enquiry.ts`)**:
   - Displayed `Mints ERP — Mints ERP Demo` and `ShieldDesk — ShieldDesk Early Access` instead of `Mints ERP — Product demonstration` and `ShieldDesk — Early access`.
5. **Outdated Page Titles (`src/pages/Portfolio.tsx`, `src/pages/About.tsx`, etc.)**:
   - `/work` still used `"Our Work | Digital Agency Case Studies in Dubai | Mints Global"` instead of `"Client Projects & Case Studies | Mints Global"`.
