import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';

function resolveBuildSha() {
  if (process.env.VERCEL_GIT_COMMIT_SHA) return process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'local';
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOMAIN = 'https://www.mintsglobal.ae';
const distClientPath = path.resolve(__dirname, '../dist/client');
const distServerPath = path.resolve(__dirname, '../dist/server/entry-server.js');

async function runPrerender() {
  console.log('🚀 Starting pure SSR static pre-rendering...');

  if (!fs.existsSync(distServerPath)) {
    console.error('❌ dist/server/entry-server.js not found. Run vite build --ssr first.');
    process.exit(1);
  }

  if (!fs.existsSync(distClientPath)) {
    console.error('❌ dist/client not found. Run vite build first.');
    process.exit(1);
  }

  // 1. Read index.html template
  const templatePath = path.join(distClientPath, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');

  // 2. Import entry-server render function using file:// URL for Windows support
  const serverModuleUrl = pathToFileURL(distServerPath).href;
  const { render } = await import(serverModuleUrl);

  // 3. Get routes from sitemap.xml
  const sitemapPath = path.join(distClientPath, 'sitemap.xml');
  const routes = ['/'];

  if (fs.existsSync(sitemapPath)) {
    const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    const matches = sitemapContent.matchAll(/<loc>(.*?)<\/loc>/g);
    for (const match of matches) {
      const url = match[1];
      if (url.startsWith(DOMAIN)) {
        const routePath = url.replace(DOMAIN, '') || '/';
        if (!routes.includes(routePath)) routes.push(routePath);
      }
    }
  }

  // Ensure all required public routes (including product enquiry & trust routes) are always pre-rendered
  const extraRoutes = [
    '/products',
    '/products/mints-erp',
    '/products/mints-erp/request-demo',
    '/products/shielddesk',
    '/products/shielddesk/early-access',
    '/products/shielddesk/request-demo',
    '/trust',
    '/security',
    '/cyber-security/emergency-response',
    '/impressum',
  ];
  for (const r of extraRoutes) {
    if (!routes.includes(r)) routes.push(r);
  }

  const localizedBaseRoutes = [
    '/',
    '/about',
    '/services',
    '/contact',
    '/work',
    '/products',
    '/products/mints-erp',
    '/products/mints-erp/request-demo',
    '/products/shielddesk',
    '/products/shielddesk/early-access',
    '/products/shielddesk/request-demo',
    '/trust',
    '/digital-marketing',
    '/software-development',
    '/cyber-security',
    '/cyber-security/emergency-response',
  ];
  for (const langPrefix of ['ar', 'de']) {
    for (const base of localizedBaseRoutes) {
      const locRoute = base === '/' ? `/${langPrefix}` : `/${langPrefix}${base}`;
      if (!routes.includes(locRoute)) routes.push(locRoute);
    }
  }

  console.log(`Found ${routes.length} routes to pre-render.`);

  let renderedCount = 0;

  for (const route of routes) {
    try {
      let { html, helmet, lang } = render(route);

      // React 19 hoists <title>, <meta>, and <link> into html during renderToString.
      // Extract them into <head> so there are no duplicate tags and #root matches hydrateRoot().
      // Note: Do NOT extract <script type="application/ld+json"> because Helmet manages JsonLd separately.
      const extractedHeadTags = [];
      const headTagPatterns = [
        /<title[^>]*>[\s\S]*?<\/title>/gi,
        /<meta[^>]*name="(?:description|keywords|robots|twitter:[^"]+)"[^>]*\/?>/gi,
        /<meta[^>]*property="og:[^"]+"[^>]*\/?>/gi,
        /<link[^>]*rel="(?:canonical|alternate|preload)"[^>]*\/?>/gi,
      ];

      for (const pattern of headTagPatterns) {
        const matches = html.match(pattern) || [];
        for (const tag of matches) {
          extractedHeadTags.push(tag);
          html = html.replace(tag, '');
        }
      }

      const buildSha = resolveBuildSha();
      const headTagSet = new Set(extractedHeadTags);
      const helmetLines = (helmet || '').split('\n').map((s) => s.trim()).filter(Boolean);
      for (const line of helmetLines) headTagSet.add(line);
      const headContent = [...headTagSet, `<meta name="x-build-sha" content="${buildSha}" />`].filter(Boolean).join('\n');

      // Replace app-html placeholder
      let pageHtml = template.includes('<!--app-html-->')
        ? template.replace('<!--app-html-->', html)
        : template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

      // Set <html lang="..." dir="..."> deterministically for initial HTML without JS
      const htmlDir = lang === 'ar' ? 'rtl' : 'ltr';
      pageHtml = pageHtml.replace(
        /<html[^>]*>/i,
        `<html lang="${lang || 'en'}" dir="${htmlDir}">`
      );

      // Inject extracted head tags
      if (headContent) {
        // Remove default title/desc if custom head tags were extracted
        if (headContent.includes('<title')) {
          pageHtml = pageHtml.replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '');
        }
        if (headContent.includes('name="description"')) {
          pageHtml = pageHtml.replace(/<meta[^>]*name="description"[^>]*\/?>/gi, '');
        }

        if (pageHtml.includes('<!--app-head-->')) {
          pageHtml = pageHtml.replace('<!--app-head-->', headContent);
        } else {
          pageHtml = pageHtml.replace('</head>', `${headContent}\n</head>`);
        }
      }

      if (route === '/') {
        fs.writeFileSync(templatePath, pageHtml, 'utf8');
      } else {
        const cleanRoute = route.startsWith('/') ? route.slice(1) : route;
        const routeDir = path.join(distClientPath, cleanRoute);
        if (!fs.existsSync(routeDir)) {
          fs.mkdirSync(routeDir, { recursive: true });
        }
        fs.writeFileSync(path.join(routeDir, 'index.html'), pageHtml, 'utf8');

        // Also emit flat .html file for cleanUrls support without trailing slash
        const flatHtmlPath = path.join(distClientPath, `${cleanRoute}.html`);
        const flatDir = path.dirname(flatHtmlPath);
        if (!fs.existsSync(flatDir)) {
          fs.mkdirSync(flatDir, { recursive: true });
        }
        fs.writeFileSync(flatHtmlPath, pageHtml, 'utf8');
      }

      renderedCount++;
      console.log(`  ✅ Pre-rendered: ${route}`);
    } catch (err) {
      console.error(`  ❌ Error pre-rendering ${route}:`, err.message);
    }
  }

  // Emit safe version.json for deployment verification (commit SHA, build timestamp, app version)
  const buildSha = resolveBuildSha();
  let appVersion = '0.0.0';
  try {
    const pkg = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../package.json'), 'utf8'));
    appVersion = pkg.version || '0.0.0';
  } catch { /* ignore */ }
  fs.writeFileSync(
    path.join(distClientPath, 'version.json'),
    JSON.stringify({ commit: buildSha, timestamp: new Date().toISOString(), version: appVersion }, null, 2),
    'utf8'
  );

  console.log(`🎉 Successfully pre-rendered ${renderedCount}/${routes.length} routes into static HTML!`);
}

runPrerender().catch(err => {
  console.error('Fatal pre-render error:', err);
  process.exit(1);
});
