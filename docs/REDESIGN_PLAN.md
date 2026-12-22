# Mints Global — Redesign & Hardening Plan

## Design Direction
- **Identity**: Preserve the signature astronaut hero, green atmospheric direction, and Mints Global logo.
- **Colour System**: Deep Forest `#10251B`, Mints Green `#42633A` / `#687838`, Secondary Olive `#687A3B`, Soft Sage `#E4EBDD`, Warm Ivory `#F8F8F4`, Primary Text `#191D19` / `#182012`, Secondary Text `#616860`, Subtle Border `#DDE3DC`.
- **Typography**: `Plus Jakarta Sans` / `Manrope` (display), `Inter` (body), `IBM Plex Mono` (technical), `Cairo` / `IBM Plex Sans Arabic` (Arabic), fluid `clamp()` sizing, sentence-case headings.
- **Layout**: `max-w-[1440px]`, 12/8/4-column responsive grids, generous vertical rhythm, restrained `150–400ms` transitions respecting `prefers-reduced-motion`.

## Implementation Phases
1. **Phase 1 — Audit**: Repository inspection and baseline documentation (`WEBSITE_AUDIT.md`, `REDESIGN_PLAN.md`).
2. **Phase 2 — Critical Fixes**: Remove `Preloader`, fix dynamic `Portfolio` filters & empty states, add readable project slugs with `_id` redirects, add `/cyber-security/emergency-response`.
3. **Phase 3 — Design System**: Centralize tokens in `src/index.css`, upgrade `Navbar` (Services 3-column mega menu, Products dropdown, Company dropdown, accessible mobile drawer) and `Footer` (deep forest `#10251B`, structured columns, legal links).
4. **Phase 4 — Homepage Redesign**: Rebuild `Home.tsx` in the 12-part editorial sequence preserving the astronaut hero, Selected Work, Core Expertise (3 alternating editorial sections), Products, Why Mints Global, Selected Client Results, Meet the Team, Client Testimonials, International Presence, Latest Insights, Final Contact, and Footer.
5. **Phase 5 — Internal Pages**: Add `/products`, `/products/mints-erp`, `/products/shielddesk`, `/trust`, `/cyber-security/emergency-response`; upgrade `ProjectDetail`, `About`, `Contact`, `CyberSecurity`, and `Blog`.
6. **Phase 6–7 — CMS, SEO, Accessibility, Security**: Preserve Firebase CMS & AdminPanel, add structured data, British English copywriting cleanup, WCAG 2.2 AA focus/skip-link/contrast improvements, and consent-aware analytics helper.
7. **Phase 8 — QA & Documentation**: Run `tsc`, `vite build`, verify rendered pages, and complete `/docs/*`.
