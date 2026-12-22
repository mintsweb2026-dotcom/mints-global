# Mints Global — Phase 2 Audit

## Baseline Verification
- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, `react-router-dom` v7, `react-helmet-async`, `i18next`.
- **CMS / Backend**: Firebase Firestore (`works`, `categories`, `posts`, `activityLog`), EmailJS (`src/lib/emailService.ts`), build-time SSR prerender (`scripts/prerender-ssr.js`).
- **Existing Strengths**: Astronaut hero preserved, `Preloader` removed, `/products`, `/products/mints-erp`, `/products/shielddesk`, `/trust`, and `/cyber-security/emergency-response` routes active, readable project slugs implemented.

## Issues Found for Phase 2 Refinement
1. **Product Enquiry Friction (`Contact.tsx`)**: `/contact?service=Mints+ERP+Demo` and `/contact?service=ShieldDesk+Early+Access` do not parse query parameters, forcing product visitors into a 3-step generic service wizard with a disabled Continue button.
2. **Outdated SEO Title (`index.html`, `src/lib/seo-data.ts`)**: Homepage title still reads `"Best Digital Marketing Agency Dubai | Mints Global"` instead of reflecting Software, Cybersecurity & Marketing.
3. **Hero Headline Wrapping (`Home.tsx`)**: Single text string in `<h1>` can wrap `"Secure businesses."` across two lines; needs 3 controlled spans inside one `<h1>`.
4. **Floating WhatsApp Overlap (`FloatingButtons.tsx`, `index.css`)**: Fixed bottom-right WhatsApp button can overlap hero/page CTAs and cookie banner without layout-aware spacing.
5. **Contact Page (`Contact.tsx`)**: Still uses legacy 3-step wizard and oversized uppercase styling instead of the streamlined 2-column editorial design system.
6. **Homepage Portfolio Balance & Cropping (`Home.tsx`, `Portfolio.tsx`)**: `selectedWorks` picks the first 4 featured items (all creative/branding) instead of balancing divisions (`Garden Ville`, `NUX`, `Indian Pravasi Movement`, `Indie Summer`), and `Indie Summer` portrait needs `object-top` focal point.
7. **Product Pages (`MintsERP.tsx`, `ShieldDesk.tsx`)**: Need workflow walkthroughs, screenshot preview modal/gallery, deployment/commercial/FAQ sections, and canonical `/products/.../request-demo` & `/early-access` links.
8. **Responsible Disclosure (`/.well-known/security.txt`, `/security`)**: Not yet present.
9. **Automated Regression Tests**: No unit/integration test suite configured yet (`vitest` / Node test runner).
