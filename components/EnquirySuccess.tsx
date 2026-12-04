import type { Ref } from "react";

export default function EnquirySuccess({ heading: Heading, headingRef }: {
  heading: "h2" | "h3";
  headingRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <div className="enquiry-success">
      <svg aria-hidden="true" width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="32" fill="currentColor" fillOpacity=".1" />
        <path d="m17 32 10 10 20-21" pathLength="1" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Heading ref={headingRef} tabIndex={-1}>Enquiry sent successfully.</Heading>
    </div>
  );
}
