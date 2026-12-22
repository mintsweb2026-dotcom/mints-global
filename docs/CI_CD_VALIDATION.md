# CI/CD Regression Prevention

Workflow: `.github/workflows/ci.yml`

Runs on every push to `main` / `redesign/website-audit-hardening` and pull requests to `main`:
1. `npm ci`
2. `npx tsc --noEmit`
3. `npx tsx scripts/test-enquiry-and-projects.mjs`
4. `npm run build` (sitemap generation, client build, SSR build, static pre-rendering)
5. `npx tsx scripts/validate-public-routes.mjs` (fails CI if any of the 55 required public routes is missing, lacks `<h1>`, or has an outdated/missing `<title>`)
