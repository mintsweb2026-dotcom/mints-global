# Routing Architecture (Before & After)

## Before
- `vercel.json` mixed legacy `routes` (`{ "src": "/.*", "dest": "/index.html" }`) with `redirects`.
- `scripts/prerender-ssr.js` only pre-rendered routes present in a stale `sitemap.xml`, omitting `/products/mints-erp/request-demo`, `/products/shielddesk/early-access`, and `/products/shielddesk/request-demo`.

## After
- `scripts/generate-sitemap.ts` outputs all 54 canonical URLs (including product, product-enquiry, trust, and slugged project URLs) and falls back cleanly when Firebase env vars are absent.
- `scripts/prerender-ssr.js` explicitly pre-renders all 59 routes (both `<route>/index.html` and `<route>.html`) into `dist/client/` with deduplicated `<title>` and `<meta name="description">`.
- `vercel.json` uses `cleanUrls: true`, explicit `redirects`, and `rewrites` for SPA fallback while serving static pre-rendered HTML files directly with HTTP `200`.
