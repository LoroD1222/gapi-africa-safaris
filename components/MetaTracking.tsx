import { consentCookie, metaPixelId } from "@/lib/meta-settings";

// Lives outside Next's hydration root so the static homepage can use it too.
export default function MetaTracking() {
  if (!metaPixelId) return null;
  return <>
    <div className="measurement-settings" hidden data-measurement-settings><button type="button" aria-controls="measurement-choice">Cookie settings</button></div>
    <aside id="measurement-choice" className="measurement-choice" aria-label="Advertising cookies" hidden>
      <strong>Advertising cookies</strong>
      <p>May we share page visits, enquiry confirmations and browser identifiers with Meta to measure our ads?</p>
      <div><button type="button" data-choice="allow">Allow</button><button type="button" data-choice="decline">Decline</button></div>
    </aside>
    <script defer src="/meta-measurement.js" data-pixel-id={metaPixelId} data-cookie={consentCookie} />
  </>;
}
