import { chromium } from "playwright";
import fs from "node:fs";

const base = process.env.BASE_URL || "http://localhost:3000";
const widths = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920];
const browser = await chromium.launch();
const results = [];
fs.mkdirSync("design-diff/responsive", { recursive: true });

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const consoleErrors = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));

  await page.goto(base, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: ".section,footer{content-visibility:visible!important}" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(500);
  await page.waitForFunction(() => [...document.images].every((image) => image.complete));
  await page.evaluate(() => document.querySelector("nextjs-portal")?.remove());

  const metrics = await page.evaluate((viewportWidth) => {
    const root = document.documentElement;
    const brokenImages = [...document.images]
      .filter((image) => image.complete && image.naturalWidth === 0)
      .map((image) => image.getAttribute("src"));
    const emptyLinks = [...document.querySelectorAll("a")]
      .filter((link) => !link.getAttribute("href"))
      .map((link) => link.textContent?.trim());
    const smallTargets = viewportWidth <= 414
      ? [...document.querySelectorAll("a, button, input, textarea")]
          .filter((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            const clipped = style.clipPath !== "none" || style.clip !== "auto";
            return !clipped && style.visibility !== "hidden" && style.display !== "none" && rect.width > 0 && rect.height > 0 && (rect.width < 44 || rect.height < 44);
          })
          .map((element) => ({
            element: element.tagName.toLowerCase(),
            label: (element.getAttribute("aria-label") || element.textContent || element.getAttribute("name") || "").trim().slice(0, 80),
            width: Math.round(element.getBoundingClientRect().width),
            height: Math.round(element.getBoundingClientRect().height),
          }))
      : [];
    return {
      clientWidth: root.clientWidth,
      scrollWidth: root.scrollWidth,
      scrollHeight: root.scrollHeight,
      horizontalOverflow: root.scrollWidth - root.clientWidth,
      brokenImages,
      emptyLinks,
      smallTargets,
    };
  }, width);

  await page.screenshot({ path: `design-diff/responsive/home-${width}.png`, fullPage: true });
  results.push({ width, ...metrics, consoleErrors });
  await page.close();
}

const interactionPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await interactionPage.goto(base, { waitUntil: "networkidle" });

const luxury = interactionPage.locator('input[name="stay-accommodation"][value="Luxury"]');
await luxury.check();
const accommodationChoiceWorks = await luxury.isChecked()
  && await interactionPage.locator('input[name="accommodation"][value="Luxury"]').isChecked()
  && (await interactionPage.locator('[data-stay-title="serengeti"]').textContent()).includes("Luxury");

const secondFaq = interactionPage.locator(".faq-item").nth(1).locator("button");
await secondFaq.click();
const faqWorks = (await secondFaq.getAttribute("aria-expanded")) === "true";

await interactionPage.locator("#quote").scrollIntoViewIfNeeded();
await interactionPage.getByRole("button", { name: "Next: Contact details" }).click();
const requiredValidationWorks = await interactionPage.getByRole("heading", { name: "Tell us about your trip." }).isVisible();
await interactionPage.locator('input[name="dates"]').fill("2027-07-01");
await interactionPage.getByRole("button", { name: "Next: Contact details" }).click();
const stepTwoWorks = await interactionPage.getByRole("heading", { name: "How can we reach you?" }).isVisible();
await interactionPage.locator('input[name="name"]').fill("Test Traveller");
await interactionPage.locator('input[name="email"]').fill("traveller@example.com");
await interactionPage.locator('input[name="phone"]').fill("+255 755 002 800");
let payload;
await interactionPage.route("**/api/enquiry", async route => {
  payload = route.request().postDataJSON();
  await route.fulfill({ json: { ok: true, id: "test-enquiry" } });
});
await interactionPage.getByRole("button", { name: "Send My Request" }).click();
await interactionPage.getByRole("heading", { name: "Enquiry sent successfully." }).waitFor();
const confirmationWorks = (await interactionPage.locator("[data-quote-done]").innerText()) === "Enquiry sent successfully.";
const completeRequestWorks = payload.dates === "2027-07-01" && payload.accommodation === "Luxury" && payload.adults === "2";

const interactions = { accommodationChoiceWorks, faqWorks, requiredValidationWorks, stepTwoWorks, confirmationWorks, completeRequestWorks };
await interactionPage.close();
await browser.close();

const report = { results, interactions };
fs.writeFileSync("design-diff/responsive/summary.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

const pagesPass = results.every((result) => result.horizontalOverflow === 0 && result.brokenImages.length === 0 && result.emptyLinks.length === 0 && result.consoleErrors.length === 0 && result.smallTargets.length === 0);
const interactionsPass = Object.values(interactions).every(Boolean);
process.exit(pagesPass && interactionsPass ? 0 : 1);
