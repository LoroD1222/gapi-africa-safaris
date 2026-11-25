import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://localhost:3000";
const outputDirectory = process.env.OUTPUT_DIR || "design-diff/itinerary-enquiry";
const allowedExternalOrigins = new Set(["https://tile.openstreetmap.org"]);
const trips = [
  { slug: "kilimanjaro-northern-circuit", title: "10-Day Kilimanjaro Northern Circuit", category: "Kilimanjaro", accommodation: false },
  { slug: "northern-tanzania-wildlife-culture", title: "6-Day Northern Tanzania Wildlife & Culture", category: "Safari", accommodation: true },
  { slug: "kilimanjaro-machame-day-hike", title: "1-Day Kilimanjaro Machame Hike", category: "Day trip", accommodation: false },
  { slug: "zanzibar-stone-town-beach", title: "7-Day Zanzibar Stone Town & Beach Escape", category: "Zanzibar", accommodation: true },
  { slug: "serengeti-zanzibar-seven-days", title: "7-Day Serengeti Safari & Zanzibar Escape", category: "Combo", accommodation: true },
  { slug: "tanzania-safari-zanzibar-honeymoon", title: "10-Day Tanzania Safari & Zanzibar Honeymoon", category: "Combo", accommodation: true },
];

function expectedMessage(trip, details) {
  return [
    "Hello GAPI Africa Safaris, I would like to enquire about this itinerary.",
    "",
    `Itinerary: ${trip.title}`,
    `Category: ${trip.category}`,
    `Travel dates: ${details.dates}`,
    `Adults: ${details.adults}`,
    `Children: ${details.children}`,
    ...(trip.accommodation ? [`Accommodation style: ${details.accommodation}`] : []),
    `Name: ${details.name}`,
    `Email: ${details.email}`,
    `Notes: ${details.notes || "None"}`,
    "",
    "Please confirm availability and a personalised quote. This is an enquiry, not a confirmed booking.",
  ].join("\n");
}

async function assertReview(card, trip, details) {
  const review = card.locator("[data-enquiry-review]");
  await review.waitFor({ state: "visible" });
  assert.equal(await card.locator("form").count(), 0);
  assert.equal(await review.getByRole("heading", { name: "Review your enquiry" }).evaluate((element) => element === document.activeElement), true, "Review receives keyboard focus");
  assert.match(await review.innerText(), /Nothing has been sent yet/);

  const whatsapp = new URL(await review.locator("[data-enquiry-whatsapp]").getAttribute("href"));
  assert.equal(whatsapp.origin, "https://wa.me");
  assert.equal(whatsapp.pathname, "/255755002863");
  const message = whatsapp.searchParams.get("text");
  assert.equal(message, expectedMessage(trip, details), "WhatsApp includes every current value with exact newline separators");
  assert.ok(message.includes("\n"));
  assert.equal(message.includes("\\n"), false);
  assert.doesNotMatch(message, /\b(?:null|undefined)\b/);

  const email = new URL(await review.locator("[data-enquiry-email]").getAttribute("href"));
  assert.equal(email.protocol, "mailto:");
  assert.equal(email.pathname, "info@gapiafricasafaris.com");
  assert.equal(email.searchParams.get("subject"), `Itinerary enquiry: ${trip.title}`);
  assert.equal(email.searchParams.get("body"), message, "Email and WhatsApp use the same complete enquiry");
  const expectedReview = {
    "Travel dates": details.dates,
    Adults: details.adults,
    Children: details.children,
    ...(trip.accommodation ? { "Accommodation style": details.accommodation } : {}),
    Name: details.name,
    Email: details.email,
    Notes: details.notes || "None",
  };
  const actualReview = await review.locator("dl").evaluate((element) => Object.fromEntries(
    Array.from(element.children).map((row) => [row.querySelector("dt").textContent, row.querySelector("dd").textContent]),
  ));
  assert.deepEqual(actualReview, expectedReview);
  if (!trip.accommodation) assert.doesNotMatch(message, /Accommodation/);
}

async function assertBounds(page, card, width, stage) {
  const geometry = await card.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const controls = Array.from(element.querySelectorAll('input:not([type="radio"]):not([name="website"]), textarea, button, a')).map((control) => {
      const box = control.getBoundingClientRect();
      return { tag: control.tagName, left: box.left, right: box.right, width: box.width, height: box.height };
    });
    return { left: rect.left, right: rect.right, overflow: element.scrollWidth - element.clientWidth, controls };
  });
  assert.ok(geometry.left >= -1 && geometry.right <= width + 1, `${stage}: card stays inside ${width}px viewport`);
  assert.ok(geometry.overflow <= 0, `${stage}: form does not overflow horizontally`);
  for (const control of geometry.controls) {
    assert.ok(control.left >= geometry.left && control.right <= geometry.right, `${stage}: ${control.tag} stays within the form`);
    assert.ok(control.height >= 44, `${stage}: ${control.tag} has a 44px target`);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 0, `${stage}: page has ${overflow}px horizontal overflow`);
}

async function screenshotCard(page, card, path) {
  // Tall element screenshots are stitched; a sticky page-level nav can otherwise
  // be painted across the isolated card. Hide it only while taking the image.
  const screenshotStyle = await page.addStyleTag({ content: 'nav[aria-label="Trip sections"] { visibility: hidden !important; }' });
  try {
    await page.mouse.move(0, 0);
    await card.screenshot({ path, animations: "disabled" });
  } finally {
    await screenshotStyle.evaluate((element) => element.remove());
  }
}

async function validateRequiredAndRanges(card) {
  const submit = card.getByRole("button", { name: "Review my enquiry" });
  const field = (name) => card.locator(`[name="${name}"]`);
  for (const name of ["dates", "adults", "children", "name", "email"]) {
    assert.equal(await field(name).evaluate((element) => element.required), true, `${name} uses native required validation`);
  }
  await submit.click();
  assert.equal(await field("dates").evaluate((element) => element.validity.valueMissing), true);
  await field("dates").fill("   ");
  await submit.click();
  assert.equal(await field("dates").evaluate((element) => element.validity.patternMismatch), true, "Whitespace-only dates are rejected");
  await field("dates").fill("Flexible");
  await field("name").fill("   ");
  await submit.click();
  assert.equal(await field("name").evaluate((element) => element.validity.patternMismatch), true, "Whitespace-only names are rejected");
  await field("name").fill("Alex Safari");
  await field("email").fill("not-an-email");
  await submit.click();
  assert.equal(await field("email").evaluate((element) => element.validity.typeMismatch), true);
  await field("email").fill("alex@example.com");

  for (const [name, value, reason] of [
    ["adults", "0", "rangeUnderflow"], ["adults", "25", "rangeOverflow"], ["adults", "1.5", "stepMismatch"],
    ["children", "-1", "rangeUnderflow"], ["children", "13", "rangeOverflow"], ["children", "0.5", "stepMismatch"],
  ]) {
    await field(name).fill(value);
    await submit.click();
    assert.equal(await field(name).evaluate((element, property) => element.validity[property], reason), true, `${name} rejects ${value}`);
    assert.equal(await card.locator("[data-enquiry-review]").count(), 0, "Invalid form must not enter review");
    await field(name).fill(name === "adults" ? "2" : "0");
  }
}

const browser = await chromium.launch();
const results = [];
await fs.mkdir(outputDirectory, { recursive: true });

try {
  for (const width of [1440, 320]) {
    for (const trip of trips) {
      const page = await browser.newPage({ viewport: { width, height: 1000 }, reducedMotion: "reduce" });
      page.setDefaultTimeout(15_000);
      const errors = [];
      const failedRequests = [];
      const externalRequests = [];
      const writes = [];
      const submissions = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => { if (message.type() === "error") errors.push(`${message.text()}${message.location().url ? ` (${message.location().url})` : ""}`); });
      page.on("requestfailed", (request) => failedRequests.push(`${request.url()}: ${request.failure()?.errorText}`));
      page.on("request", (request) => { if (!["GET", "HEAD"].includes(request.method())) writes.push(`${request.method()} ${request.url()}`); });
      await page.route("**/*", async (route) => {
        const url = new URL(route.request().url());
        if (["http:", "https:"].includes(url.protocol) && url.origin !== new URL(base).origin && !allowedExternalOrigins.has(url.origin)) {
          externalRequests.push(url.href);
          await route.abort();
        } else {
          await route.continue();
        }
      });
      await page.route("**/api/enquiry", async (route) => {
        submissions.push(route.request().postDataJSON());
        await route.fulfill({ status: 202, contentType: "application/json", body: JSON.stringify({ ok: true, id: `test-${submissions.length}` }) });
      });

      try {
        const response = await page.goto(`${base}/itineraries/${trip.slug}#enquire`, { waitUntil: "networkidle" });
        assert.equal(response?.status(), 200, `${trip.slug} should load`);
        await page.evaluate(() => document.fonts.ready);
        const card = page.locator("[data-itinerary-enquiry]");
        const field = (name) => card.locator(`[name="${name}"]`);
        const submit = card.getByRole("button", { name: "Review my enquiry" });
        await submit.waitFor({ state: "visible" });
        await assertBounds(page, card, width, "Form");
        const labels = await card.locator('input:not([name="website"]), textarea').evaluateAll((elements) => elements.every((element) => element.id && element.labels.length > 0));
        assert.equal(labels, true, "Every field has an explicit associated label");
        assert.equal(await card.getByRole("radio").count(), trip.accommodation ? 3 : 0, `${trip.category} accommodation choices`);
        if (trip.accommodation) {
          assert.equal(await card.getByRole("radio", { name: "Premium", exact: true }).isChecked(), true);
          await card.getByRole("radio", { name: "Premium", exact: true }).focus();
          await page.keyboard.press("ArrowRight");
          assert.equal(await card.getByRole("radio", { name: "Luxury", exact: true }).isChecked(), true, "Native arrow selection works");
        }
        if (trip.category === "Safari") await validateRequiredAndRanges(card);

        const details = {
          dates: "September 2027 / flexible + 2 days",
          adults: "3",
          children: "1",
          accommodation: "Luxury",
          name: "Alex & Sam O’Neill",
          email: "alex.safari+family@example.com",
          notes: "Ages: 7 & 10. Birdwatching + beach walks.\nPlease quote transfers too: 100% flexible.",
        };
        for (const name of ["dates", "adults", "children", "name", "email", "notes"]) await field(name).fill(details[name]);
        if (trip.accommodation) await card.getByRole("radio", { name: details.accommodation, exact: true }).check();
        if (trip.category === "Safari" || trip.category === "Kilimanjaro") await screenshotCard(page, card, `${outputDirectory}/${trip.category.toLowerCase()}-form-${width}.png`);
        await submit.click();
        await assertReview(card, trip, details);
        await assertBounds(page, card, width, "Review");
        if (trip.category === "Safari" || trip.category === "Kilimanjaro") await screenshotCard(page, card, `${outputDirectory}/${trip.category.toLowerCase()}-review-${width}.png`);

        await card.getByRole("button", { name: "Send enquiry" }).click();
        await card.getByRole("heading", { name: "Enquiry sent" }).waitFor();
        assert.equal(submissions.length, 1, "The itinerary form should submit once through the enquiry API");
        assert.deepEqual(submissions[0], {
          source: "itinerary",
          tripTitle: trip.title,
          category: trip.category,
          dates: details.dates,
          adults: details.adults,
          children: details.children,
          accommodation: trip.accommodation ? details.accommodation : "",
          name: details.name,
          email: details.email,
          message: details.notes,
          website: "",
        });

        await card.getByRole("button", { name: "Edit enquiry" }).click();
        await field("dates").waitFor({ state: "visible" });
        assert.equal(await field("dates").evaluate((element) => element === document.activeElement), true, "Editing returns focus to travel dates");
        for (const name of ["dates", "adults", "children", "name", "email", "notes"]) assert.equal(await field(name).inputValue(), details[name], `Edit preserves ${name}`);
        if (trip.accommodation) assert.equal(await card.getByRole("radio", { name: "Luxury", exact: true }).isChecked(), true);
        const updated = { ...details, dates: "Flexible", adults: "2", children: "0", accommodation: "Comfort", name: "Jamie Explorer", email: "jamie@example.com", notes: "" };
        for (const name of ["dates", "adults", "children", "name", "email", "notes"]) await field(name).fill(updated[name]);
        if (trip.accommodation) await card.getByRole("radio", { name: "Comfort", exact: true }).check();
        await submit.click();
        await assertReview(card, trip, updated);
        await card.getByRole("button", { name: "Send enquiry" }).click();
        await card.getByRole("heading", { name: "Enquiry sent" }).waitFor();
        assert.equal(submissions.length, 2, "An edited itinerary enquiry should be sent through the API again");
        assert.equal(submissions[1].dates, updated.dates);
        assert.equal(submissions[1].email, updated.email);
        assert.equal(await page.evaluate(() => localStorage.length), 0, "No personal data is stored in localStorage");
        assert.deepEqual(writes, [`POST ${base}/api/enquiry`, `POST ${base}/api/enquiry`], "Only the two expected enquiry API writes occur");
        assert.deepEqual(externalRequests, [], "No unexpected third-party requests or real messages are made");
        assert.deepEqual(failedRequests, [], "All local resources load successfully");
        assert.deepEqual(errors, [], "No browser errors");
        results.push({ slug: trip.slug, width, passed: true });
        console.log(`PASS ${width}px ${trip.category}: ${trip.slug} via Resend API`);
      } finally {
        await page.close();
      }
    }
  }
  await fs.writeFile(`${outputDirectory}/summary.json`, `${JSON.stringify(results, null, 2)}\n`);
  console.log(`Verified ${results.length} itinerary/viewport combinations. Screenshots: ${outputDirectory}`);
} finally {
  await browser.close();
}
