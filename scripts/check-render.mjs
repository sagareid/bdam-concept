// Visual checks: horizontal overflow at 375/768/1440, console errors, hero fold at 1280x800, screenshots.
// Usage: node scripts/check-render.mjs [base-url] [out-dir]
// With no URL it serves dist/ itself (run `vite build` first).
import puppeteer from 'puppeteer';
import { preview } from 'vite';

let [base, out = '.cache/shots'] = process.argv.slice(2);
let server;
if (!base) {
  server = await preview({ preview: { port: 4173, strictPort: false }, logLevel: 'silent' });
  base = server.resolvedUrls.local[0];
}
await import('node:fs').then((fs) => fs.mkdirSync(out, { recursive: true }));
const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const report = {};
for (const [w, h] of [[375, 812], [768, 1024], [1280, 800], [1440, 900]]) {
  for (const scheme of ['light', 'dark']) {
    const page = await browser.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.setViewport({ width: w, height: h });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: scheme }, { name: 'prefers-reduced-motion', value: 'reduce' }]);
    await page.goto(base, { waitUntil: 'networkidle0' });
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll('body *')].filter((e) => {
        const b = e.getBoundingClientRect();
        return b.width > 0 && (b.right > vw + 1 || b.left < -1) && !e.closest('[role="radiogroup"]');
      }).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).slice(0, 60)}`);
      const h1 = document.querySelector('h1')?.getBoundingClientRect();
      const cta = document.querySelector('#hero .btn-primary')?.getBoundingClientRect();
      return { scrollW: document.documentElement.scrollWidth, vw, wide: wide.slice(0, 8), h1Bottom: h1?.bottom, ctaBottom: cta?.bottom };
    });
    report[`${w}-${scheme}`] = { ...r, errors };
    await page.screenshot({ path: `${out}/${w}-${scheme}-fold.png` });
    if (scheme === 'light' || w === 1440) await page.screenshot({ path: `${out}/${w}-${scheme}-full.png`, fullPage: true });
    await page.close();
  }
}
await browser.close();
await server?.close();
console.log(JSON.stringify(report, null, 1));
const problems = Object.entries(report).filter(([, r]) => r.scrollW > r.vw || r.errors.length);
console.log(problems.length ? `\n${problems.length} viewport(s) with overflow or console errors.` : '\nNo horizontal overflow and no console errors.');
console.log(`Screenshots: ${out}/`);
