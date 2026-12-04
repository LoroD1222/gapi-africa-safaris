import type { NextApiRequest, NextApiResponse } from "next";
import { Resend } from "resend";
import { sendMetaLead } from "@/lib/meta-lead";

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
  name: string;
  email: string;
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
  return { payload };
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
    ["Name", payload.name],
    ["Email", payload.email],
    ...(payload.phone ? [["WhatsApp", payload.phone]] : []),
    ["Notes", payload.message || "None"],
  ];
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

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.GAPI_ENQUIRY_EMAIL || "info@gapiafricasafaris.com";
  if (!apiKey || !from) {
    console.error("Resend is not configured: RESEND_API_KEY and RESEND_FROM_EMAIL are required.");
    return response.status(503).json({ ok: false, error: "Email delivery is temporarily unavailable. Please contact GAPI on WhatsApp." });
  }

  const details = rows(parsed.payload);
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
      replyTo: parsed.payload.email,
      subject: `GAPI enquiry: ${parsed.payload.tripTitle}`,
      text,
      html,
    });
    if (error) {
      console.error("Resend delivery failed", error);
      return response.status(502).json({ ok: false, error: "We could not send your enquiry. Please try again or contact GAPI on WhatsApp." });
    }
    if (data?.id) await sendMetaLead(request, data.id, getIp(request));
    return response.status(202).json({ ok: true, id: data?.id });
  } catch (error) {
    console.error("Resend request failed", error);
    return response.status(502).json({ ok: false, error: "We could not send your enquiry. Please try again or contact GAPI on WhatsApp." });
  }
}
