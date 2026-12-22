# SEO Changelog (Phase 11)

- `public/robots.txt`: Added `/admin` disallow, explicit search/AI discovery crawler rules (`Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`), and `Sitemap: https://www.mintsglobal.ae/sitemap.xml`.
- `public/llms.txt`: Updated to canonical `https://www.mintsglobal.ae/` URLs, verified legal entity (`MINTS IT & ADVERTISEMENT FZC LLC`), and verified Mints ERP / ShieldDesk descriptions.
- `src/pages/CyberSecurity.tsx`, `DigitalMarketing.tsx`, `SoftwareDevelopment.tsx`: Replaced generic `Learn More` capability card links with descriptive `Explore {srv.name}` anchor text.
- `.github/workflows/ci.yml`: Added `npx tsx scripts/validate-translations.mjs` to CI verification.
- `scripts/generate-seo-crawl-audit.mjs` & `reports/seo-crawl-audit.json`: Added machine-readable 65-URL crawl audit script and output.
- `docs/seo/*`: Added Phase 11 master audit, keyword research, AI crawler policy, AI visibility benchmark CSV, and changelog.
