# Phase 13 Changelog

- `src/components/JsonLd.tsx`: Deduplicated standalone Mints Global `Organization`/`LocalBusiness` blocks and normalized inline references to `@id`.
- `src/pages/BrandStrategy.tsx`, `CRMDevelopment.tsx`, `Ecommerce.tsx`, `ERPSolutions.tsx`, `MobileApps.tsx`, `PhotographyGraphics.tsx`, `SeoOptimization.tsx`, `SocialMediaMarketing.tsx`, `SoftwareDevelopment.tsx`, `VideoProduction.tsx`, `WebApps.tsx`, `WebsiteDevelopment.tsx`: Removed duplicate `Organization` / `LocalBusiness` `<JsonLd>` components.
- `src/pages/Products.tsx`, `MintsERP.tsx`, `ShieldDesk.tsx`: Updated internal product links to use `buildLocalizedPath`.
- `src/lib/seo-data.ts`: Updated English service hub titles for global commercial positioning.
- `src/lib/calculators.ts`, `src/pages/Resources.tsx`, `src/pages/ToolsDirectory.tsx`, `src/pages/ToolCalculators.tsx`, `src/App.tsx`: Added `/resources`, `/tools`, and 5 interactive planning calculators.
- `src/components/layout/Footer.tsx`: Added `Resources` and `Planning Tools` links.
- `scripts/generate-sitemap.ts`: Added `/resources`, `/tools/*`, and 32 translated `/ar/*` & `/de/*` routes (`97` sitemap URLs).
- `scripts/validate-seo.mjs`: Tightened `Organization`/`LocalBusiness` duplicate detection across all nodes.
- `scripts/test-calculators.mjs`, `.github/workflows/ci.yml`: Added calculator unit tests and wired them into CI.
