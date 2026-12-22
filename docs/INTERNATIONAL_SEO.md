# International SEO & Localisation

- **Supported Locales**: English (`en`, default `ltr`), Arabic (`ar`, `rtl` with `Cairo` / `font-arabic`), German (`de`, `ltr`).
- **Hydration-Safe Resolution**: Server and initial client hydration render deterministically in `en`; `Layout.tsx` applies `?lang=` or `localStorage.i18nextLng` post-hydration so `/?lang=ar` and `/?lang=de` hydrate with `0` React #418 errors.
- **Native Review Flag**: Arabic (`ar`) and German (`de`) homepage hero, navigation, and section headings are implemented in `src/i18n.ts` and marked for native-speaker editorial sign-off.
