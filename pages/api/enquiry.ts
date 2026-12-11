import { randomUUID } from "node:crypto";
import type { NextApiRequest, NextApiResponse } from "next";
import { Resend } from "resend";
import { additionalSafariDestinations, includedSafariDays } from "@/lib/homepage-quote";
import { sendMetaLead } from "@/lib/meta-lead";
import { consentCookie } from "@/lib/meta-settings";
import { phoneCountries } from "@/lib/phone-countries";

type EnquirySource = "homepage-quote" | "itinerary";
type EnquiryPayload = {
  source: EnquirySource;
  tripTitle: string;
  category?: string;
  dates: string;
  adults: string;
  children: string;
  accommodation?: string;
  kilimanjaro?: string;
  safariDays?: string;
  budget?: string;
  destinations?: string[];
  name: string;
  email: string;
  guestCountry?: string;
  phone?: string;
  message?: string;
  website?: string;
};

type ApiResult = { ok: true; id?: string } | { ok: false; error: string };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedAccommodation = new Set(["Comfort", "Premium", "Luxury"]);
const allowedKilimanjaro = new Set(["Yes", "No", ""]);
const attempts = new Map<string, number[]>();

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] || character);
}

function getIp(request: NextApiRequest) {
  const forwarded = request.headers["x-forwarded-for"];
  if (typeof forwarded === "string") return forwarded.split(",")[0].trim();
  if (Array.isArray(forwarded)) return forwarded[0] || "unknown";
  return request.socket.remoteAddress || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const cutoff = now - 10 * 60 * 1000;
  const recent = (attempts.get(ip) || []).filter(timestamp => timestamp > cutoff);
  if (recent.length >= 5) return true;
  recent.push(now);
  attempts.set(ip, recent);
  return false;
}

function parsePayload(body: unknown): { payload?: EnquiryPayload; error?: string } {
  if (!body || typeof body !== "object" || Array.isArray(body)) return { error: "Invalid request." };
  const input = body as Record<string, unknown>;
  const source = clean(input.source, 30) as EnquirySource;
  const payload: EnquiryPayload = {
    source,
    tripTitle: clean(input.tripTitle, 180),
    category: clean(input.category, 80),
    dates: clean(input.dates, 120),
    adults: clean(input.adults, 3),
    children: clean(input.children, 3),
    accommodation: clean(input.accommodation, 30),
    kilimanjaro: clean(input.kilimanjaro, 10),
    name: clean(input.name, 100),
    email: clean(input.email, 254).toLowerCase(),
    phone: clean(input.phone, 40),
    message: clean(input.message, 1600),
    website: clean(input.website, 200),
  };

  if (!new Set<EnquirySource>(["homepage-quote", "itinerary"]).has(payload.source)) return { error: "Invalid enquiry source." };
  if (!payload.tripTitle || !payload.dates || !payload.name || !payload.email) return { error: "Please complete all required fields." };
  if (source === "homepage-quote" && !/^\+[1-9]\d{6,14}$/.test((payload.phone ?? "").replace(/[ ().-]/g, ""))) {
    return { error: "Enter a WhatsApp number with its international country code." };
  }
  if (!emailPattern.test(payload.email)) return { error: "Please enter a valid email address." };

  const adults = Number(payload.adults);
  const children = Number(payload.children);
  if (!Number.isInteger(adults) || adults < 1 || adults > 24) return { error: "Adults must be between 1 and 24." };
  if (!Number.isInteger(children) || children < 0 || children > 12) return { error: "Children must be between 0 and 12." };
  if (payload.accommodation && !allowedAccommodation.has(payload.accommodation)) return { error: "Invalid accommodation preference." };
  if (payload.kilimanjaro && !allowedKilimanjaro.has(payload.kilimanjaro)) return { error: "Invalid Kilimanjaro preference." };

  if (source === "homepage-quote") {
    const safariDays = typeof input.safariDays === "string" ? input.safariDays.trim() : "";
    const totalSafariDays = Number(safariDays);
    if (safariDays && (!Number.isSafeInteger(totalSafariDays) || totalSafariDays < includedSafariDays)) {
      return { error: `Enter at least ${includedSafariDays} total safari days as a whole number.` };
    }
    payload.safariDays = safariDays && String(totalSafariDays);
    payload.budget = clean(input.budget, 100);

    const countryCode = typeof input.guestCountry === "string" ? input.guestCountry.trim() : "";
    if (countryCode) {
      const country = phoneCountries.find(({ iso }) => iso === countryCode);
      if (!country) return { error: "Choose a valid country or region." };
      payload.guestCountry = country.name;
    }

    const destinations = input.destinations ?? [];
    if (!Array.isArray(destinations) || destinations.some(destination => !additionalSafariDestinations.includes(destination))) {
      return { error: "Choose valid additional destinations." };
    }
    payload.destinations = additionalSafariDestinations.filter(destination => destinations.includes(destination));
  }
  return { payload };
}

function quotePreferenceRows(payload: EnquiryPayload) {
  const preferences: [string, string | undefined][] = [
    ["Total safari days", payload.safariDays],
    ["Estimated total budget", payload.budget],
    ["Additional destinations", payload.destinations?.join(", ")],
    ["Guest country or region", payload.guestCountry],
  ];
  return preferences.filter((row): row is [string, string] => Boolean(row[1]));
}

function rows(payload: EnquiryPayload) {
  return [
    ["Source", payload.source === "homepage-quote" ? "Homepage Serengeti + Zanzibar quote" : "Itinerary page"],
    ["Trip", payload.tripTitle],
    ...(payload.category ? [["Category", payload.category]] : []),
    ["Travel dates", payload.dates],
    ["Adults", payload.adults],
    ["Children", payload.children],
    ...(payload.accommodation ? [["Accommodation", payload.accommodation]] : []),
    ...(payload.kilimanjaro ? [["Kilimanjaro add-on", payload.kilimanjaro]] : []),
    ...quotePreferenceRows(payload),
    ["Name", payload.name],
    ["Email", payload.email],
    ...(payload.phone ? [["WhatsApp", payload.phone]] : []),
    ["Notes", payload.message || "None"],
  ];
}

async function savePortalEnquiry(payload: EnquiryPayload, request: NextApiRequest, formKey: string) {
  const consent = request.cookies[consentCookie] === "allow";
  const referrer = request.headers.referer;
  const page = referrer && URL.canParse(referrer) ? new URL(referrer) : undefined;
  const tags = page?.host === request.headers.host ? page?.searchParams : undefined;
  const notes = [
    payload.source === "homepage-quote" ? "Homepage quote request" : "Itinerary enquiry",
    payload.category && `Category: ${payload.category}`,
    payload.accommodation && `Accommodation: ${payload.accommodation}`,
    payload.kilimanjaro && `Kilimanjaro add-on: ${payload.kilimanjaro}`,
    ...quotePreferenceRows(payload).map(([label, value]) => `${label}: ${value}`),
    payload.message,
  ].filter(Boolean).join("\n");

  const result = await fetch("https://safari-digital-portal.vercel.app/api/inquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Portal-Key": formKey },
    redirect: "error",
    signal: AbortSignal.timeout(12000),
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      interested_in: payload.tripTitle,
      travel_dates: payload.dates,
      travellers: `Adults: ${payload.adults}, Children: ${payload.children || "0"}`,
      message: notes,
      utm_source: tags?.get("utm_source"),
      utm_medium: tags?.get("utm_medium"),
      utm_campaign: tags?.get("utm_campaign"),
      fbclid: consent ? tags?.get("fbclid") : undefined,
      fbc: consent ? request.cookies._fbc : undefined,
      fbp: consent ? request.cookies._fbp : undefined,
    }),
  });
  if (!result.ok || (await result.json().catch(() => null))?.ok !== true) {
    throw new Error(`Portal rejected the enquiry (HTTP ${result.status}).`);
  }
}

async function sendEnquiryEmail(payload: EnquiryPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.GAPI_ENQUIRY_EMAIL || "info@gapiafricasafaris.com";
  if (!apiKey || !from) {
    console.error("Resend is not configured: RESEND_API_KEY and RESEND_FROM_EMAIL are required.");
    return;
  }

  const details = rows(payload);
  const text = details.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;max-width:680px;color:#243138">
      <h1 style="font-size:24px">New GAPI trip enquiry</h1>
      <p>A visitor submitted an enquiry through gapiafricasafaris.com.</p>
      <table style="width:100%;border-collapse:collapse">
        ${details.map(([label, value]) => `<tr><th style="padding:10px;border-bottom:1px solid #e5e5e5;text-align:left;vertical-align:top">${escapeHtml(label)}</th><td style="padding:10px;border-bottom:1px solid #e5e5e5;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}
      </table>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: payload.email,
      subject: `GAPI enquiry: ${payload.tripTitle}`,
      text,
      html,
    }, { signal: AbortSignal.timeout(5000) });
    if (error) {
      console.error("Enquiry email notification failed", error.name);
      return;
    }
    return data?.id;
  } catch {
    console.error("Enquiry email notification did not complete.");
  }
}

export default async function handler(request: NextApiRequest, response: NextApiResponse<ApiResult>) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ ok: false, error: "Method not allowed." });
  }

  const parsed = parsePayload(request.body);
  if (!parsed.payload) return response.status(422).json({ ok: false, error: parsed.error || "Invalid enquiry." });
  if (parsed.payload.website) return response.status(200).json({ ok: true });
  if (isRateLimited(getIp(request))) return response.status(429).json({ ok: false, error: "Too many requests. Please wait a few minutes and try again." });

  const formKey = process.env.GAPI_PORTAL_FORM_KEY;
  if (!formKey) {
    console.error("GAPI portal form key is missing.");
    return response.status(503).json({ ok: false, error: "Enquiries are temporarily unavailable. Please contact GAPI on WhatsApp." });
  }
  try {
    await savePortalEnquiry(parsed.payload, request, formKey);
  } catch (error) {
    console.error("GAPI portal delivery failed", error instanceof Error ? error.message : "Unknown error");
    return response.status(502).json({ ok: false, error: "We could not confirm your enquiry. Please try again or contact GAPI on WhatsApp." });
  }

  // The portal already saved the enquiry. An email notification failure must not invite a second submission.
  const eventId = (await sendEnquiryEmail(parsed.payload)) || randomUUID();
  await sendMetaLead(request, eventId, getIp(request));
  return response.status(202).json({ ok: true, id: eventId });
}
