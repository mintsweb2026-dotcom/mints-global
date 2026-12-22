# Phase 4 Changelog

- **Hydration Fix (`JsonLd.tsx`, `Breadcrumbs.tsx`, `prerender-ssr.js`, `useWorks.ts`, `posts.ts`)**: Moved JSON-LD into `<Helmet>`, stopped mutating `#root` HTML during SSR prerender, and guarded Firebase calls when API key is unset.
- **Mobile & Landscape Hero (`Home.tsx`, `index.css`)**: Added mobile poster focal point (`object-[58%_14%]`), `100dvh` sizing, full-width stacked CTAs on narrow screens, and landscape short-height adaptation (`@media (max-height: 520px)`).
- **Compact Cookie Consent (`CookieBanner.tsx`, `Footer.tsx`)**: Replaced oversized floating card on mobile with a compact safe-area bottom bar (`z-[45]`), equal-access `Accept all` / `Necessary only` / `Preferences` buttons, and Footer `Cookie Preferences` trigger.
- **Mobile Navigation (`Navbar.tsx`)**: Fixed white-on-white logo contrast (`variant={isTransparent && !mobileMenuOpen ? 'light' : 'dark'}`), `z-[55]` header / `z-[50]` drawer above cookie banner, `44×44px` touch targets, and safe-area scrolling.
- **Mobile Contact & Portfolio (`Contact.tsx`, `EmergencyResponse.tsx`, `Portfolio.tsx`)**: Reordered Contact on mobile so the Enquiry Form appears immediately after the compact intro + Call/WhatsApp bar; enforced `16px` (`text-base md:text-sm`) on all inputs/selects/textareas.
