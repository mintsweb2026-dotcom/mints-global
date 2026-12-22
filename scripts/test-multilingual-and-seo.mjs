import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer';

const DIST = path.resolve('dist/client');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const u = (req.url || '/').split('?')[0];
  let f = u === '/' ? path.join(DIST, 'index.html') : path.join(DIST, u.replace(/^\/+/, ''), 'index.html');
  if (!fs.existsSync(f)) f = path.join(DIST, u.replace(/^\/+/, ''));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(DIST, 'index.html');
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});

server.listen(0, '127.0.0.1', async () => {
  const port = server.address().port;
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));

  try {
    await page.setViewport({ width: 390, height: 844 });
    for (const r of ['/', '/?lang=ar', '/?lang=de', '/europe-services']) {
      errors.length = 0;
      await page.goto(`http://127.0.0.1:${port}${r}`, { waitUntil: 'networkidle2', timeout: 15000 });
      const res = await page.evaluate(() => ({
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        h1: document.querySelector('h1')?.innerText?.replace(/\s+/g, ' ').trim(),
        titleCount: document.querySelectorAll('title').length,
        descCount: document.querySelectorAll('meta[name="description"]').length,
        docHeight: document.documentElement.scrollHeight,
      }));
      console.log(r, '=>', JSON.stringify(res), '| errors:', errors.length);
      if (errors.length > 0) throw new Error(`Console errors on ${r}: ${JSON.stringify(errors)}`);
      if (res.titleCount !== 1 || res.descCount !== 1) throw new Error(`Metadata count mismatch on ${r}`);
    }

    await page.setViewport({ width: 844, height: 390 });
    await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: 'networkidle2', timeout: 15000 });
    const landscape = await page.evaluate(() => {
      const cta = document.querySelector('[data-primary-cta] a');
      const rect = cta ? cta.getBoundingClientRect() : null;
      return { ctaBottom: rect ? Math.round(rect.bottom) : null, viewportHeight: window.innerHeight };
    });
    console.log('844x390 landscape CTA:', JSON.stringify(landscape));
  } finally {
    await browser.close();
    server.close();
  }
});
