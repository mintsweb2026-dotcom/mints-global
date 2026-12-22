# React Hydration Error #418 — Root Cause & Resolution

## Root Cause
1. `src/components/JsonLd.tsx` and `src/components/Breadcrumbs.tsx` rendered `<script type="application/ld+json">` directly inside the React `<div id="root">` tree.
2. `scripts/prerender-ssr.js` extracted `<script type="application/ld+json">` tags out of `<div id="root">` and moved them to `<head>`, causing `<div id="root">` in the pre-rendered HTML to differ from the client `hydrateRoot()` virtual DOM on every page.
3. `useWorks.ts` and `posts.ts` also threw `FirebaseError (auth/invalid-api-key)` in the console when `VITE_FIREBASE_API_KEY` was unset.

## Resolution
- Updated `src/components/JsonLd.tsx` to render `<script type="application/ld+json">` inside `<Helmet>` (via `react-helmet-async`) and updated `src/components/Breadcrumbs.tsx` to reuse `JsonLd`.
- Removed the `<div id="root">` regex extraction from `scripts/prerender-ssr.js` so `renderToString` output matches `hydrateRoot` 1:1.
- Guarded Firebase fetches in `useWorks.ts` and `posts.ts` when `!import.meta.env.VITE_FIREBASE_API_KEY`.
- **Verified**: `84/84` production `dist/client/` Puppeteer checks passed with `0` React #418 errors and `0` console errors.
