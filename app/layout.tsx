import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dmSans = localFont({
  src: "./fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 1000",
});

const playfair = localFont({
  src: "./fonts/playfair-display-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "400 900",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gapiafricasafaris.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "GAPI Africa Safaris",
  title: "Serengeti Safari + Zanzibar Tour | GAPI Africa Safaris",
  description:
    "Plan a private Serengeti safari and Zanzibar beach escape with local Tanzania experts, including an extra island day free. Request your custom quote.",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "GAPI Africa Safaris",
    locale: "en_TZ",
    title: "3 Days in the Serengeti. 4 Days in Zanzibar.",
    description:
      "A private Serengeti safari and Zanzibar beach escape, planned by local Tanzanian experts—with an extra Zanzibar day free.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Serengeti wildlife and the turquoise coast of Zanzibar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Serengeti Safari + Zanzibar Special Offer",
    description: "3 Serengeti days, 4 Zanzibar days, and one extra island day free.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#231b14",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
