# Structured Data Audit (Phase 9)

- **Authoritative Sitewide Entities** (`src/components/layout/Layout.tsx`):
  - `https://www.mintsglobal.ae/#organization` (`Organization`, `legalName: "MINTS IT & ADVERTISEMENT FZC LLC"`)
  - `https://www.mintsglobal.ae/#localbusiness` (`LocalBusiness`, `ProfessionalService`, `parentOrganization: { @id: .../#organization }`)
  - `https://www.mintsglobal.ae/#website` (`WebSite`, `publisher: { @id: .../#organization }`)
- **Automated Verification** (`scripts/validate-seo.mjs`):
  - Verified `0` duplicate `#organization` or `#localbusiness` definitions across all `59/59` audited routes.
  - Verified `0` promotional superlative entity names (`Best Digital Marketing Agency`).
  - Verified valid JSON parsing on every `<script type="application/ld+json">` block.
