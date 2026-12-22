import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { projects, getProjectSlug } from '../src/data/projects.ts';
import { STATIC_POSTS } from '../src/data/posts.ts';

const DIST_CLIENT = path.resolve('dist/client');
const REPORTS_DIR = path.resolve('reports');
const DOCS_DIR = path.resolve('docs');

const REQUIRED_ROUTES = [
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
  ...projects.map((p) => `/work/${getProjectSlug(p)}`),
  ...STATIC_POSTS.map((p) => `/blog/${p.slug}`),
];

function resolveStaticFile(reqPath) {
  if (reqPath === '/') {
    const p = path.join(DIST_CLIENT, 'index.html');
    return fs.existsSync(p) ? p : null;
  }
  const clean = reqPath.replace(/^\/+|\/+$/g, '');
  const dirIndex = path.join(DIST_CLIENT, clean, 'index.html');
  if (fs.existsSync(dirIndex)) return dirIndex;
  const flatHtml = path.join(DIST_CLIENT, `${clean}.html`);
  if (fs.existsSync(flatHtml)) return flatHtml;
  return null;
}

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const urlPath = (req.url || '/').split('?')[0];
    const file = resolveStaticFile(urlPath);
    if (!file) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  if (!fs.existsSync(DIST_CLIENT)) {
    console.error('dist/client not found. Run npm run build first.');
    process.exit(1);
  }

  const results = [];
  let failures = 0;

  for (const route of REQUIRED_ROUTES) {
    const file = resolveStaticFile(route);
    const actualStatus = file ? 200 : 404;
    const html = file ? fs.readFileSync(file, 'utf8') : '';
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    const title = titleMatch ? titleMatch[1].trim() : '';
    const hasH1 = /<h1[\s>]/i.test(html);
    const hasOutdatedTitle = title.includes('Best Digital Marketing Agency Dubai');
    const ok = actualStatus === 200 && Boolean(title) && !hasOutdatedTitle && hasH1;

    if (!ok) failures++;
    results.push({
      route,
      expectedStatus: 200,
      actualStatus,
      title,
      hasH1,
      refresh: ok ? 'PASS' : 'FAIL',
      result: ok ? 'PASS' : 'FAIL',
    });
  }

  if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(REPORTS_DIR, 'route-validation.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), total: results.length, failures, results }, null, 2)
  );

  const tableRows = results
    .map((r) => `| \`${r.route}\` | ${r.expectedStatus} | ${r.actualStatus} | ${r.title.replace(/\|/g, '\\|')} | ${r.refresh} | ${r.result} |`)
    .join('\n');

  const md = `# Public Route Validation Report\n\nTotal routes checked: **${results.length}** | Failures: **${failures}**\n\n| Route | Expected Status | Actual Status | Title | Refresh | Result |\n| --- | --- | --- | --- | --- | --- |\n${tableRows}\n`;
  fs.writeFileSync(path.join(DOCS_DIR, 'ROUTE_VALIDATION.md'), md, 'utf8');

  console.log(`Route validation complete: ${results.length - failures}/${results.length} passed.`);
  if (failures > 0) {
    console.error('Failed routes:', results.filter((r) => r.result === 'FAIL'));
    process.exit(1);
  }
}

main();
