import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';

const DIST = path.resolve('dist/client');
const OUT_DIR = path.resolve('reports/responsive/after');

const VIEWPORTS = [
  { name: '320x568', folder: 'mobile', width: 320, height: 568 },
  { name: '360x800', folder: 'mobile', width: 360, height: 800 },
  { name: '375x812', folder: 'mobile', width: 375, height: 812 },
  { name: '390x844', folder: 'mobile', width: 390, height: 844 },
  { name: '430x932', folder: 'mobile', width: 430, height: 932 },
  { name: '844x390-landscape', folder: 'landscape', width: 844, height: 390 },
  { name: '768x1024-tablet', folder: 'tablet', width: 768, height: 1024 },
  { name: '1024x768-tablet-landscape', folder: 'tablet', width: 1024, height: 768 },
  { name: '1280x720-laptop', folder: 'desktop', width: 1280, height: 720 },
  { name: '1440x900-desktop', folder: 'desktop', width: 1440, height: 900 },
  { name: '1920x1080-fhd', folder: 'desktop', width: 1920, height: 1080 },
  { name: '2560x1440-qhd', folder: 'desktop', width: 2560, height: 1440 },
];

const PAGES = [
  { route: '/', slug: 'home' },
  { route: '/contact', slug: 'contact' },
  { route: '/work', slug: 'work' },
  { route: '/products/mints-erp/request-demo', slug: 'erp-demo' },
  { route: '/products/shielddesk/early-access', slug: 'shielddesk-early-access' },
  { route: '/cyber-security/emergency-response', slug: 'emergency-response' },
  { route: '/trust', slug: 'trust' },
];

function startServer() {
  const types = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.webp': 'image/webp',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.woff2': 'font/woff2',
    '.json': 'application/json',
  };
  const server = http.createServer((req, res) => {
    const u = (req.url || '/').split('?')[0];
    let f = u === '/' ? path.join(DIST, 'index.html') : path.join(DIST, u.replace(/^\/+/, ''), 'index.html');
    if (!fs.existsSync(f)) f = path.join(DIST, u.replace(/^\/+/, ''));
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html');
    const ext = path.extname(f);
    res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function main() {
  const { server, port } = await startServer();
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const consoleErrors = [];
  page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('pageerror', (e) => consoleErrors.push(e.message));

  const results = [];
  let failures = 0;

  try {
    for (const vp of VIEWPORTS) {
      const dir = path.join(OUT_DIR, vp.folder);
      fs.mkdirSync(dir, { recursive: true });
      await page.setViewport({ width: vp.width, height: vp.height });

      for (const p of PAGES) {
        consoleErrors.length = 0;
        await page.goto(`http://127.0.0.1:${port}${p.route}`, { waitUntil: 'networkidle2', timeout: 20000 });

        const metrics = await page.evaluate(() => {
          const overflow = document.documentElement.scrollWidth > window.innerWidth;
          const firstInput = document.querySelector('main input:not([type="hidden"]), main select, main textarea');
          const firstInputTop = firstInput ? Math.round(firstInput.getBoundingClientRect().top + window.scrollY) : null;
          const inputFontSize = firstInput ? parseFloat(getComputedStyle(firstInput).fontSize) : null;
          return { overflow, firstInputTop, inputFontSize };
        });

        const shotName = `${vp.name}-${p.slug}.png`;
        if (['320x568', '390x844', '844x390-landscape', '768x1024-tablet', '1440x900-desktop'].includes(vp.name) && ['home', 'contact', 'work'].includes(p.slug)) {
          await page.screenshot({ path: path.join(dir, shotName) });
        }

        const hasError = consoleErrors.length > 0;
        const smallFontOnMobile = vp.width < 768 && metrics.inputFontSize !== null && metrics.inputFontSize < 16;
        const ok = !metrics.overflow && !hasError && !smallFontOnMobile;
        if (!ok) failures++;

        results.push({
          viewport: vp.name,
          route: p.route,
          overflow: metrics.overflow,
          firstInputTop: metrics.firstInputTop,
          inputFontSize: metrics.inputFontSize,
          errors: [...consoleErrors],
          pass: ok,
        });
      }
    }
  } finally {
    await browser.close();
    server.close();
  }

  fs.writeFileSync(
    path.resolve('reports/responsive/matrix-results.json'),
    JSON.stringify({ generatedAt: new Date().toISOString(), total: results.length, failures, results }, null, 2)
  );

  console.log(`Responsive matrix complete: ${results.length - failures}/${results.length} passed. Failures: ${failures}`);
  if (failures > 0) {
    console.error('Failures:', JSON.stringify(results.filter((r) => !r.pass), null, 2));
    process.exit(1);
  }
}

main();
