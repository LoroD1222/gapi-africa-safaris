import Head from "next/head";
import type { InferGetStaticPropsType } from "next";
import LandingPage from "@/components/LandingPage";
import { phoneCountries } from "@/lib/phone-countries";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gapiafricasafaris.com";

// Keep this a static object so both Turbopack and webpack can read it.
// The static homepage needs only its small inline interaction script.
export const config = { runtime: "nodejs", unstable_runtimeJS: false };

export function getStaticProps() {
  return { props: { phoneCountries } };
}

export default function Home({ phoneCountries }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>Serengeti Safari + Zanzibar Tour | GAPI Africa Safaris</title>
        <meta name="description" content="Plan a private Serengeti safari and Zanzibar beach escape with local Tanzania experts, including an extra island day free. Request your custom quote." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={siteUrl} />
        <link rel="manifest" href="/manifest.webmanifest" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180" />
        <meta name="theme-color" content="#231b14" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content={siteUrl} />
        <meta property="og:site_name" content="GAPI Africa Safaris" />
        <meta property="og:locale" content="en_TZ" />
        <meta property="og:title" content="3 Days in the Serengeti. 4 Days in Zanzibar." />
        <meta property="og:description" content="A private Serengeti safari and Zanzibar beach escape, planned by local Tanzanian experts—with an extra Zanzibar day free." />
        <meta property="og:image" content={`${siteUrl}/og-image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Serengeti wildlife and the turquoise coast of Zanzibar" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Serengeti Safari + Zanzibar Special Offer" />
        <meta name="twitter:description" content="3 Serengeti days, 4 Zanzibar days, and one extra island day free." />
        <meta name="twitter:image" content={`${siteUrl}/og-image.jpg`} />
      </Head>
      <LandingPage phoneCountries={phoneCountries} />
    </>
  );
}
