import { Head, Html, Main, NextScript } from "next/document";
import MetaTracking from "@/components/MetaTracking";

export default function Document() {
  return (
    <Html lang="en">
      <Head />
      <body>
        <Main />
        <MetaTracking />
        <NextScript />
      </body>
    </Html>
  );
}
