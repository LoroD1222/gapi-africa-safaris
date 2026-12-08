import { isIP } from "node:net";
import type { NextApiRequest } from "next";
import { consentCookie, metaPixelId } from "./meta-settings";

// The same event ID identifies the browser and server Lead after the portal confirms the save.
export async function sendMetaLead(request: NextApiRequest, id: string, ip: string) {
  const token = process.env.META_CONVERSIONS_ACCESS_TOKEN;
  const agent = request.headers["user-agent"];
  if (!token || !metaPixelId || !agent || request.cookies[consentCookie] !== "allow") return;

  try {
    const source = new URL("/", process.env.NEXT_PUBLIC_SITE_URL || "https://safari.gapiafricasafaris.com");
    if (request.headers.referer) {
      const referrer = new URL(request.headers.referer);
      if (referrer.origin === "https://landing.gapiafricasafaris.com" && request.headers.host === referrer.host) {
        source.host = referrer.host;
      }
      if (referrer.origin === source.origin && /^\/itineraries\/[a-z0-9-]+\/?$/.test(referrer.pathname)) {
        source.pathname = referrer.pathname;
      }
    }
    const response = await fetch(`https://graph.facebook.com/v25.0/${metaPixelId}/events`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(2500),
      body: JSON.stringify({ data: [{
        event_name: "Lead",
        event_id: id,
        event_time: Math.floor(Date.now() / 1000),
        action_source: "website",
        event_source_url: source.href,
        user_data: {
          client_user_agent: agent,
          client_ip_address: isIP(ip) ? ip : undefined,
          fbp: request.cookies._fbp,
          fbc: request.cookies._fbc,
        },
      }] }),
    });
    if (!response.ok) console.warn("Meta Lead delivery returned HTTP", response.status);
  } catch {
    // A measurement failure must never turn an accepted enquiry into an error.
    console.warn("Meta Lead delivery did not complete.");
  }
}
