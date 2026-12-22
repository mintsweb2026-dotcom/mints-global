export const BASE_URL = 'https://www.mintsglobal.ae';
export const SUPPORTED_LANGS = ['en', 'ar', 'de'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

/**
 * Extract language prefix ('en' | 'ar' | 'de') from a URL pathname.
 */
export function extractLangFromPath(pathname: string): SupportedLang {
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean === '/ar' || clean.startsWith('/ar/')) return 'ar';
  if (clean === '/de' || clean.startsWith('/de/')) return 'de';
  return 'en';
}

/**
 * Strip any leading /ar or /de language prefix and normalize trailing slashes.
 * Root always resolves to '/', all other paths resolve without a trailing slash.
 */
export function stripLanguagePrefix(pathname: string): string {
  let clean = pathname.split('?')[0].split('#')[0].trim();
  if (!clean.startsWith('/')) clean = `/${clean}`;
  if (clean === '/ar' || clean === '/ar/') return '/';
  if (clean === '/de' || clean === '/de/') return '/';
  if (clean.startsWith('/ar/')) clean = clean.slice(3);
  else if (clean.startsWith('/de/')) clean = clean.slice(3);

  // Strip trailing slash for all non-root routes
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.replace(/\/+$/, '');
  }
  return clean || '/';
}

/**
 * Build a clean localized path (no trailing slash on non-root routes).
 */
export function buildLocalizedPath(pathname: string, lang: SupportedLang): string {
  const base = stripLanguagePrefix(pathname);
  if (lang === 'en') return base;
  return base === '/' ? `/${lang}` : `/${lang}${base}`;
}

/**
 * Normalize any path or full URL into a canonical HTTPS www.mintsglobal.ae URL
 * with no trailing slash on non-root content routes.
 */
export function normalizeCanonicalUrl(pathOrUrl: string, lang: SupportedLang = 'en'): string {
  let rawPath = pathOrUrl || '/';
  if (rawPath.startsWith('http://') || rawPath.startsWith('https://')) {
    try {
      rawPath = new URL(rawPath).pathname;
    } catch {
      rawPath = rawPath.replace(/^https?:\/\/[^/]+/, '') || '/';
    }
  }
  const localizedPath = buildLocalizedPath(rawPath, lang);
  return localizedPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${localizedPath}`;
}
