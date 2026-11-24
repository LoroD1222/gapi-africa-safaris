import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const [, , route = '/', refPath, widthArg = '1440', selector] = process.argv;
if (!refPath) {
  console.error('Usage: node scripts/compare.mjs <route> <reference.png> [width] [css-selector]');
  process.exit(2);
}
const width = Number(widthArg);
const base = process.env.BASE_URL || 'http://localhost:3000';
const scale = Number(process.env.SCALE || 1);
const maxDiff = Number(process.env.MAX_DIFF || 3);
const outDir = 'design-diff';
fs.mkdirSync(outDir, { recursive: true });
const name = `${path.basename(refPath, '.png')}-${width}${selector ? '-' + selector.replace(/[^a-z0-9]/gi, '') : ''}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: scale });
await page.goto(base + route, { waitUntil: 'networkidle' });
await page.addStyleTag({
  content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}.section,footer{content-visibility:visible!important}',
});
await page.evaluate(async () => {
  await document.fonts.ready;
  // scroll to trigger lazy images, then back to top
  for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 200)); }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(500);
await page.waitForFunction(() => [...document.images].every((img) => img.complete));
await page.evaluate(() => document.querySelector('nextjs-portal')?.remove());

const actualPath = path.join(outDir, `${name}-actual.png`);
if (selector) await page.locator(selector).first().screenshot({ path: actualPath });
else await page.screenshot({ path: actualPath, fullPage: true });
await browser.close();

const ref = PNG.sync.read(fs.readFileSync(refPath));
const act = PNG.sync.read(fs.readFileSync(actualPath));
const w = Math.min(ref.width, act.width);
const h = Math.min(ref.height, act.height);
const crop = (img) => { const out = new PNG({ width: w, height: h }); PNG.bitblt(img, out, 0, 0, w, h, 0, 0); return out; };
const a = crop(ref), b = crop(act);
const diff = new PNG({ width: w, height: h });
const badPixels = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.1 });
const diffPath = path.join(outDir, `${name}-diff.png`);
fs.writeFileSync(diffPath, PNG.sync.write(diff));

const mismatchPercent = Number(((badPixels / (w * h)) * 100).toFixed(2));
const result = {
  route, width, selector: selector || null, mismatchPercent,
  refSize: `${ref.width}x${ref.height}`, actualSize: `${act.width}x${act.height}`,
  heightDifference: act.height - ref.height,
  widthDifference: act.width - ref.width,
  actualImage: actualPath, diffImage: diffPath,
  pass: mismatchPercent <= maxDiff && Math.abs(act.height - ref.height) <= 10,
};
console.log(JSON.stringify(result, null, 2));
process.exit(result.pass ? 0 : 1);
