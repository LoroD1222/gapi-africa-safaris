import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const [, , route = "/", widthArg = "1440", heightArg = "1000", nameArg = "page", scrollArg = "0"] = process.argv;
const width = Number(widthArg);
const height = Number(heightArg);
const base = process.env.BASE_URL || "http://localhost:3000";
const outputDir = "design-diff/review";
fs.mkdirSync(outputDir, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
await page.goto(base + route, { waitUntil: "networkidle", timeout: 45_000 });
await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}" });
await page.evaluate(async () => { await document.fonts.ready; document.querySelector("nextjs-portal")?.remove(); });
await page.evaluate((scrollY) => window.scrollTo(0, scrollY), Number(scrollArg));
await page.waitForTimeout(1_000);
const output = path.join(outputDir, `${nameArg}-${width}.png`);
await page.screenshot({ path: output, fullPage: false });
await browser.close();
console.log(output);
