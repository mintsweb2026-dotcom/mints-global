import http from 'http';
import fs from 'fs';
import path from 'path';
import puppeteer from 'puppeteer';

const DIST_CLIENT = path.resolve(process.cwd(), 'dist/client');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST_CLIENT, urlPath === '/' ? 'index.html' : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        const clean = urlPath.replace(/^\/+|\/+$/g, '');
        const flat = path.join(DIST_CLIENT, `${clean}.html`);
        const idx = path.join(DIST_CLIENT, clean, 'index.html');
        filePath = fs.existsSync(flat) ? flat : fs.existsSync(idx) ? idx : path.join(DIST_CLIENT, 'index.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function run() {
  const { server, port } = await startStaticServer();
  const base = `http://127.0.0.1:${port}`;
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const failures = [];

  try {
    const page = await browser.newPage();

    // 1. /version.json check
    const versionRes = await page.goto(`${base}/version.json`);
    const versionJson = await versionRes.json();
    if (!versionJson.commit || !versionJson.timestamp) {
      failures.push('version.json missing commit or timestamp');
    }

    // 2. Service card destinations check
    const expectedServices = [
      { route: '/cyber-security', prefix: '/cyber-security/', minCount: 6 },
      { route: '/digital-marketing', prefix: '/digital-marketing/', minCount: 6 },
      { route: '/software-development', prefix: '/software-development/', minCount: 6 },
    ];
    for (const check of expectedServices) {
      await page.goto(`${base}${check.route}`, { waitUntil: 'networkidle0' });
      const hrefs = await page.$$eval('section a[aria-label^="Explore "]', (els) =>
        els.map((a) => a.getAttribute('href') || '')
      );
      if (hrefs.length < check.minCount) {
        failures.push(`${check.route}: expected >=${check.minCount} service links, got ${hrefs.length}`);
      }
      for (const href of hrefs) {
        if (!href.startsWith(check.prefix) || href === '/contact') {
          failures.push(`${check.route}: invalid service link ${href}`);
        }
      }
    }

    // 3. /about#leadership fragment check
    await page.goto(`${base}/about#leadership`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 300));
    const leadershipTop = await page.evaluate(() => {
      const el = document.getElementById('leadership');
      if (!el) return null;
      return { top: el.getBoundingClientRect().top, vh: window.innerHeight };
    });
    if (!leadershipTop || leadershipTop.top > leadershipTop.vh) {
      failures.push(`/about#leadership failed to scroll into view: ${JSON.stringify(leadershipTop)}`);
    }

    // 4. Context-aware service enquiry preselection
    await page.goto(`${base}/contact?service=offensive-security`, { waitUntil: 'networkidle0' });
    const cyberState = await page.evaluate(() => ({
      h1: document.querySelector('h1')?.textContent?.trim(),
      selected: document.querySelector('#c-type')?.value,
      bodyText: document.body.innerText,
    }));
    if (cyberState.selected !== 'Security Assessment' || !cyberState.h1?.includes('cybersecurity assessment')) {
      failures.push(`/contact?service=offensive-security mismatch: ${JSON.stringify(cyberState)}`);
    }

    await page.goto(`${base}/contact?service=erp-solutions`, { waitUntil: 'networkidle0' });
    const erpSelected = await page.$eval('#c-type', (el) => el.value);
    if (erpSelected !== 'Software Development') {
      failures.push(`/contact?service=erp-solutions mismatch: ${erpSelected}`);
    }

    await page.goto(`${base}/contact?service=unknown-invalid-slug`, { waitUntil: 'networkidle0' });
    const fallbackSelected = await page.$eval('#c-type', (el) => el.value);
    if (fallbackSelected !== 'General Enquiry') {
      failures.push(`/contact?service=unknown-invalid-slug did not fall back: ${fallbackSelected}`);
    }

    console.log('Phase 10 regression suite complete.', { version: versionJson.commit, failures });
    if (failures.length > 0) process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
