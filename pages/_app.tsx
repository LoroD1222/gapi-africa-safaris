import type { AppProps } from "next/app";
import localFont from "next/font/local";
import "../app/globals.css";
import "leaflet/dist/leaflet.css";

const dmSans = localFont({
  src: "../app/fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 1000",
});

const playfair = localFont({
  src: "../app/fonts/playfair-display-latin.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "400 900",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${dmSans.variable} ${playfair.variable} site-fonts`}>
      <Component {...pageProps} />
    </div>
  );
}
