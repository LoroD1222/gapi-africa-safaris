import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://localhost:3000";
const outputDirectory = process.env.OUTPUT_DIR || "design-diff/interactions";
const browser = await chromium.launch();
const results = [];
const expectedAccommodationImages = {
  Comfort: {
    serengeti: {
      src: "/images/stay-comfort-serengeti.webp",
      alt: "Thatched-roof tented cottages among trees at Ikoma, an example of a simple safari camp",
    },
    zanzibar: {
      src: "/images/stay-comfort-zanzibar.webp",
      alt: "Small beach cottages and thatched parasols beneath Zanzibar palms",
    },
  },
  Premium: {
    serengeti: {
      src: "/images/stay-serengeti.webp",
      alt: "Canvas safari lodge with a wooden veranda",
    },
    zanzibar: {
      src: "/images/stay-zanzibar.webp",
      alt: "Zanzibar beach resort framed by palms",
    },
  },
  Luxury: {
    serengeti: {
      src: "/images/stay-luxury-serengeti.webp",
      alt: "Infinity pool and loungers overlooking the landscape at a Serengeti safari lodge",
    },
    zanzibar: {
      src: "/images/stay-luxury-zanzibar.webp",
      alt: "Aerial view of beachfront villas, palm gardens and a pier in Zanzibar",
    },
  },
};

await fs.mkdir(outputDirectory, { recursive: true });

function radio(scope, name, value) {
  return scope.locator(`input[type="radio"][name="${name}"][value="${value}"]`);
}

async function choose(scope, name, value) {
  // The transparent native input covers the full visible choice target.
  await radio(scope, name, value).check();
  assert.equal(await radio(scope, name, value).isChecked(), true, `${name}: ${value} should be selected`);
}

async function accommodationContent(page) {
  return page.locator("[data-stay-title], [data-stay-description]").allTextContents();
}

async function assertStyle(page, style) {
  assert.equal(await radio(page.locator(".stay__selector"), "stay-accommodation", style).isChecked(), true);
  assert.equal(await radio(page.locator("[data-quote-form]"), "accommodation", style).isChecked(), true);
}

async function assertStyleImages(page, style) {
  for (const place of ["serengeti", "zanzibar"]) {
    const expected = expectedAccommodationImages[style][place];
    const image = page.locator(`[data-stay-image="${place}"]`);
    await image.scrollIntoViewIfNeeded();
    assert.equal(await image.getAttribute("src"), expected.src, `${style} ${place}: the selected photo source should change`);
    assert.equal(await image.getAttribute("alt"), expected.alt, `${style} ${place}: photo alternative text should match`);
    await page.waitForFunction(({ place, src }) => {
      const image = document.querySelector(`[data-stay-image="${place}"]`);
      return image?.complete && image.naturalWidth > 0 && new URL(image.currentSrc).pathname === src;
    }, { place, src: expected.src });

  }
}

async function assertNoOverflow(page, width, stage) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 0, `${width}px ${stage}: horizontal overflow is ${overflow}px`);
}

async function assertQuoteControlsFit(form, width) {
  const clipped = await form.evaluate(element => {
    const date = element.querySelector('input[name="dates"]').getBoundingClientRect();
    return [...element.querySelectorAll(".choice-group--form .choice")].filter(choice => {
      const bounds = choice.getBoundingClientRect();
      return bounds.left < date.left - 1 || bounds.right > date.right + 1 || choice.scrollWidth > choice.clientWidth + 1;
    }).map(choice => choice.innerText.trim());
  });
  assert.deepEqual(clipped, [], `${width}px: quote choices should fit the form's content width`);
}

async function assertConfirmation(page) {
  const done = page.locator("[data-quote-done]");
  const heading = done.getByRole("heading", { name: "Enquiry sent successfully." });
  await heading.waitFor();
  assert.equal(await heading.evaluate(element => element === document.activeElement), true);
  assert.equal(await done.innerText(), "Enquiry sent successfully.");
  assert.equal(await done.locator("a, button, dl").count(), 0);
  assert.equal(await done.locator("svg path").evaluate(path => getComputedStyle(path).animationName), "draw-enquiry-tick");
  assert.equal(await page.locator("[data-quote-form]").isVisible(), false);
}

async function runAtWidth(width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  page.setDefaultTimeout(15_000);
  const errors = [];
  const submissions = [];
  let failNextSubmission = true;
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  // Exercise the complete email submission flow without sending a real email.
  await page.route("**/api/enquiry", async (route) => {
    if (failNextSubmission) {
      failNextSubmission = false;
      await route.fulfill({ json: { ok: false, error: "Please try again." } });
      return;
    }
    submissions.push(route.request().postDataJSON());
    await route.fulfill({ status: 202, contentType: "application/json", body: JSON.stringify({ ok: true, id: `test-${submissions.length}` }) });
  });
  // No test should navigate to or send a real inquiry to WhatsApp.
  await page.route("https://wa.me/**", (route) => route.abort());

  try {
    const response = await page.goto(base, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200, `${base} should serve the homepage successfully`);
    await page.evaluate(() => document.fonts.ready);
    const stay = page.locator(".stay__selector");
    const form = page.locator("[data-quote-form]");
    const done = page.locator("[data-quote-done]");
    const next = form.getByRole("button", { name: "Next: Contact details" });
    const submit = form.getByRole("button", { name: "Send My Request" });
    const details = {
      dates: "2027-10-01",
      adults: "3",
      children: "1",
      safariDays: "5",
      budget: "EUR 4,000–5,000",
      destinations: ["Ngorongoro Crater", "Tarangire National Park"],
      accommodation: "Comfort",
      kilimanjaro: "Yes",
      name: "Alex Safari",
      email: "alex.safari@example.com",
      guestCountry: "FR",
      phone: "+44 7700 900123",
      message: "We enjoy birdwatching & beach walks.\nPlease suggest a relaxed itinerary.",
    };

    await assertStyle(page, "Premium");
    await assertStyleImages(page, "Premium");
    const premiumContent = await accommodationContent(page);
    assert.equal(premiumContent.length, 4, "Both accommodation cards should have a title and description");
    assert.ok(premiumContent.includes("Kubu Kubu Lodge"));
    assert.ok(premiumContent.includes("Nungwi / Kendwa"));

    // Native radio groups support arrows and one tab stop for the selected item.
    await radio(stay, "stay-accommodation", "Premium").focus();
    await page.keyboard.press("ArrowRight");
    await assertStyle(page, "Luxury");
    assert.equal(await radio(stay, "stay-accommodation", "Luxury").evaluate((element) => element === document.activeElement), true);
    await page.keyboard.press("Tab");
    assert.notEqual(await page.evaluate(() => document.activeElement?.getAttribute("name")), "stay-accommodation");
    await page.keyboard.press("Shift+Tab");
    assert.equal(await radio(stay, "stay-accommodation", "Luxury").evaluate((element) => element === document.activeElement), true);
    await page.keyboard.press("ArrowLeft");
    await assertStyle(page, "Premium");

    // Dispatch consecutive real radio click events before image requests settle.
    await page.evaluate(() => {
      for (const style of ["Comfort", "Luxury", "Premium", "Comfort", "Luxury"]) {
        document.querySelector(`input[name="stay-accommodation"][value="${style}"]`).click();
      }
    });
    await assertStyle(page, "Luxury");
    await assertStyleImages(page, "Luxury");

    const contentByStyle = {};
    for (const style of ["Comfort", "Luxury", "Premium"]) {
      await choose(stay, "stay-accommodation", style);
      await assertStyle(page, style);
      await assertStyleImages(page, style);
      contentByStyle[style] = await accommodationContent(page);
      if (style !== "Premium") {
        for (let index = 0; index < premiumContent.length; index += 1) {
          assert.notEqual(contentByStyle[style][index], premiumContent[index], `${style}: each accommodation title and description should change`);
        }
      }
      await page.locator("#stay").screenshot({ path: `${outputDirectory}/stay-${style.toLowerCase()}-${width}.png`, animations: "disabled" });
    }
    assert.deepEqual(contentByStyle.Premium, premiumContent, "Returning to Premium should restore the original content");
    assert.notDeepEqual(contentByStyle.Comfort, contentByStyle.Luxury);

    await choose(form, "accommodation", "Comfort");
    await assertStyle(page, "Comfort");
    await assertStyleImages(page, "Comfort");
    assert.deepEqual(await accommodationContent(page), contentByStyle.Comfort, "The form should update the accommodation cards too");
    await assertNoOverflow(page, width, "selected accommodation");
    await page.locator("#stay").screenshot({ path: `${outputDirectory}/stay-comfort-${width}.png`, animations: "disabled" });

    await page.getByRole("link", { name: "Ask About Kilimanjaro" }).click();
    assert.equal(new URL(page.url()).hash, "#quote");
    await assertQuoteControlsFit(form, width);
    assert.equal(await radio(form, "kilimanjaro", "Yes").isChecked(), true);
    await assertStyle(page, "Comfort");

    await next.click();
    assert.equal(await form.getAttribute("data-step"), "1", "Required travel details should prevent advancing");
    assert.equal(await form.locator('input[name="dates"]').evaluate((element) => element.validity.valueMissing), true);
    await form.locator('input[name="dates"]').fill(details.dates);
    await form.locator('input[name="adults"]').fill(details.adults);
    await form.locator('input[name="children"]').fill(details.children);
    const safariDays = form.getByRole("spinbutton", { name: "Total safari days (optional)" });
    const budget = form.getByRole("textbox", { name: "Estimated total budget (optional)" });
    const guestCountry = form.getByRole("combobox", { name: "Your country or region (optional)" });
    const destinations = details.destinations.map(name => form.getByRole("checkbox", { name }));
    await safariDays.fill("2");
    await next.click();
    assert.equal(await form.getAttribute("data-step"), "1");
    assert.equal(await safariDays.evaluate(element => element.validity.rangeUnderflow), true);
    await safariDays.fill(details.safariDays);
    await budget.fill(details.budget);
    for (const destination of destinations) await destination.check();
    await next.click();
    assert.equal(await form.getAttribute("data-step"), "2");
    let summary = await form.locator("[data-quote-summary]").innerText();
    for (const value of [details.dates, details.adults, details.children, details.accommodation]) {
      assert.ok(summary.includes(value), `Step-two summary should show ${value}`);
    }
    assert.match(summary, /Kilimanjaro/i);
    for (const value of [`${details.safariDays} safari days`, details.budget, ...details.destinations]) {
      assert.ok(summary.includes(value), `Step-two summary should show ${value}`);
    }

    await submit.click();
    assert.equal(await done.isVisible(), false, "Missing required contact fields should prevent preparing the request");
    await form.locator('input[name="name"]').fill(details.name);
    await form.locator('input[name="email"]').fill("invalid-email");
    await submit.click();
    assert.equal(await done.isVisible(), false, "Invalid email should prevent preparing the request");
    assert.equal(await form.locator('input[name="email"]').evaluate((element) => element.validity.typeMismatch), true);
    await form.locator('input[name="email"]').fill(details.email);
    await guestCountry.selectOption(details.guestCountry);
    const phone = form.locator('input[name="phone"]');
    await submit.click();
    assert.equal(await phone.evaluate((element) => element.validity.valueMissing), true);
    const country = form.locator("[data-whatsapp-country]");
    const options = country.locator("option[data-dial-code]");
    assert.ok(await options.count() >= 245);
    assert.ok(await options.evaluateAll(items => items.every(item =>
      /\p{Regional_Indicator}{2}/u.test(item.textContent) && /^\+\d+$/.test(item.dataset.dialCode))));
    await country.selectOption("CA");
    await phone.fill("+1 613 555 0123");
    assert.equal(await country.inputValue(), "CA");
    await country.selectOption("US");
    assert.equal(await phone.inputValue(), "+1 613 555 0123");
    assert.equal(await country.inputValue(), "US");
    await country.selectOption("BT");
    assert.equal(await phone.inputValue(), "+975 613 555 0123");
    await phone.fill("+255 755 002 800");
    assert.equal(await country.inputValue(), "TZ");
    await country.selectOption("GB");
    assert.equal(await phone.inputValue(), "+44 755 002 800");
    await phone.fill(details.phone);
    assert.equal(await country.inputValue(), "GB");
    assert.equal(await guestCountry.inputValue(), details.guestCountry);
    await form.locator('textarea[name="message"]').fill(details.message);

    await form.getByRole("button", { name: "Back", exact: true }).click();
    assert.equal(await form.getAttribute("data-step"), "1");
    for (const name of ["dates", "adults", "children"]) {
      assert.equal(await form.locator(`input[name="${name}"]`).inputValue(), details[name]);
    }
    assert.equal(await safariDays.inputValue(), details.safariDays);
    assert.equal(await budget.inputValue(), details.budget);
    for (const destination of destinations) assert.equal(await destination.isChecked(), true);
    await assertStyle(page, "Comfort");
    assert.equal(await radio(form, "kilimanjaro", "Yes").isChecked(), true);
    await next.click();
    for (const name of ["name", "email", "phone"]) {
      assert.equal(await form.locator(`input[name="${name}"]`).inputValue(), details[name]);
    }
    assert.equal(await guestCountry.inputValue(), details.guestCountry);
    assert.equal(await form.locator('textarea[name="message"]').inputValue(), details.message);
    await submit.click();
    await form.getByText("Please try again.", { exact: true }).waitFor();
    assert.equal(await done.isVisible(), false);
    await submit.click();
    await assertConfirmation(page);
    assert.equal(submissions.length, 1, "The quote form should submit once through the enquiry API");
    assert.deepEqual(submissions[0], {
      source: "homepage-quote",
      tripTitle: "Serengeti Safari + Zanzibar Special Offer",
      dates: details.dates,
      adults: details.adults,
      children: details.children,
      safariDays: details.safariDays,
      budget: details.budget,
      destinations: details.destinations,
      accommodation: details.accommodation,
      kilimanjaro: details.kilimanjaro,
      name: details.name,
      email: details.email,
      guestCountry: details.guestCountry,
      phone: details.phone,
      message: details.message,
      website: "",
    });
    await assertNoOverflow(page, width, "prepared request");
    await done.screenshot({ path: `${outputDirectory}/request-ready-${width}.png`, animations: "disabled" });

    await page.getByRole("link", { name: "Get My Free Quote", exact: true }).first().click();
    assert.equal(await form.isVisible(), true);
    assert.equal(await form.getAttribute("data-step"), "1");
    assert.equal(await done.isVisible(), false);
    for (const name of ["dates", "adults", "children", "name", "email", "phone"]) {
      assert.equal(await form.locator(`input[name="${name}"]`).inputValue(), details[name]);
    }
    details.dates = "2028-02-01";
    details.adults = "4";
    details.children = "0";
    details.accommodation = "Luxury";
    details.kilimanjaro = "No";
    details.phone = "+255 755 002 800";
    details.message = "";
    await form.locator('input[name="dates"]').fill(details.dates);
    await form.locator('input[name="adults"]').fill(details.adults);
    await form.locator('input[name="children"]').fill(details.children);
    await safariDays.clear();
    await budget.clear();
    for (const destination of destinations) await destination.uncheck();
    await choose(form, "accommodation", details.accommodation);
    await choose(form, "kilimanjaro", details.kilimanjaro);
    await assertStyle(page, details.accommodation);
    await assertStyleImages(page, details.accommodation);
    await next.click();
    summary = await form.locator("[data-quote-summary]").innerText();
    assert.ok(summary.includes(details.dates));
    assert.ok(summary.includes(details.accommodation));
    await guestCountry.selectOption("");
    await form.locator('input[name="phone"]').fill(details.phone);
    await form.locator('textarea[name="message"]').fill(details.message);
    await submit.click();
    await assertConfirmation(page);
    assert.equal(submissions.length, 2, "Editing and resending should create a second API submission");
    assert.equal(submissions[1].dates, details.dates);
    assert.equal(submissions[1].accommodation, details.accommodation);
    assert.equal(submissions[1].kilimanjaro, details.kilimanjaro);
    assert.equal(submissions[1].safariDays, "");
    assert.equal(submissions[1].budget, "");
    assert.deepEqual(submissions[1].destinations, []);
    assert.equal(submissions[1].guestCountry, "");

    await page.getByRole("link", { name: "Get My Free Quote", exact: true }).first().click();
    assert.equal(await form.isVisible(), true, "A quote CTA should reopen a prepared request");
    assert.equal(await form.getAttribute("data-step"), "1");
    assert.equal(await done.isVisible(), false);
    assert.equal(await form.locator('input[name="dates"]').inputValue(), details.dates);
    await assertStyle(page, details.accommodation);

    const faq = page.locator(".faq-item").nth(1);
    const faqButton = faq.getByRole("button");
    const expanded = await faqButton.getAttribute("aria-expanded");
    await faqButton.focus();
    await page.keyboard.press("Enter");
    assert.equal(await faqButton.getAttribute("aria-expanded"), expanded === "true" ? "false" : "true");
    assert.equal(await faq.locator("p").isVisible(), expanded !== "true");
    await page.keyboard.press("Enter");
    assert.equal(await faqButton.getAttribute("aria-expanded"), expanded);

    await assertNoOverflow(page, width, "final state");
    assert.deepEqual(errors, [], `${width}px: browser errors`);
    results.push({ width, passed: true, accommodationSync: true, accommodationImages: true, rapidImageSwitching: true, photoCredits: true, keyboard: true, formValidation: true, resendSubmission: true, completePayload: true, editAndReopen: true, contextualCta: true, faq: true, browserErrors: errors });
    console.log(`${width}px: accommodation text/photos, keyboard, Resend API submission, payload, editing, CTA and FAQ passed`);
  } catch (error) {
    await page.screenshot({ path: `${outputDirectory}/failure-${width}.png` }).catch(() => {});
    throw error;
  } finally {
    await page.close();
  }
}

try {
  for (const width of [1440, 894, 375, 320]) await runAtWidth(width);
  await fs.writeFile(`${outputDirectory}/summary.json`, JSON.stringify({ base, results }, null, 2));
  console.log(`Interaction regression checks passed at ${results.map(({ width }) => width).join(", ")}px.`);
} finally {
  await browser.close();
}
