import type { ReactNode } from "react";
import { additionalSafariDestinations, includedSafariDays } from "@/lib/homepage-quote";
import type { PhoneCountry } from "@/lib/phone-countries";
import { accommodationOptions, accommodationStyles } from "./accommodation";
import EnquirySuccess from "./EnquirySuccess";

function Icon({ src, size = 18 }: { src: string; size?: number }) {
  return <img aria-hidden="true" src={src} width={size} height={size} alt="" />;
}

function ArrowIcon() {
  return <Icon src="/icons/hero-3.svg" size={18} />;
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

function ChoiceRadio({ name, value, selected = false }: { name: string; value: string; selected?: boolean }) {
  return (
    <label className="choice">
      <input type="radio" name={name} value={value} defaultChecked={selected} />
      <span className="choice__radio" aria-hidden="true" />
      <span>{value}</span>
    </label>
  );
}

export function AccommodationSelector() {
  return (
    <div className="stay__selector">
      <div>
        <h3>Choose your style</h3>
        <p data-stay-status aria-live="polite">We’ll suggest camps and hotels to match.</p>
      </div>
      <div className="choice-group" role="group" aria-label="Accommodation style">
        {accommodationOptions.map((option) => <ChoiceRadio key={option} name="stay-accommodation" value={option} selected={option === "Premium"} />)}
      </div>
    </div>
  );
}

export function QuoteForm({ phoneCountries }: { phoneCountries: PhoneCountry[] }) {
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
            <span>Preferred travel start date<span className="sr-only"> (required)</span></span>
            <input name="dates" type="date" required />
          </label>
          <div className="field-row">
            <label className="field"><span>Number of adults<span className="sr-only"> (required)</span></span><input name="adults" type="number" min="1" defaultValue="2" required /></label>
            <label className="field"><span>Number of children (optional)</span><input name="children" type="number" min="0" defaultValue="0" /></label>
          </div>
          <div className="field-row">
            <label className="field">
              <span>Total safari days (optional)</span>
              <input name="safariDays" type="number" min={includedSafariDays} placeholder={`${includedSafariDays} days included`} />
            </label>
            <label className="field">
              <span>Estimated total budget (optional)</span>
              <input name="budget" type="text" placeholder="e.g. USD 4,000–5,000" maxLength={100} />
            </label>
          </div>
          <fieldset className="quote-choices" aria-describedby="quote-destinations-help">
            <legend>Additional destinations <span>(optional)</span></legend>
            <p className="quote-choices__hint" id="quote-destinations-help">Serengeti and Zanzibar are included. Select any places you’d like to add.</p>
            <div className="quote-destinations">
              {additionalSafariDestinations.map((destination) => (
                <label className="quote-destinations__option" key={destination}>
                  <input type="checkbox" name="destinations" value={destination} />
                  <span>{destination}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="quote-choices">
            <legend>Accommodation preference</legend>
            <div className="choice-group choice-group--form">
              {accommodationOptions.map((option) => <ChoiceRadio key={option} name="accommodation" value={option} selected={option === "Premium"} />)}
            </div>
          </fieldset>
          <fieldset className="quote-choices">
            <legend>Interested in adding Kilimanjaro? <span>(optional paid extension)</span></legend>
            <div className="choice-group choice-group--form choice-group--two">
              <ChoiceRadio name="kilimanjaro" value="Yes" />
              <ChoiceRadio name="kilimanjaro" value="No" selected />
            </div>
          </fieldset>
          <button className="button button--primary button--wide" type="submit">Next: Contact details <ArrowIcon /></button>
          <small>Step 1 of 2 · No obligation</small>
        </fieldset>

        <fieldset className="quote-form__step" data-quote-step="2" disabled hidden>
          <p className="quote-form__summary" data-quote-summary aria-live="polite" />
          <label className="field"><span>Full name<span className="sr-only"> (required)</span></span><input name="name" autoComplete="name" placeholder="Your full name" maxLength={100} required /></label>
          <label className="field"><span>Email address<span className="sr-only"> (required)</span></span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required /></label>
          <label className="field">
            <span>Your country or region (optional)</span>
            <select name="guestCountry" autoComplete="country" defaultValue="">
              <option value="">Choose your country or region</option>
              {phoneCountries.map(({ iso, name }) => <option key={iso} value={iso}>{name}</option>)}
            </select>
          </label>
          <div className="field-row">
            <label className="field">
              <span>WhatsApp country or region</span>
              <select data-whatsapp-country defaultValue="">
                <option value="">Choose country or region</option>
                {phoneCountries.map(({ iso, name, dialCode, flag }) => (
                  <option key={iso} value={iso} data-dial-code={dialCode}>{name} {flag} ({dialCode})</option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>WhatsApp number</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+255 755 002 863" maxLength={40} required />
            </label>
          </div>
          <label className="field"><span>Anything else we should know? (optional)</span><textarea name="message" rows={3} placeholder="Your ideas, interests, or questions" maxLength={1200} /></label>
          <label className="form-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          <div className="quote-form__actions">
            <button className="button button--dark" type="button" data-quote-back>Back</button>
            <button className="button button--primary" type="submit" data-quote-send>Send My Request <ArrowIcon /></button>
          </div>
          <small>Step 2 of 2 · Your request is sent securely to GAPI by email</small>
        </fieldset>
        <p className="quote-form__status" data-quote-status role="status" aria-live="assertive" />
      </form>

      <div className="quote-form quote-form--done" data-quote-done hidden>
        <EnquirySuccess heading="h2" />
      </div>
    </>
  );
}

export const faqs = [
  ["What does the free Zanzibar day include?", "When you book 3 Serengeti safari days and 3 Zanzibar days, we add a 4th Zanzibar day free. Exactly what the free day covers is confirmed in your personalized quote."],
  ["Is accommodation included in the package?", "Your trip is planned with safari and beach accommodation to suit you. The specific camps, hotels and what’s included are confirmed in your personalized quote."],
  ["Can we choose our accommodation level?", "Yes. Current suggestions are Mapito Lodge and Zanzcrown Hotel for Comfort, Kubu Kubu Lodge and Nungwi / Kendwa for Premium, and Four Seasons Safari Lodge Serengeti and Zuri Zanzibar for Luxury. Final availability is confirmed in your quote."],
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
              <span className="faq-item__toggle" aria-hidden="true" />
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
  const styles = ${JSON.stringify(accommodationStyles)};
  const form = document.querySelector('[data-quote-form]');
  const done = document.querySelector('[data-quote-done]');
  if (!form || !done || form.gapiInteractionsReady) return;
  form.gapiInteractionsReady = true;

  document.querySelectorAll('.faq-item').forEach((item) => {
    const button = item.querySelector('button');
    const answer = item.querySelector('p');
    button?.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', String(!expanded));
      item.classList.toggle('is-open', !expanded);
      if (answer) answer.hidden = expanded;
    });
  });

  const first = form.querySelector('[data-quote-step="1"]');
  const second = form.querySelector('[data-quote-step="2"]');
  const title = form.querySelector('[data-quote-title]');
  const progress = form.querySelector('[data-progress-step-two]');
  const progressLabel = form.querySelector('[data-progress-label]');
  const doneHeading = done.querySelector('h2');
  const status = form.querySelector('[data-quote-status]');
  const sendButton = form.querySelector('[data-quote-send]');
  const summary = form.querySelector('[data-quote-summary]');
  const stayStatus = document.querySelector('[data-stay-status]');

  // Inactive steps are disabled for native validation, but their values still
  // belong to the request. Include them when collecting either step's data.
  const readQuote = () => {
    const disabled = [...form.querySelectorAll('fieldset[disabled]')];
    disabled.forEach((fieldset) => { fieldset.disabled = false; });
    try {
      const fields = new FormData(form);
      const destinations = fields.getAll('destinations');
      fields.delete('destinations');
      const values = Object.fromEntries([...fields].map(([key, value]) => [key, String(value).trim()]));
      return { ...values, destinations };
    } finally {
      disabled.forEach((fieldset) => { fieldset.disabled = true; });
    }
  };

  const travellers = (data) => {
    const adults = Number(data.adults || 2);
    const children = Number(data.children || 0);
    return adults + (adults === 1 ? ' adult' : ' adults') + ', ' + children + (children === 1 ? ' child' : ' children');
  };

  const updateSummary = () => {
    const data = readQuote();
    summary.textContent = [
      data.dates || 'Dates to be confirmed',
      travellers(data),
      data.safariDays && data.safariDays + ' safari days',
      data.budget && 'Budget: ' + data.budget,
      data.destinations.length > 0 && 'Added destinations: ' + data.destinations.join(', '),
      data.accommodation + ' stays',
      data.kilimanjaro === 'Yes' ? 'Kilimanjaro extension requested' : 'No Kilimanjaro extension',
    ].filter(Boolean).join(' · ');
  };

  const setAccommodation = (value, announce = true) => {
    const style = styles[value];
    if (!style) return;
    document.querySelectorAll('input[name="stay-accommodation"], input[name="accommodation"]').forEach((input) => {
      input.checked = input.value === value;
    });
    ['serengeti', 'zanzibar'].forEach((place) => {
      document.querySelector('[data-stay-title="' + place + '"]').textContent = style[place].title;
      document.querySelector('[data-stay-description="' + place + '"]').textContent = style[place].description;
      const image = document.querySelector('[data-stay-image="' + place + '"]');
      // These assets are pre-optimized locally. A stale srcset must not
      // override the selected source if the image component changes later.
      image.removeAttribute('srcset');
      image.src = style[place].image;
      image.alt = style[place].imageAlt;
    });
    if (announce && stayStatus) stayStatus.textContent = style.summary;
    updateSummary();
  };

  document.querySelectorAll('input[name="stay-accommodation"], input[name="accommodation"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) setAccommodation(input.value);
    });
  });
  const country = form.querySelector('[data-whatsapp-country]');
  const phone = form.elements.namedItem('phone');
  const regions = [...country.options].filter(option => option.dataset.dialCode);
  const codes = [...new Set(regions.map(option => option.dataset.dialCode))].sort((a, b) => b.length - a.length);
  const callingCode = value => codes.find(code => value.startsWith(code)) || '';
  country.addEventListener('change', () => {
    const code = country.selectedOptions[0]?.dataset.dialCode;
    if (!code) { phone.focus(); return; }
    const value = phone.value.trim();
    const oldCode = callingCode(value);
    // Keep manually entered international service numbers intact.
    if (value.startsWith('+') && !oldCode) {
      country.value = '';
      phone.focus();
      return;
    }
    const number = value.slice(oldCode.length).trim();
    phone.value = code + (number ? ' ' + number : '');
    phone.dispatchEvent(new Event('input', { bubbles: true }));
    phone.focus();
  });

  form.addEventListener('change', updateSummary);
  form.addEventListener('input', (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.required && input.type === 'text') {
      input.setCustomValidity(input.value && !input.value.trim() ? 'Please enter a value, not just spaces.' : '');
    }
    if (input === phone) {
      const value = phone.value.trim().replace(/[ ().-]/g, '');
      const code = callingCode(value);
      if (country.selectedOptions[0]?.dataset.dialCode !== code) {
        const matches = regions.filter(option => option.dataset.dialCode === code);
        country.value = matches.length === 1 ? matches[0].value : '';
      }
      phone.setCustomValidity(phone.value && !/^\+[1-9]\d{6,14}$/.test(value) ? 'Enter a WhatsApp number with its international country code.' : '');
    }
    status.textContent = '';
  });

  const showStep = (step, focus = true) => {
    const isSecond = step === 2;
    form.hidden = false;
    done.hidden = true;
    form.dataset.step = String(step);
    first.hidden = isSecond;
    first.disabled = isSecond;
    second.hidden = !isSecond;
    second.disabled = !isSecond;
    title.textContent = isSecond ? 'How can we reach you?' : 'Tell us about your trip.';
    form.querySelector('.quote-form__progress').setAttribute('aria-label', 'Step ' + step + ' of 2');
    progress.classList.toggle('is-active', isSecond);
    progressLabel.classList.toggle('is-active', isSecond);
    status.textContent = '';
    updateSummary();
    const nextField = isSecond ? second.querySelector('input') : first.querySelector('input');
    if (focus) nextField?.focus({ preventScroll: true });
  };

  const setStatus = (message, state = '') => {
    status.textContent = message;
    status.dataset.state = state;
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    setStatus('');
    if (form.dataset.step === '1') {
      showStep(2);
      second.querySelector('input')?.scrollIntoView({ block: 'center', behavior: 'instant' });
    } else {
      const data = readQuote();
      sendButton.disabled = true;
      sendButton.textContent = 'Sending…';
      setStatus('Sending your request securely…', 'sending');
      try {
        const response = await fetch('/api/enquiry', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({
            source: 'homepage-quote',
            tripTitle: 'Serengeti Safari + Zanzibar Special Offer',
            dates: data.dates,
            adults: data.adults,
            children: data.children || '0',
            safariDays: data.safariDays,
            budget: data.budget,
            destinations: data.destinations,
            accommodation: data.accommodation,
            kilimanjaro: data.kilimanjaro,
            name: data.name,
            email: data.email,
            guestCountry: data.guestCountry,
            phone: data.phone,
            message: data.message,
            website: data.website,
          }),
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw new Error(result.error || 'We could not send your request. Please try again.');
        if (result.id) window.dispatchEvent(new CustomEvent('gapi:enquiry-sent', { detail: result.id }));
        form.hidden = true;
        done.hidden = false;
        doneHeading?.focus({ preventScroll: true });
        done.scrollIntoView({ block: 'start', behavior: 'instant' });
      } catch (error) {
        setStatus(error instanceof Error ? error.message : 'We could not send your request. Please try again or contact us on WhatsApp.', 'error');
      } finally {
        sendButton.disabled = false;
        sendButton.replaceChildren('Send My Request ');
        const arrow = document.createElement('img');
        arrow.src = '/icons/hero-3.svg';
        arrow.alt = '';
        arrow.width = 18;
        arrow.height = 18;
        sendButton.append(arrow);
      }
    }
  });
  form.addEventListener('invalid', (event) => {
    status.textContent = event.target.validationMessage || 'Please check the highlighted field before continuing.';
  }, true);
  form.querySelector('[data-quote-back]')?.addEventListener('click', () => {
    showStep(1);
    form.scrollIntoView({ block: 'start', behavior: 'instant' });
  });

  document.querySelectorAll('a[href="#quote"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.hasAttribute('data-quote-kilimanjaro')) {
        form.querySelector('input[name="kilimanjaro"][value="Yes"]').checked = true;
        showStep(1, false);
        status.textContent = 'Kilimanjaro has been added to your trip preferences.';
      } else if (!done.hidden) {
        showStep(1, false);
      }
      updateSummary();
      form.querySelector('[data-quote-step="' + form.dataset.step + '"] input')?.focus({ preventScroll: true });
    });
  });

  // Reconcile native radio state restored by the browser after back navigation.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) setAccommodation(form.querySelector('input[name="accommodation"]:checked')?.value || 'Premium', false);
  });
})();`;

export function InteractionScript() {
  return <script dangerouslySetInnerHTML={{ __html: interactionCode }} />;
}
