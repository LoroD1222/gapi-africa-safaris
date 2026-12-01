import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://localhost:3000";
const output = process.env.OUTPUT_DIR || "design-diff/itineraries";
const browser = await chromium.launch();
const routes = [
  ["kilimanjaro-northern-circuit", 10],
  ["northern-tanzania-wildlife-culture", 6],
  ["kilimanjaro-machame-day-hike", 1],
  ["zanzibar-stone-town-beach", 7],
  ["serengeti-zanzibar-seven-days", 7],
  ["tanzania-safari-zanzibar-honeymoon", 10],
];
const results = [];
await fs.mkdir(output, { recursive: true });

async function noOverflow(page, label) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(extra <= 0, `${label}: ${extra}px horizontal overflow`);
}
async function loadImages(page) {
  // Scroll each visible image into the viewport so lazy images really load.
  for (const image of await page.locator("img:visible").all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate(image => image.decode());
    assert.ok(await image.evaluate(image => image.naturalWidth > 0));
  }
}

try {
  for (const width of [1440, 768, 375, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 960 }, reducedMotion: "reduce" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto(`${base}/itineraries`);
    await page.waitForFunction(() => document.querySelector("#__NEXT_DATA__"));
    assert.equal(await page.locator("[data-trip-card]").count(), 6);
    const categoryGroup = page.getByRole("group", { name: "Filter itineraries by category" });
    for (const [category, count] of [["Kilimanjaro",1], ["Safari",1], ["Day trip",1], ["Zanzibar",1], ["Safari + beach",2]]) {
      await categoryGroup.getByRole("button", { name: category, exact: true }).click();
      await page.waitForFunction(count => document.querySelectorAll("[data-trip-card]").length === count, count);
      assert.equal(await categoryGroup.getByRole("button", { name: category, exact: true }).getAttribute("aria-pressed"), "true");
    }
    await categoryGroup.getByRole("button", { name: "All journeys" }).click();
    await page.getByRole("searchbox").fill("no-match-xyz");
    await page.getByRole("heading", { name: "No journeys found" }).waitFor();
    await page.getByRole("button", { name: "Show all journeys" }).click();
    await page.getByRole("searchbox").fill("Ngorongoro");
    assert.equal(await page.locator("[data-trip-card]").count(), 2);
    await page.getByRole("searchbox").fill("");
    await loadImages(page);
    await noOverflow(page, `${width} directory`);
    await page.evaluate(() => window.scrollTo(0,0));
    await page.screenshot({ path: `${output}/directory-${width}.png`, fullPage: true });

    for (const [slug, count] of routes) {
      const response = await page.goto(`${base}/itineraries/${slug}`);
      assert.equal(response.status(), 200, slug);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("[data-itinerary-day]").count(), count);
      assert.equal(await page.locator("[data-itinerary-day][open]").count(), 1);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://gapiafricasafaris.com/itineraries/${slug}`);
      assert.ok(await page.locator('meta[name="description"]').getAttribute("content"));
      const schema = await page.locator('script[type="application/ld+json"]').textContent();
      assert.equal(JSON.parse(schema)["@graph"][0].itinerary.itemListElement.length, count);
      const routePanel = page.getByLabel("Your trip route");
      await routePanel.getByLabel("Interactive GAPI trip route map").waitFor();
      assert.equal(await routePanel.locator("ol button").count(), count, `${slug}: one route stop per day`);
      await routePanel.locator(".leaflet-interactive").nth(count - 1).waitFor();
      assert.ok(await routePanel.locator(".leaflet-interactive").count() >= count, `${slug}: route markers render`);
      const firstDay = page.locator('[data-itinerary-day="1"]');
      assert.ok(await firstDay.locator("img").count() >= 1, `${slug}: contextual day photography renders`);
      assert.ok(await firstDay.locator("svg").count() >= 3, `${slug}: activity checks render`);
      assert.equal(await firstDay.locator("summary svg").count(), 1, `${slug}: accordion chevron renders`);
      if (slug !== "kilimanjaro-machame-day-hike") {
        assert.equal(await firstDay.getByText(/Day 1 · Accommodation/).locator("svg").count(), 1, `${slug}: accommodation icon renders`);
        assert.equal(await firstDay.getByRole("button", { name: /Meal plan confirmed in quote/i }).locator("svg").count(), 2, `${slug}: meal icons render`);
        assert.equal(await firstDay.getByRole("group", { name: /Day 1 accommodation options/i }).getByRole("button", { pressed: true }).locator("svg").count(), 1, `${slug}: accommodation tier icon renders`);
        assert.match(await firstDay.innerText(), /Options based on your packages:/);
        assert.match(await firstDay.innerText(), /1 \/ 3/);
        const accommodationPhoto = firstDay.locator("figure img").last();
        const initialAccommodationPhoto = await accommodationPhoto.getAttribute("src");
        const activeStay = firstDay.getByRole("group", { name: /Day 1 accommodation options/i }).getByRole("button", { pressed: true });
        const activeTier = (await activeStay.innerText()).split("\n")[0].trim().toLowerCase();
        await firstDay.getByRole("button", { name: new RegExp(`Next ${activeTier} accommodation image`, "i") }).click();
        assert.notEqual(await accommodationPhoto.getAttribute("src"), initialAccommodationPhoto, `${slug}: next accommodation image changes`);
        assert.match(await firstDay.innerText(), /2 \/ 3/);
        await firstDay.getByRole("button", { name: new RegExp(`Previous ${activeTier} accommodation image`, "i") }).click();
        assert.equal(await accommodationPhoto.getAttribute("src"), initialAccommodationPhoto, `${slug}: previous accommodation image restores`);
        const mealButton = firstDay.getByRole("button", { name: /Meal plan confirmed in quote/i });
        await mealButton.click();
        assert.equal(await mealButton.getAttribute("aria-expanded"), "true");
        assert.match(await firstDay.innerText(), /dietary arrangements/);
        await mealButton.click();
      } else {
        assert.equal(await firstDay.getByText(/Day 1 · Accommodation/).count(), 0, `${slug}: no overnight accommodation is promised`);
      }

      if (width === 1440 && slug === "kilimanjaro-northern-circuit") {
        await routePanel.getByRole("button", { name: "Open map" }).click();
        const mapDialog = page.getByRole("dialog", { name: "Explore this journey" });
        await mapDialog.waitFor();
        assert.equal(await mapDialog.getByRole("button", { name: "Close interactive map" }).evaluate(element => element === document.activeElement), true);
        assert.equal(await mapDialog.getByLabel("Interactive GAPI trip route map").count(), 1);
        await page.keyboard.press("Escape");
        await mapDialog.waitFor({ state: "detached" });
      }

      const gallery = page.getByLabel("Trip photo gallery");
      const photo = gallery.locator("figure img");
      const initialPhoto = await photo.getAttribute("src");
      await gallery.getByRole("button", { name: "Next photo" }).click();
      await page.waitForFunction(initial => document.querySelector('[aria-label="Trip photo gallery"] figure img').getAttribute("src") !== initial, initialPhoto);
      await photo.evaluate(image => image.decode());
      await gallery.getByRole("button", { name: "Previous photo" }).click();
      assert.equal(await photo.getAttribute("src"), initialPhoto);
      const thumbs = gallery.getByRole("button", { name: /^Show photo/ });
      await thumbs.last().click();
      assert.equal(await thumbs.last().getAttribute("aria-pressed"), "true");
      await thumbs.first().click();

      if (count > 1) {
        await page.getByRole("button", { name: "Show all days", exact: true }).click();
        assert.equal(await page.locator("[data-itinerary-day][open]").count(), count);
      }
      await page.getByRole("button", { name: "Collapse all days", exact: true }).click();
      assert.equal(await page.locator("[data-itinerary-day][open]").count(), 0);
      const lastStop = routePanel.locator("ol button").last();
      await lastStop.scrollIntoViewIfNeeded();
      const routeScrollY = await page.evaluate(() => window.scrollY);
      await lastStop.click();
      assert.equal(await lastStop.getAttribute("aria-pressed"), "true");
      if (width <= 900) {
        assert.equal(await page.locator("[data-itinerary-day][open]").count(), 0, "Selecting a mobile stop keeps the day list closed");
        assert.ok(Math.abs(await page.evaluate(() => window.scrollY) - routeScrollY) <= 1, "Selecting a mobile stop keeps the page in place");
        await routePanel.getByRole("button", { name: `Open day ${count}`, exact: false }).click();
      }
      assert.equal(await page.locator(`[data-itinerary-day="${count}"]`).getAttribute("open"), "");
      await page.locator(`[data-itinerary-day="${count}"] summary`).focus();
      await page.keyboard.press("Enter");
      assert.equal(await page.locator("[data-itinerary-day][open]").count(), 0);
      await page.locator('[data-itinerary-day="1"] summary').click();
      const faq = page.locator("#trip-faq details").first();
      await faq.locator("summary").click();
      assert.equal(await faq.getAttribute("open"), "");
      await faq.locator("summary").click();
      await loadImages(page);
      await noOverflow(page, `${width} ${slug}`);
      if (slug === "northern-tanzania-wildlife-culture" || width === 1440) {
        await page.evaluate(() => window.scrollTo(0,0));
        await page.screenshot({ path: `${output}/${slug}-${width}.png`, fullPage: true });
      }
      results.push({ width, slug, days: count, passed: true });
    }
    await page.goto(`${base}/`);
    await noOverflow(page, `${width} homepage`);
    const entry = page.locator(".itineraries-nav-link");
    assert.ok(await entry.isVisible());
    const headerBoxes = await page.locator(".hero__logo, .hero__header-actions").evaluateAll(elements => elements.map(element => { const r = element.getBoundingClientRect(); return { left:r.left, right:r.right }; }));
    assert.ok(headerBoxes[0].right <= headerBoxes[1].left, `${width}: homepage header overlap`);
    assert.equal(errors.length, 0, `${width}: browser errors ${errors.join(" | ")}`);
    await page.close();
  }
  const page = await browser.newPage();
  const sitemap = await page.request.get(`${base}/sitemap.xml`);
  const xml = await sitemap.text();
  for (const [slug] of routes) assert.ok(xml.includes(`/itineraries/${slug}`));
  const missing = await page.goto(`${base}/itineraries/does-not-exist`);
  assert.equal(missing.status(), 404);
  await page.close();
  await fs.writeFile(`${output}/summary.json`, JSON.stringify({ base, passed: true, results }, null, 2));
  console.log(`PASS: route maps, real day photos/icons, accommodation carousels, meal cards, galleries, day controls, keyboard, FAQ, metadata, images, sitemap and 404. ${results.length} route/viewport checks.`);
} finally { await browser.close(); }
