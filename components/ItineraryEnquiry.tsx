"use client";

import { useEffect, useId, useRef, useState, type SubmitEvent } from "react";
import styles from "./ItineraryEnquiry.module.css";

type ItineraryEnquiryProps = {
  title: string;
  category: string;
};

const accommodationStyles = ["Comfort", "Premium", "Luxury"] as const;

export default function ItineraryEnquiry({ title, category }: ItineraryEnquiryProps) {
  const id = useId();
  const datesInput = useRef<HTMLInputElement>(null);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const focusRequest = useRef<"dates" | "review" | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [dates, setDates] = useState("");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [accommodation, setAccommodation] = useState<(typeof accommodationStyles)[number]>("Premium");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");
  const [deliveryState, setDeliveryState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [deliveryMessage, setDeliveryMessage] = useState("");

  const normalizedCategory = category.toLowerCase();
  const hasAccommodation = !/kilimanjaro|\bkili\b|day[\s-]*trip/.test(normalizedCategory)
    && /safari|zanzibar|combo|combination/.test(normalizedCategory);

  useEffect(() => {
    if (focusRequest.current === "review") reviewHeading.current?.focus();
    if (focusRequest.current === "dates") datesInput.current?.focus();
    focusRequest.current = null;
  }, [reviewing, deliveryState]);

  const enquiryDetails = [
    ["Travel dates", dates.trim()],
    ["Adults", adults],
    ["Children", children],
    ...(hasAccommodation ? [["Accommodation style", accommodation]] : []),
    ["Name", name.trim()],
    ["Email", email.trim()],
    ["Notes", notes.trim() || "None"],
  ];
  const message = [
    "Hello GAPI Africa Safaris, I would like to enquire about this itinerary.",
    "",
    `Itinerary: ${title}`,
    `Category: ${category}`,
    ...enquiryDetails.map(([label, value]) => `${label}: ${value}`),
    "",
    "Please confirm availability and a personalised quote. This is an enquiry, not a confirmed booking.",
  ].join("\n");
  const whatsappHref = `https://wa.me/255755002863?text=${encodeURIComponent(message)}`;
  const emailHref = `mailto:info@gapiafricasafaris.com?subject=${encodeURIComponent(`Itinerary enquiry: ${title}`)}&body=${encodeURIComponent(message)}`;

  function prepareEnquiry(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    focusRequest.current = "review";
    setReviewing(true);
  }

  function editEnquiry() {
    focusRequest.current = "dates";
    setDeliveryState("idle");
    setDeliveryMessage("");
    setReviewing(false);
  }

  async function sendEnquiry() {
    setDeliveryState("sending");
    setDeliveryMessage("Sending your enquiry securely…");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "itinerary",
          tripTitle: title,
          category,
          dates,
          adults,
          children,
          accommodation: hasAccommodation ? accommodation : "",
          name,
          email,
          message: notes,
          website,
        }),
      });
      const result = await response.json().catch(() => ({})) as { ok?: boolean; error?: string; id?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "We could not send your enquiry. Please try again.");
      if (result.id) window.dispatchEvent(new CustomEvent("gapi:enquiry-sent", { detail: result.id }));
      focusRequest.current = "review";
      setDeliveryState("sent");
      setDeliveryMessage("Your enquiry was sent successfully.");
    } catch (error) {
      setDeliveryState("error");
      setDeliveryMessage(error instanceof Error ? error.message : "We could not send your enquiry. Please try again or contact GAPI on WhatsApp.");
    }
  }

  return (
    <div className={styles.card} data-itinerary-enquiry>
      <p className={styles.screenReaderOnly} role="status" aria-live="polite">
        {deliveryState === "sent" ? "Your enquiry has been sent to GAPI Africa Safaris." : reviewing ? "Enquiry ready to review. Nothing has been sent." : "Enter your travel preferences to prepare an enquiry."}
      </p>
      {reviewing ? (
        <section aria-labelledby={`${id}-review-title`} data-enquiry-review>
          <p className={styles.eyebrow}>{deliveryState === "sent" ? "Thank you" : "Your travel plans"}</p>
          <h3 className={styles.heading} id={`${id}-review-title`} ref={reviewHeading} tabIndex={-1}>
            {deliveryState === "sent" ? "Enquiry sent" : "Review your enquiry"}
          </h3>
          <p className={styles.intro}>{deliveryState === "sent" ? "Your trip details have been emailed to GAPI Africa Safaris. Our local team will reply to the email address you provided." : "Nothing has been sent yet. Check your details, then send your enquiry securely to GAPI."}</p>
          <p className={styles.tripTitle}>{title}</p>
          <dl className={styles.review}>
            {enquiryDetails.map(([label, value]) => (
              <div className={styles.reviewRow} key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            {deliveryState !== "sent" && <button className={styles.primary} type="button" onClick={sendEnquiry} disabled={deliveryState === "sending"} data-enquiry-send>{deliveryState === "sending" ? "Sending…" : "Send enquiry"}</button>}
            <a className={styles.secondary} href={whatsappHref} target="_blank" rel="noopener noreferrer" data-enquiry-whatsapp>
              {deliveryState === "sent" ? "Also message us on WhatsApp" : "Use WhatsApp instead"} <span className={styles.screenReaderOnly}>(opens a new tab)</span>
            </a>
            {deliveryState !== "sent" && <a className={styles.secondary} href={emailHref} data-enquiry-email>Use your email app instead</a>}
            <button className={styles.edit} type="button" onClick={editEnquiry} data-enquiry-edit>Edit enquiry</button>
          </div>
          <p className={`${styles.deliveryStatus} ${deliveryState === "error" ? styles.deliveryError : deliveryState === "sent" ? styles.deliverySuccess : ""}`} role="status" aria-live="assertive">{deliveryMessage}</p>
          <p className={styles.finePrint}>{deliveryState === "sent" ? "Sending an enquiry does not confirm a booking. Availability, accommodation and the final price are confirmed by GAPI." : "If email delivery is unavailable, you can still contact GAPI using WhatsApp or your email app."}</p>
        </section>
      ) : (
        <form onSubmit={prepareEnquiry} aria-labelledby={`${id}-form-title`}>
          <p className={styles.eyebrow}>Make it your journey</p>
          <h3 className={styles.heading} id={`${id}-form-title`}>Plan this trip</h3>
          <p className={styles.intro}>Tell us a little about your plans. We will prepare your enquiry for you to review and send.</p>
          <div className={styles.fields}>
            <div className={styles.field}>
              <label htmlFor={`${id}-dates`}>Preferred travel dates <span aria-hidden="true">*</span></label>
              <input
                ref={datesInput}
                id={`${id}-dates`}
                name="dates"
                type="text"
                value={dates}
                onChange={(event) => setDates(event.target.value)}
                placeholder="e.g. September 2027 or flexible"
                aria-describedby={`${id}-dates-help`}
                required
                pattern={".*\\S.*"}
                title="Enter a date, month, date range or Flexible."
                maxLength={120}
              />
              <p className={styles.help} id={`${id}-dates-help`}>A month, date range or “Flexible” is fine.</p>
            </div>
            <div className={styles.twoColumns}>
              <div className={styles.field}>
                <label htmlFor={`${id}-adults`}>Adults <span aria-hidden="true">*</span></label>
                <input id={`${id}-adults`} name="adults" type="number" inputMode="numeric" min={1} max={24} step={1} value={adults} onChange={(event) => setAdults(event.target.value)} required />
              </div>
              <div className={styles.field}>
                <label htmlFor={`${id}-children`}>Children <span aria-hidden="true">*</span></label>
                <input id={`${id}-children`} name="children" type="number" inputMode="numeric" min={0} max={12} step={1} value={children} onChange={(event) => setChildren(event.target.value)} required />
              </div>
            </div>
            {hasAccommodation && (
              <fieldset className={styles.accommodation}>
                <legend>Accommodation preference</legend>
                <div className={styles.choices}>
                  {accommodationStyles.map((style) => (
                    <label className={styles.choice} key={style} htmlFor={`${id}-stay-${style.toLowerCase()}`}>
                      <input id={`${id}-stay-${style.toLowerCase()}`} name={`${id}-accommodation`} type="radio" value={style} checked={accommodation === style} onChange={() => setAccommodation(style)} />
                      <span>{style}</span>
                    </label>
                  ))}
                </div>
                <p className={styles.help}>A preference, not a reservation. We will confirm suitable stays in your quote.</p>
              </fieldset>
            )}
            <div className={styles.field}>
              <label htmlFor={`${id}-name`}>Your name <span aria-hidden="true">*</span></label>
              <input id={`${id}-name`} name="name" type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} required pattern={".*\\S.*"} title="Enter your name." maxLength={100} />
            </div>
            <div className={styles.field}>
              <label htmlFor={`${id}-email`}>Email address <span aria-hidden="true">*</span></label>
              <input id={`${id}-email`} name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} />
            </div>
            <div className={styles.field}>
              <label htmlFor={`${id}-notes`}>Anything else? <span className={styles.optional}>(optional)</span></label>
              <textarea id={`${id}-notes`} name="notes" rows={3} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Children’s ages, interests or any special requests" maxLength={1600} />
            </div>
            <label className={styles.honeypot} aria-hidden="true" htmlFor={`${id}-website`}>Website<input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
          </div>
          <p className={styles.requiredNote}>* Required fields</p>
          <button className={styles.primary} type="submit">Review my enquiry</button>
          <p className={styles.finePrint}>No payment or booking is made here. Your details are only shared with GAPI when you choose to send your message.</p>
        </form>
      )}
    </div>
  );
}
