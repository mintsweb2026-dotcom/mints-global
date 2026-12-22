# Canonical URL Strategy

- **Origin**: `https://www.mintsglobal.ae` (single canonical host, HTTPS, `www`, no trailing slash except `/`).
- **Self-Referencing Canonicals**: Every indexable page generates a self-referencing canonical URL via `SEO.tsx` (`canonical` prop or `useLocation().pathname` fallback).
- **Language Variants**: `?lang=ar` and `?lang=de` emit language-specific canonical URLs and reciprocal `<link rel="alternate" hrefLang="en|ar|de|x-default">` links.
- **Legacy Redirects**: Legacy `/work/:_id` routes redirect client-side to `/work/:slug`.
