import type { MetadataRoute } from "next";
import { itineraries } from "@/content/itineraries";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://gapiafricasafaris.com").replace(/\/$/, "");

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    { url: `${siteUrl}/itineraries`, changeFrequency: "monthly", priority: 0.9 },
    ...itineraries.map(trip => ({ url: `${siteUrl}/itineraries/${trip.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
