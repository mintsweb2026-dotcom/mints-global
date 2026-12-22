# Phase 5 Baseline Audit

## Confirmed Root Causes
1. **Duplicate `<title>` & `<meta name="description">` across all 57 pages**:
   - React 19 hoists `<title>`, `<meta>`, and `<link>` elements inside `renderToString` rather than populating `react-helmet-async`'s `helmetContext`. When `prerender-ssr.js` stopped extracting those tags from `#root`, the rendered page contained both the default `index.html` `<title>`/`<meta>` and the React-rendered `<title>`/`<meta>` inside `#root`.
2. **Incorrect Canonical URLs (`/cyber-security/incident-response`, `/privacy-policy`, `/terms-of-service`)**:
   - Those pages omitted the `canonical` prop on `<SEO>`, causing `SEO.tsx` to default `cleanCanonical` to `''` (`https://www.mintsglobal.ae`).
3. **Missing `/europe-services` Route (404)**:
   - `/europe-services/software-development`, `/digital-marketing`, and `/cyber-security` had breadcrumb links to `/europe-services`, which was not registered in `App.tsx`.
4. **Multilingual `?lang=ar` & `?lang=de` React #418 Hydration & Untranslated Hero**:
   - `src/i18n.ts` called `i18n.changeLanguage(urlLang)` synchronously before `hydrateRoot()`, causing a language mismatch against English pre-rendered HTML.
   - `Home.tsx` used hardcoded English hero strings instead of `t('hero.*')` keys.
5. **Mobile Landscape & 320px Hero / Page Height**:
   - Landscape (`844×390`) and `320×568` hero spacing can be tightened further, and mobile homepage length can be compacted without hiding SEO content.
