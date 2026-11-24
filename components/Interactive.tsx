import type { ReactNode } from "react";

const WHATSAPP_URL = "https://wa.me/255755002863";
const accommodationOptions = ["Comfort", "Premium", "Luxury"] as const;

function Icon({ src, size = 18 }: { src: string; size?: number }) {
  return <img aria-hidden="true" src={src} width={size} height={size} alt="" />;
}

function ArrowIcon() {
  return <Icon src="/icons/hero-3.svg" size={18} />;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function ChoiceButton({ selected, children }: { selected: boolean; children: ReactNode }) {
  return (
    <button className={`choice${selected ? " choice--selected" : ""}`} type="button" aria-pressed={selected}>
      <span className="choice__radio" />
      <span>{children}</span>
    </button>
  );
}

export function AccommodationSelector() {
  return (
    <div className="stay__selector">
      <div>
        <h3>Choose your style</h3>
        <p>We’ll suggest camps and hotels to match.</p>
      </div>
      <div className="choice-group" role="group" aria-label="Accommodation style">
        {accommodationOptions.map((option) => <ChoiceButton key={option} selected={option === "Premium"}>{option}</ChoiceButton>)}
      </div>
    </div>
  );
}

export function QuoteForm() {
  return (
    <>
      <form className="quote-form" data-quote-form data-step="1">
        <Eyebrow>Get your free quote</Eyebrow>
        <h2 data-quote-title>Tell us about your trip.</h2>
        <p className="quote-form__intro">Two quick steps. We’ll reply with a personalized itinerary and price — including your free extra Zanzibar day.</p>
        <div className="quote-form__progress" aria-label="Step 1 of 2">
          <div><span /><span data-progress-step-two /></div>
          <p><strong>1 · Travel details</strong><strong data-progress-label>2 · Contact details</strong></p>
        </div>

        <fieldset className="quote-form__step" data-quote-step="1">
          <label className="field">
            <span>Preferred travel month or approximate dates<span className="sr-only"> (required)</span></span>
            <input name="dates" placeholder="e.g. July 2027, or 12–19 July" required />
          </label>
          <div className="field-row">
            <label className="field"><span>Number of adults<span className="sr-only"> (required)</span></span><input name="adults" type="number" min="1" defaultValue="2" required /></label>
            <label className="field"><span>Number of children (optional)</span><input name="children" type="number" min="0" defaultValue="0" /></label>
          </div>
          <fieldset className="quote-choices">
            <legend>Accommodation preference</legend>
            <div className="choice-group choice-group--form">
              {accommodationOptions.map((option) => <ChoiceButton key={option} selected={option === "Premium"}>{option}</ChoiceButton>)}
            </div>
            <input type="hidden" name="accommodation" defaultValue="Premium" />
          </fieldset>
          <fieldset className="quote-choices">
            <legend>Interested in adding Kilimanjaro? <span>(optional paid extension)</span></legend>
            <div className="choice-group choice-group--form choice-group--two">
              <ChoiceButton selected={false}>Yes</ChoiceButton>
              <ChoiceButton selected>No</ChoiceButton>
            </div>
            <input type="hidden" name="kilimanjaro" defaultValue="No" />
          </fieldset>
          <button className="button button--primary button--wide" type="submit">Next: Contact details <ArrowIcon /></button>
          <small>Step 1 of 2 · No obligation · No budget required</small>
        </fieldset>

        <fieldset className="quote-form__step" data-quote-step="2" disabled hidden>
          <label className="field"><span>Full name<span className="sr-only"> (required)</span></span><input name="name" autoComplete="name" placeholder="Your full name" required /></label>
          <label className="field"><span>Email address<span className="sr-only"> (required)</span></span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label className="field"><span>WhatsApp number (optional)</span><input name="phone" type="tel" autoComplete="tel" placeholder="Include your country code" /></label>
          <label className="field"><span>Anything else we should know? (optional)</span><textarea name="message" rows={3} placeholder="Your ideas, interests, or questions" /></label>
          <div className="quote-form__actions">
            <button className="button button--dark" type="button" data-quote-back>Back</button>
            <button className="button button--primary" type="submit">Send My Request <ArrowIcon /></button>
          </div>
          <small>Step 2 of 2 · No obligation</small>
        </fieldset>
        <p className="sr-only" data-quote-status aria-live="assertive" />
      </form>

      <div className="quote-form quote-form--done" data-quote-done role="status" aria-live="polite" hidden>
        <Eyebrow>Thank you</Eyebrow>
        <h2 tabIndex={-1} data-quote-done-heading>Your request is ready.</h2>
        <p>Your details stay in this browser until you choose Continue on WhatsApp. Review the prefilled message there, then send it directly to GAPI.</p>
        <a className="button button--primary" href={WHATSAPP_URL} data-quote-whatsapp target="_blank" rel="noreferrer"><span>Continue on WhatsApp</span><ArrowIcon /></a>
      </div>
    </>
  );
}

export const faqs = [
  ["What does the free Zanzibar day include?", "When you book 3 Serengeti safari days and 3 Zanzibar days, we add a 4th Zanzibar day free. Exactly what the free day covers is confirmed in your personalized quote."],
  ["Is accommodation included in the package?", "Your trip is planned with safari and beach accommodation to suit you. The specific camps, hotels and what’s included are confirmed in your personalized quote."],
  ["Can we choose our accommodation level?", "Yes. Tell us whether you prefer Comfort, Premium or Luxury and we’ll suggest options to match."],
  ["How do we travel from the Serengeti to Zanzibar?", "Travel between the Serengeti and Zanzibar is arranged according to your final itinerary. We’ll explain the options in your quote."],
  ["Is this a private safari?", "Yes. Your Serengeti safari is private, with your own experienced local guide."],
  ["Can we add Kilimanjaro to our trip?", "Yes. We can arrange a Kilimanjaro trek before your safari as an optional, paid extension. It needs extra travel days — just let us know in the form."],
];

export function FaqList() {
  return (
    <div className="faq__list">
      {faqs.map(([question, answer], index) => {
        const expanded = index === 0;
        return (
          <article className={`faq-item${expanded ? " is-open" : ""}`} key={question}>
            <button type="button" aria-expanded={expanded} aria-controls={`faq-answer-${index}`}>
              <span>{question}</span>
              <span className="faq-item__toggle"><Icon src={expanded ? "/icons/faq-2.svg" : "/icons/faq-1.svg"} size={16} /></span>
            </button>
            <p id={`faq-answer-${index}`} hidden={!expanded}>{answer}</p>
          </article>
        );
      })}
    </div>
  );
}

const interactionCode = String.raw`
(() => {
  const setChoice = (button) => {
    const group = button.closest('.choice-group');
    if (!group) return;
    group.querySelectorAll('.choice').forEach((item) => {
      const selected = item === button;
      item.classList.toggle('choice--selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    const fieldset = group.closest('fieldset');
    const hidden = fieldset?.querySelector('input[type="hidden"]');
    if (hidden) hidden.value = button.textContent.trim();
  };

  document.querySelectorAll('.choice').forEach((button) => {
    button.addEventListener('click', () => setChoice(button));
  });

  document.querySelectorAll('.faq-item').forEach((item) => {
    const button = item.querySelector('button');
    const answer = item.querySelector('p');
    const icon = item.querySelector('.faq-item__toggle img');
    button?.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      item.classList.toggle('is-open', !expanded);
      if (answer) answer.hidden = expanded;
      if (icon) icon.src = expanded ? '/icons/faq-1.svg' : '/icons/faq-2.svg';
    });
  });

  const form = document.querySelector('[data-quote-form]');
  const done = document.querySelector('[data-quote-done]');
  if (!form || !done) return;
  const first = form.querySelector('[data-quote-step="1"]');
  const second = form.querySelector('[data-quote-step="2"]');
  const title = form.querySelector('[data-quote-title]');
  const progress = form.querySelector('[data-progress-step-two]');
  const progressLabel = form.querySelector('[data-progress-label]');
  const doneHeading = done.querySelector('[data-quote-done-heading]');
  const whatsapp = done.querySelector('[data-quote-whatsapp]');
  const status = form.querySelector('[data-quote-status]');

  const showStep = (step) => {
    const isSecond = step === 2;
    form.dataset.step = String(step);
    first.hidden = isSecond;
    first.disabled = isSecond;
    second.hidden = !isSecond;
    second.disabled = !isSecond;
    title.textContent = isSecond ? 'How can we reach you?' : 'Tell us about your trip.';
    form.querySelector('.quote-form__progress').setAttribute('aria-label', 'Step ' + step + ' of 2');
    progress.classList.toggle('is-active', isSecond);
    progressLabel.classList.toggle('is-active', isSecond);
    const nextField = isSecond ? second.querySelector('input') : first.querySelector('input');
    nextField?.focus();
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (status) status.textContent = '';
    if (form.dataset.step === '1') showStep(2);
    else {
      const data = new FormData(form);
      const message = [
        'Hello GAPI Africa Safaris, I would like a quote for the Serengeti + Zanzibar offer.',
        '',
        'Travel dates: ' + data.get('dates'),
        'Adults: ' + data.get('adults'),
        'Children: ' + data.get('children'),
        'Accommodation: ' + data.get('accommodation'),
        'Kilimanjaro add-on: ' + data.get('kilimanjaro'),
        'Name: ' + data.get('name'),
        'Email: ' + data.get('email'),
        'WhatsApp: ' + (data.get('phone') || 'Not provided'),
        'Notes: ' + (data.get('message') || 'None'),
      ].join('\n');
      if (whatsapp) whatsapp.href = '${WHATSAPP_URL}?text=' + encodeURIComponent(message);
      form.hidden = true;
      done.hidden = false;
      doneHeading?.focus();
    }
  });
  form.addEventListener('invalid', () => {
    if (status) status.textContent = 'Please complete the required fields before continuing.';
  }, true);
  form.querySelector('[data-quote-back]')?.addEventListener('click', () => showStep(1));
})();`;

export function InteractionScript() {
  return <script dangerouslySetInnerHTML={{ __html: interactionCode }} />;
}
