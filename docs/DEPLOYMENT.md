# Deployment & Rollback Guide

## Build & Verification
1. Install dependencies: `npm install`
2. Type-check: `npx tsc --noEmit`
3. Build client bundle: `npm run build:client`
4. Full SSR/Prerender build (requires Chromium/Puppeteer & `.env`): `npm run build`

## Redirects & URL Slugs
- Legacy `/work/:_id` URLs automatically redirect client-side via `<Navigate to="/work/:slug" replace />` in `src/pages/ProjectDetail.tsx`.
- New routes added:
  - `/products`
  - `/products/mints-erp`
  - `/products/shielddesk`
  - `/trust`
  - `/cyber-security/emergency-response`

## Rollback
- Because no destructive database migrations were performed and `staticProjects` preserves all existing `_id` fields, rolling back to a prior release requires only redeploying the previous build commit/bundle.
