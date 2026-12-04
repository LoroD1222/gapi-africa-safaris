import type { ReactNode } from "react";
import { accommodationOptions, accommodationStyles } from "./accommodation";

const WHATSAPP_URL = "https://wa.me/255755002863";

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
            <span>Preferred travel start date<span className="sr-only"> (required)</span></span>
            <input name="dates" type="date" required />
          </label>
          <div className="field-row">
            <label className="field"><span>Number of adults<span className="sr-only"> (required)</span></span><input name="adults" type="number" min="1" defaultValue="2" required /></label>
            <label className="field"><span>Number of children (optional)</span><input name="children" type="number" min="0" defaultValue="0" /></label>
          </div>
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
          <small>Step 1 of 2 · No obligation · No budget required</small>
        </fieldset>

        <fieldset className="quote-form__step" data-quote-step="2" disabled hidden>
          <p className="quote-form__summary" data-quote-summary aria-live="polite" />
          <label className="field"><span>Full name<span className="sr-only"> (required)</span></span><input name="name" autoComplete="name" placeholder="Your full name" maxLength={100} required /></label>
          <label className="field"><span>Email address<span className="sr-only"> (required)</span></span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} required /></label>
          <div className="field-row">
            <label className="field">
              <span>WhatsApp country or region</span>
              <select data-whatsapp-country defaultValue="">
                <option value="">Enter any country code</option>
                <option value="+61">Australia (+61)</option>
                <option value="+1">Canada / United States (+1)</option>
                <option value="+33">France (+33)</option>
                <option value="+49">Germany (+49)</option>
                <option value="+91">India (+91)</option>
                <option value="+254">Kenya (+254)</option>
                <option value="+31">Netherlands (+31)</option>
                <option value="+27">South Africa (+27)</option>
                <option value="+255">Tanzania (+255)</option>
                <option value="+44">United Kingdom (+44)</option>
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
        <Eyebrow>Thank you</Eyebrow>
        <h2 tabIndex={-1} data-quote-done-heading>Request received.</h2>
        <p>Your trip details have been emailed to GAPI Africa Safaris. Our local team will reply using the contact information you provided.</p>
        <dl className="quote-review" data-quote-review />
        <a className="button button--primary" href={WHATSAPP_URL} data-quote-whatsapp target="_blank" rel="noreferrer"><span>Also message us on WhatsApp</span><ArrowIcon /></a>
        <button className="button button--dark" type="button" data-quote-edit>Edit request</button>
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
  const doneHeading = done.querySelector('[data-quote-done-heading]');
  const whatsapp = done.querySelector('[data-quote-whatsapp]');
  const status = form.querySelector('[data-quote-status]');
  const sendButton = form.querySelector('[data-quote-send]');
  const summary = form.querySelector('[data-quote-summary]');
  const review = done.querySelector('[data-quote-review]');
  const stayStatus = document.querySelector('[data-stay-status]');

  // Inactive steps are disabled for native validation, but their values still
  // belong to the request. Include them when collecting either step's data.
  const readQuote = () => {
    const disabled = [...form.querySelectorAll('fieldset[disabled]')];
    disabled.forEach((fieldset) => { fieldset.disabled = false; });
    try {
      return Object.fromEntries([...new FormData(form)].map(([key, value]) => [key, String(value).trim()]));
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
    summary.textContent = [data.dates || 'Dates to be confirmed', travellers(data), data.accommodation + ' stays', data.kilimanjaro === 'Yes' ? 'Kilimanjaro extension requested' : 'No Kilimanjaro extension'].join(' · ');
  };

  const updateRequest = () => {
    const data = readQuote();
    const message = [
      'Hello GAPI Africa Safaris, I would like a quote for the Serengeti + Zanzibar offer.',
      '',
      'Travel dates: ' + data.dates,
      'Adults: ' + data.adults,
      'Children: ' + (data.children || '0'),
      'Accommodation: ' + data.accommodation,
      'Kilimanjaro add-on: ' + data.kilimanjaro,
      'Name: ' + data.name,
      'Email: ' + data.email,
      'WhatsApp: ' + (data.phone || 'Not provided'),
      'Notes: ' + (data.message || 'None'),
    ].join('\n');
    whatsapp.href = '${WHATSAPP_URL}?text=' + encodeURIComponent(message);

    const details = [
      ['Travel dates', data.dates],
      ['Travellers', travellers(data)],
      ['Accommodation', data.accommodation],
      ['Kilimanjaro', data.kilimanjaro === 'Yes' ? 'Yes — optional paid extension' : 'No'],
      ['Name', data.name],
      ['Email', data.email],
      ...(data.phone ? [['WhatsApp', data.phone]] : []),
      ...(data.message ? [['Notes', data.message]] : []),
    ];
    review.replaceChildren(...details.map(([label, value]) => {
      const row = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.textContent = label;
      description.textContent = value;
      row.append(term, description);
      return row;
    }));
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
    if (!done.hidden) updateRequest();
  };

  document.querySelectorAll('input[name="stay-accommodation"], input[name="accommodation"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) setAccommodation(input.value);
    });
  });
  const country = form.querySelector('[data-whatsapp-country]');
  const phone = form.elements.namedItem('phone');
  const codes = [...country.options].map(option => option.value).filter(Boolean);
  const callingCode = value => codes.find(code => value.startsWith(code)) || '';
  country.addEventListener('change', () => {
    const code = country.value;
    if (!code) { phone.focus(); return; }
    const value = phone.value.trim();
    const oldCode = callingCode(value);
    // For an unlisted international number, let the visitor replace the
    // country code directly without discarding the number they have entered.
    if (value.startsWith('+') && !oldCode) {
      country.value = '';
      phone.focus();
      return;
    }
    const number = value.slice(oldCode.length).trim();
    phone.value = code + (number ? ' ' + number : '');
    phone.dispatchEvent(new Event('input', { bubbles: true }));
  });

  form.addEventListener('change', updateSummary);
  form.addEventListener('input', (event) => {
    const input = event.target;
    if (input instanceof HTMLInputElement && input.required && input.type === 'text') {
      input.setCustomValidity(input.value && !input.value.trim() ? 'Please enter a value, not just spaces.' : '');
    }
    if (input === phone) {
      const value = phone.value.trim().replace(/[ ().-]/g, '');
      country.value = callingCode(phone.value.trim());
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
      updateRequest();
      const data = readQuote();
      sendButton.disabled = true;
      sendButton.dataset.originalLabel = sendButton.textContent;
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
            accommodation: data.accommodation,
            kilimanjaro: data.kilimanjaro,
            name: data.name,
            email: data.email,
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
        setStatus('Your request was sent successfully.', 'success');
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
  done.querySelector('[data-quote-edit]')?.addEventListener('click', () => {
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
