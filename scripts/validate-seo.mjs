import fs from 'node:fs';
import path from 'node:path';
import { projects, getProjectSlug } from '../src/data/projects.ts';
import { STATIC_POSTS } from '../src/data/posts.ts';

const DIST_CLIENT = path.resolve('dist/client');
const REPORTS_DIR = path.resolve('reports');

const ROUTES = [
  '/',
  '/about',
  '/contact',
  '/services',
  '/work',
  '/blog',
  '/products',
  '/trust',
  '/privacy-policy',
  '/terms-of-service',
  '/impressum',
  '/products/mints-erp',
  '/products/mints-erp/request-demo',
  '/products/shielddesk',
  '/products/shielddesk/early-access',
  '/products/shielddesk/request-demo',
  '/digital-marketing',
  '/digital-marketing/seo',
  '/digital-marketing/performance-marketing',
  '/digital-marketing/smm',
  '/digital-marketing/branding',
  '/digital-marketing/video-production',
  '/digital-marketing/photography-graphics',
  '/software-development',
  '/software-development/web-apps',
  '/software-development/mobile-apps',
  '/software-development/website-development',
  '/software-development/erp-solutions',
  '/software-development/crm-development',
  '/software-development/ecommerce',
  '/cyber-security',
  '/cyber-security/offensive-security',
  '/cyber-security/cloud-security',
  '/cyber-security/incident-response',
  '/cyber-security/emergency-response',
  '/cyber-security/managed-advisory',
  '/cyber-security/compliance-grc',
  '/cyber-security/ot-iot-security',
  '/europe-services',
  '/europe-services/software-development',
  '/europe-services/digital-marketing',
  '/europe-services/cyber-security',
  ...projects.map((p) => `/work/${getProjectSlug(p)}`),
  ...STATIC_POSTS.map((p) => `/blog/${p.slug}`),
];

function resolveFile(route) {
  if (route === '/') return path.join(DIST_CLIENT, 'index.html');
  const clean = route.replace(/^\/+|\/+$/g, '');
  const idx = path.join(DIST_CLIENT, clean, 'index.html');
  if (fs.existsSync(idx)) return idx;
  const flat = path.join(DIST_CLIENT, `${clean}.html`);
  return fs.existsSync(flat) ? flat : null;
}

function main() {
  if (!fs.existsSync(DIST_CLIENT)) {
    console.error('dist/client not found. Run npm run build first.');
    process.exit(1);
  }

  const rows = [];
  let criticalFailures = 0;

  for (const route of ROUTES) {
    const file = resolveFile(route);
    if (!file) {
      criticalFailures++;
      rows.push({ route, status: 'FAIL', errors: ['Missing HTML file'] });
      continue;
    }

    const html = fs.readFileSync(file, 'utf8');
    const titles = html.match(/<title[^>]*>[\s\S]*?<\/title>/gi) || [];
    const descs = html.match(/<meta[^>]*name="description"[^>]*\/?>/gi) || [];
    const canonicals = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*\/?>/gi) || [];
    const h1s = html.match(/<h1[\s>]/gi) || [];
    const ogTitle = /<meta[^>]*property="og:title"[^>]*\/?>/i.test(html);
    const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi) || [];

    const errors = [];
    if (titles.length !== 1) errors.push(`titleCount=${titles.length}`);
    if (descs.length !== 1) errors.push(`descriptionCount=${descs.length}`);
    if (canonicals.length !== 1) errors.push(`canonicalCount=${canonicals.length}`);
    if (h1s.length < 1) errors.push(`h1Count=${h1s.length}`);

    const canonicalHrefMatch = canonicals[0]?.match(/href="([^"]+)"/i);
    const canonicalHref = canonicalHrefMatch ? canonicalHrefMatch[1] : '';
    const expectedCanonical = route === '/' ? 'https://www.mintsglobal.ae/' : `https://www.mintsglobal.ae${route}`;
    if (route !== '/' && canonicalHref && canonicalHref !== expectedCanonical && route !== '/products/mints-erp/request-demo' && route !== '/products/shielddesk/early-access' && route !== '/products/shielddesk/request-demo') {
      // Check canonical does not accidentally point to homepage on internal routes
      if (canonicalHref === 'https://www.mintsglobal.ae' || canonicalHref === 'https://www.mintsglobal.ae/') {
        errors.push(`canonicalPointsToHome=${canonicalHref}`);
      } else {
        errors.push(`canonicalMismatch=${canonicalHref} (expected ${expectedCanonical})`);
      }
    }

    let jsonLdValid = true;
    const seenIds = new Set();
    let orgCount = 0;
    let localBizCount = 0;
    for (const block of jsonLdMatches) {
      const inner = block.replace(/<script[^>]*>|<\/script>/gi, '').trim();
      if (/Best Digital Marketing Agency/i.test(inner)) {
        errors.push('PromotionalNameInJsonLd');
      }
      try {
        const parsed = JSON.parse(inner);
        const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const node of nodes) {
          if (!node || typeof node !== 'object') continue;
          const id = node['@id'];
          if (id) {
            if (seenIds.has(id)) errors.push(`DuplicateJsonLdId=${id}`);
            seenIds.add(id);
          }
          const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
          if (types.includes('Organization') && node['@id'] === 'https://www.mintsglobal.ae/#organization') orgCount++;
          if (types.includes('LocalBusiness') && node['@id'] === 'https://www.mintsglobal.ae/#localbusiness') localBizCount++;
        }
      } catch {
        jsonLdValid = false;
        errors.push('Invalid JSON-LD');
      }
    }
    if (orgCount > 1) errors.push(`DuplicateOrganization=${orgCount}`);
    if (localBizCount > 1) errors.push(`DuplicateLocalBusiness=${localBizCount}`);
    if (/rel="preload"[^>]*hero-digital-agency-dubai/i.test(html)) {
      errors.push('UnusedLegacyHeroPreload');
    }

    const ok = errors.length === 0;
    if (!ok) criticalFailures++;

    rows.push({
      route,
      titleCount: titles.length,
      descriptionCount: descs.length,
      canonicalCount: canonicals.length,
      canonical: canonicalHref,
      h1Count: h1s.length,
      ogTitle,
      jsonLdValid,
      errors,
      status: ok ? 'PASS' : 'FAIL',
    });
  }

  if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(REPORTS_DIR, 'seo-audit.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), total: rows.length, failures: criticalFailures, rows }, null, 2)
  );

  const csvHeader = 'Route,TitleCount,DescriptionCount,CanonicalCount,Canonical,H1Count,OpenGraph,JsonLdValid,Status,Errors';
  const csvLines = rows.map((r) =>
    [r.route, r.titleCount, r.descriptionCount, r.canonicalCount, r.canonical, r.h1Count, r.ogTitle, r.jsonLdValid, r.status, `"${(r.errors || []).join('; ')}"`].join(',')
  );
  fs.writeFileSync(path.join(REPORTS_DIR, 'seo-audit.csv'), [csvHeader, ...csvLines].join('\n'), 'utf8');

  console.log(`SEO audit complete: ${rows.length - criticalFailures}/${rows.length} passed.`);
  if (criticalFailures > 0) {
    console.error('SEO Failures:', JSON.stringify(rows.filter((r) => r.status === 'FAIL'), null, 2));
    process.exit(1);
  }
}

main();
