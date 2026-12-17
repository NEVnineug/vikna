// Usage: node tools/shoot.mjs <outdir> <path> [widths=1440,820,390] [full=1]
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, path = '/', widthsArg = '1440,820,390', full = '1'] = process.argv.slice(2);
const base = process.env.BASE || 'http://127.0.0.1:8765';
const browser = await chromium.launch();
for (const w of widthsArg.split(',').map(Number)) {
  const page = await browser.newPage({ viewport: { width: w, height: w > 1000 ? 900 : w > 600 ? 1100 : 844 }, deviceScaleFactor: 1 });
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push('PAGEERROR ' + e.message));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  // reveal everything for full screenshots
  await page.evaluate(async () => {
    document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-in'));
    document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
    for (let y = 0; y < document.body.scrollHeight; y += 450) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 4000); })));
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  const name = `${out}/${(path.replace(/\//g, '_') || '_')}-${w}.png`;
  await page.screenshot({ path: name, fullPage: full === '1' });
  const h = await page.evaluate(() => document.body.scrollHeight);
  const overflow = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1 && getComputedStyle(e).position !== 'fixed').slice(0, 5).map((e) => e.className || e.tagName));
  console.log(name, 'h=', h, errs.filter((e) => !/ytimg|ERR_|Failed to load resource/.test(e)).length ? errs : '', overflow.length ? 'OVERFLOW:' + overflow.join(' | ') : '');
  await page.close();
}
await browser.close();
