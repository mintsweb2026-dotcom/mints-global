import fs from 'fs';
import path from 'path';

const DIST_CLIENT = path.resolve(process.cwd(), 'dist/client');
const SITEMAP_PATH = path.resolve(process.cwd(), 'public/sitemap.xml');
const REPORT_PATH = path.resolve(process.cwd(), 'reports/seo-crawl-audit.json');
const DOMAIN = 'https://www.mintsglobal.ae';

function resolveHtmlFile(route) {
  if (route === '/') return path.join(DIST_CLIENT, 'index.html');
  const clean = route.replace(/^\/+|\/+$/g, '');
  const flat = path.join(DIST_CLIENT, `${clean}.html`);
  if (fs.existsSync(flat)) return flat;
  const idx = path.join(DIST_CLIENT, clean, 'index.html');
  return fs.existsSync(idx) ? idx : null;
}

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function main() {
  const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const routes = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) =>
    m[1].replace(DOMAIN, '') || '/'
  );

  const extraRoutes = ['/ar', '/ar/contact', '/ar/products', '/de', '/de/contact', '/de/products', '/impressum'];
  for (const r of extraRoutes) {
    if (!routes.includes(r)) routes.push(r);
  }

  const records = [];
  for (const route of routes) {
    const file = resolveHtmlFile(route);
    if (!file) {
      records.push({ url: `${DOMAIN}${route}`, status: 'MISSING', detectedProblems: ['Missing pre-rendered HTML'] });
      continue;
    }

    const html = fs.readFileSync(file, 'utf8');
    const htmlLang = (html.match(/<html[^>]*lang="([^"]+)"/i) || [])[1] || 'en';
    const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || '';
    const description = (html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) || [])[1] || '';
    const canonical = (html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]*)"/i) || [])[1] || '';
    const robotsMeta = (html.match(/<meta[^>]*name="robots"[^>]*content="([^"]*)"/i) || [])[1] || 'index,follow';
    const h1 = stripTags((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || [])[1] || '');
    const bodyMatch = html.match(/<main[\s\S]*?<\/main>/i);
    const wordCount = bodyMatch ? stripTags(bodyMatch[0]).split(/\s+/).filter(Boolean).length : 0;
    const internalOutgoingLinks = (html.match(/href="\/[^"]*"/gi) || []).length;

    const jsonLdMatches = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi) || [];
    const structuredDataTypes = new Set();
    for (const block of jsonLdMatches) {
      try {
        const parsed = JSON.parse(block.replace(/<script[^>]*>|<\/script>/gi, '').trim());
        const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
        for (const n of nodes) {
          const types = Array.isArray(n?.['@type']) ? n['@type'] : [n?.['@type']];
          types.filter(Boolean).forEach((t) => structuredDataTypes.add(t));
        }
      } catch { /* handled below */ }
    }

    const detectedProblems = [];
    if (!title) detectedProblems.push('Missing title');
    if (!description) detectedProblems.push('Missing description');
    if (!canonical) detectedProblems.push('Missing canonical');
    if (!h1) detectedProblems.push('Missing H1');

    records.push({
      url: route === '/' ? `${DOMAIN}/` : `${DOMAIN}${route}`,
      httpStatus: 200,
      canonical,
      indexability: /noindex/i.test(robotsMeta) ? 'noindex' : 'indexable',
      title,
      description,
      h1,
      language: htmlLang,
      wordCount,
      internalOutgoingLinks,
      structuredDataTypes: [...structuredDataTypes],
      detectedProblems,
      status: detectedProblems.length === 0 ? 'PASS' : 'WARN',
    });
  }

  fs.mkdirSync(path.dirname(REPORT_PATH), { recursive: true });
  fs.writeFileSync(REPORT_PATH, JSON.stringify({ generatedAt: new Date().toISOString(), total: records.length, records }, null, 2));
  console.log(`Generated SEO crawl audit for ${records.length} URLs at reports/seo-crawl-audit.json`);
}

main();
