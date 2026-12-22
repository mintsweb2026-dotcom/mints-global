# Phase 7 Production Deployment Checklist

- [x] `npx tsc --noEmit` passed (`0` errors)
- [x] `npx tsx scripts/test-enquiry-and-projects.mjs` passed
- [x] `npx tsx scripts/validate-translations.mjs` passed (`232/232` keys, 100% AR/DE)
- [x] `npm run build` (client + SSR + `60/60` pre-rendered routes) passed
- [x] `npx tsx scripts/validate-public-routes.mjs` passed (`55/55`)
- [x] `npx tsx scripts/validate-seo.mjs` passed (`59/59`)
- [x] `node scripts/test-multilingual-and-seo.mjs` passed (`0` hydration errors on `/`, `/?lang=ar`, `/?lang=de`, `/europe-services`)
- [x] `node scripts/test-responsive-matrix.mjs` passed (`84/84`)
- [ ] Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` in Vercel Production Environment Variables
- [ ] Verify `<meta name="x-build-sha">` on live `https://www.mintsglobal.ae/` after Vercel deployment completes
