# Phase 7 Changelog

- `vercel.json`: Added `trailingSlash: false`, `must-revalidate` HTML caching, and `immutable` `/assets/` caching.
- `vite.config.ts` & `scripts/prerender-ssr.js`: Added `__MINTS_BUILD_SHA__` and `<meta name="x-build-sha" />`.
- `index.html` & `src/index.css`: Added `IBM Plex Sans Arabic` font for Arabic RTL typography.
- `src/locales/phase7.ts` & `src/i18n.ts`: Added full EN/AR/DE translations for `CookieBanner`, `Contact`, `Products`, `MintsERP`, and `ShieldDesk` (`232` keys, `100%` coverage).
- `src/components/CookieBanner.tsx`: Wired `useTranslation()` across banner, preferences dialog, and accessibility labels.
- `src/pages/Contact.tsx`: Added unique meta descriptions for all 4 enquiry routes, translated labels/errors, and `dir="ltr"` isolation on phone/email strings.
- `src/pages/Products.tsx`, `MintsERP.tsx`, `ShieldDesk.tsx`: Wired EN/AR/DE translations and RTL arrow mirroring.
- `src/pages/Home.tsx`: Lifted mobile hero CTAs above `--cookie-banner-height` and reduced `390×844` page height from `16,764px` to `14,123px`.
