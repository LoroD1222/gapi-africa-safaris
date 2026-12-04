import { consentCookie, metaPixelId } from "@/lib/meta-settings";

// Lives outside Next's hydration root so the static homepage can use it too.
export default function MetaTracking() {
  if (!metaPixelId) return null;
  return <>
    <details className="measurement-settings" hidden data-measurement-settings>
      <summary>Cookie settings</summary>
      <div className="measurement-choice">
        <strong>Advertising cookies</strong>
        <p>May we share page visits, enquiry confirmations and browser identifiers with Meta to measure our ads?</p>
        <div><button type="button" data-choice="allow">Allow</button><button type="button" data-choice="decline">Decline</button></div>
      </div>
    </details>
    <script defer src="/meta-measurement.js" data-pixel-id={metaPixelId} data-cookie={consentCookie} />
  </>;
}
