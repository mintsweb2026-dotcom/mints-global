/**
 * Server-side rendering entry point.
 * Renders the React app to HTML string + head tags for SSR.
 * Called by the Express server (server.ts) and Vercel serverless function (api/index.ts).
 */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { HelmetProvider, HelmetServerState } from 'react-helmet-async';
import i18n from './i18n';
import { AppRoutes } from './App';
import { extractLangFromPath, SupportedLang } from './lib/url-normalizer';

export function render(url: string): { html: string; helmet: string; lang: SupportedLang } {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const pathLang = extractLangFromPath(url);
  const queryLangMatch = url.match(/[?&]lang=(en|ar|de)(?:&|$)/);
  const lang: SupportedLang = (queryLangMatch ? queryLangMatch[1] : pathLang) as SupportedLang;

  if (i18n.language !== lang) {
    i18n.changeLanguage(lang);
  }

  const html = renderToString(
    <HelmetProvider context={helmetContext}>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </HelmetProvider>
  );

  const { helmet } = helmetContext;

  const helmetStr = helmet
    ? [
        helmet.title?.toString() ?? '',
        helmet.meta?.toString() ?? '',
        helmet.link?.toString() ?? '',
        helmet.script?.toString() ?? '',
      ].join('')
    : '';

  return { html, helmet: helmetStr, lang };
}
