import Image from "next/image";
import { AccommodationSelector, FaqList, faqs, InteractionScript, QuoteForm } from "./Interactive";
import WebsiteCredit from "./WebsiteCredit";
import { accommodationStyles } from "./accommodation";

const WHATSAPP_URL = "https://wa.me/255755002863";
const PHONE_URL = "tel:+255755002863";
const EMAIL_URL = "mailto:info@gapiafricasafaris.com";
const MAIN_SITE_URL = "https://gapiafricasafaris.com/";
const IMAGE_BLUR = "data:image/gif;base64,R0lGODlhAQABAIAAAO3k1v///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function Icon({ src, size = 18, className = "" }: { src: string; size?: number; className?: string }) {
  return <img aria-hidden="true" className={className} src={src} width={size} height={size} alt="" />;
}

function ArrowIcon() {
  return <Icon src="/icons/hero-3.svg" size={18} />;
}

function ButtonLink({
  children,
  href = "#quote",
  variant = "primary",
  kilimanjaro = false,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "light" | "dark";
  kilimanjaro?: boolean;
}) {
  return (
    <a className={`button button--${variant}`} href={href} data-quote-kilimanjaro={kilimanjaro || undefined}>
      <span>{children}</span>
      {variant === "primary" ? <ArrowIcon /> : null}
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{children}</p>;
}

function CheckItem({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <li className={`check-item${light ? " check-item--light" : ""}`}>
      <span className="check-item__badge">
        <Icon src={light ? "/icons/hero-5.svg" : "/icons/experience-2.svg"} size={13} />
      </span>
      <span>{children}</span>
    </li>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__photo hero__photo--safari">
        <Image
          alt="Zebras and wildebeest crossing the golden Serengeti plains"
          src="/images/hero-serengeti-hq.webp"
          fill
          priority
          quality={90}
          sizes="(max-width: 800px) 100vw, 61vw"
        />
      </div>
      <div className="hero__photo hero__photo--zanzibar">
        <Image
          alt="Turquoise water and a white-sand Zanzibar beach"
          src="/images/hero-zanzibar-hq.webp"
          fill
          loading="eager"
          quality={90}
          sizes="(max-width: 800px) 100vw, 61vw"
        />
      </div>
      <div className="hero__gradient" />
      <img className="hero__scrim" src="/icons/hero-1.svg" alt="" aria-hidden="true" />

      <header className="hero__header">
        <Image
          className="hero__logo"
          src="/images/gapi-logo.png"
          alt="GAPI Africa Safaris"
          width={110}
          height={78}
        />
        <div className="hero__header-actions">
          <a className="itineraries-nav-link" href="/itineraries">Our itineraries <span aria-hidden="true">↗</span></a>
          <a className="contact-link contact-link--hero" href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Chat with GAPI Africa Safaris on WhatsApp">
            <Icon src="/icons/hero-4.svg" size={18} />
            <span>WhatsApp +255 755 002 863</span>
          </a>
          <ButtonLink>Get My Free Quote</ButtonLink>
        </div>
      </header>

      <div className="hero__copy">
        <Eyebrow light>Serengeti Safari + Zanzibar Special Offer</Eyebrow>
        <h1 id="hero-title">
          <span>3 Days in the Serengeti.</span>
          <span>4 Days in Zanzibar.</span>
        </h1>
        <p className="hero__lede">
          Spend three days on private game drives across the Serengeti’s open plains, then head to Zanzibar for
          white-sand beaches, warm ocean water and four days to relax. Book three Zanzibar days and we’ll add one
          more for free.
        </p>
        <div className="hero__ctas">
          <ButtonLink>Get My Free Quote</ButtonLink>
          <ButtonLink href="#included" variant="light">
            See What&apos;s Included
          </ButtonLink>
        </div>
        <ul className="hero__trust" aria-label="Trip benefits">
          <CheckItem light>Private Serengeti safari</CheckItem>
          <CheckItem light>Experienced local guides</CheckItem>
          <CheckItem light>Customizable itinerary</CheckItem>
        </ul>
      </div>

      <p className="photo-label photo-label--left">Days 1–3 · Serengeti safari</p>
      <p className="photo-label photo-label--right">Days 4–7 · Zanzibar beach escape</p>
    </section>
  );
}

const offerCards = [
  {
    number: "01",
    title: "3 Days in the Serengeti",
    body: "Private game drives across the Serengeti’s open plains with an experienced local guide — and the chance to see lions, elephants, giraffes and other iconic wildlife.",
    image: "/images/offer-serengeti.jpg",
    alt: "Lioness resting in the Serengeti grass",
  },
  {
    number: "02",
    title: "3 Days in Zanzibar",
    body: "After your safari, trade the savannah for turquoise water and white-sand beaches. Relax, explore the island or enjoy the coast at your own pace.",
    image: "/images/offer-zanzibar.jpg",
    alt: "Aerial view of a Zanzibar beach and pier",
  },
  {
    number: "03",
    title: "Your Extra Zanzibar Day — FREE",
    body: "Stay one more day on the island. The extra day is free with this promotion — exactly what it covers is confirmed in your personalized quote.",
    image: "/images/offer-free-day.jpg",
    alt: "Palm trees lining a bright Zanzibar beach",
    free: true,
  },
];

function OfferCard({ card }: { card: (typeof offerCards)[number] }) {
  return (
    <article className={`offer-card${card.free ? " offer-card--featured" : ""}`}>
      <div className="offer-card__image">
        <Image src={card.image} alt={card.alt} fill loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="(max-width: 800px) 100vw, 384px" />
        {card.free ? (
          <span className="free-badge">
            <Icon src="/icons/offer-1.svg" size={16} /> Free day
          </span>
        ) : null}
      </div>
      <div className="offer-card__body">
        <p className="offer-card__number">{card.number}</p>
        <h3>{card.title}</h3>
        <p>{card.body}</p>
      </div>
    </article>
  );
}

function DayBlock({ kind, faded = false }: { kind: "serengeti" | "zanzibar" | "free" | "empty"; faded?: boolean }) {
  const labels = {
    serengeti: ["Serengeti", "3 days"],
    zanzibar: ["Zanzibar", "3 days"],
    free: ["Day 7", "FREE"],
    empty: ["—", ""],
  };
  return (
    <div className={`day-block day-block--${kind}${faded ? " day-block--faded" : ""}`}>
      <span>{labels[kind][0]}</span>
      {labels[kind][1] ? <small>{labels[kind][1]}</small> : null}
    </div>
  );
}

function OfferComparison() {
  return (
    <div className="comparison" aria-label="Offer duration comparison">
      <div className="comparison__row">
        <div className="comparison__label">
          <strong>Normally</strong>
          <span>3 + 3 days</span>
        </div>
        <div className="comparison__days">
          <DayBlock kind="serengeti" faded />
          <DayBlock kind="zanzibar" faded />
          <DayBlock kind="empty" />
        </div>
        <strong className="comparison__total comparison__total--muted">6 days</strong>
      </div>
      <div className="comparison__divider" />
      <div className="comparison__row">
        <div className="comparison__label">
          <strong>With this offer</strong>
          <span>Book 3 + 3, get 1 more</span>
        </div>
        <div className="comparison__days">
          <DayBlock kind="serengeti" />
          <DayBlock kind="zanzibar" />
          <DayBlock kind="free" />
        </div>
        <strong className="comparison__total">7 days</strong>
      </div>
    </div>
  );
}

function Offer() {
  return (
    <section className="offer section" id="offer" aria-labelledby="offer-title">
      <div className="section-heading offer__heading">
        <Eyebrow>The offer</Eyebrow>
        <h2 id="offer-title">
          One Trip. Two Incredible Experiences. <em>One Extra Day Free.</em>
        </h2>
      </div>
      <div className="offer__cards">{offerCards.map((card) => <OfferCard card={card} key={card.number} />)}</div>
      <OfferComparison />
    </section>
  );
}

const stories = [
  {
    label: "Days 1–3",
    title: "Your Serengeti Safari",
    body: "Three days of game drives across the Serengeti’s vast open plains with your own experienced local guide — golden grasslands, rocky kopjes and the chance to see lions, elephants, giraffes and other iconic wildlife.",
    image: "/images/experience-serengeti.jpg",
    alt: "Two male lions resting on a rocky Serengeti kopje",
    items: [
      "Experienced local safari guide",
      "Private Serengeti game drives",
      "Chances to see iconic wildlife",
      "Itinerary planned around your travel dates",
    ],
  },
  {
    label: "Days 4–7",
    title: "Zanzibar Beach Escape",
    body: "After the excitement of the safari, slow right down. White sand, warm turquoise water and four easy days to swim, rest and explore the island your way.",
    image: "/images/experience-zanzibar.jpg",
    alt: "A Zanzibar resort beside the blue Indian Ocean",
    items: ["Beautiful beaches", "Time to relax and explore", "Optional island activities", "An extra Zanzibar day included free"],
  },
];

function Experience() {
  return (
    <section className="experience section" id="experience" aria-labelledby="experience-title">
      <div className="section-heading experience__heading">
        <Eyebrow>The experience</Eyebrow>
        <h2 id="experience-title">From the savannah to the sea.</h2>
        <p>Two very different halves of one trip — wildlife and adventure first, then slow island days by the ocean.</p>
      </div>
      <div className="experience__stories">
        {stories.map((story, index) => (
          <article className={`story${index === 1 ? " story--reverse" : ""}`} key={story.title}>
            <div className="story__image">
              <Image src={story.image} alt={story.alt} fill loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="(max-width: 900px) 100vw, 680px" />
            </div>
            <div className="story__copy">
              <Eyebrow>{story.label}</Eyebrow>
              <h3>{story.title}</h3>
              <p>{story.body}</p>
              <ul className="story__list">
                {story.items.map((item) => <CheckItem key={item}>{item}</CheckItem>)}
              </ul>
              <ButtonLink>Get My Free Quote</ButtonLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Stay() {
  return (
    <section className="stay section" id="stay" aria-labelledby="stay-title">
      <div className="section-heading stay__heading">
        <Eyebrow>Where you’ll stay</Eyebrow>
        <h2 id="stay-title">Stay Somewhere Special.</h2>
        <p>From safari camps in the Serengeti to beautiful beachside accommodation in Zanzibar.</p>
      </div>
      <AccommodationSelector />
      <div className="stay__cards">
        <article className="stay-card">
          <div className="stay-card__image">
            <Image data-stay-image="serengeti" src={accommodationStyles.Premium.serengeti.image} alt={accommodationStyles.Premium.serengeti.imageAlt} fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="(max-width: 800px) 100vw, 588px" />
            <span>Example photo</span>
            <a className="stay-card__credit" data-stay-credit="serengeti" href="/image-credits.html" target="_blank" rel="noreferrer" aria-label="Safari example photo credits (opens in a new tab)" hidden>Photo credit</a>
          </div>
          <Eyebrow>Days 1–3 · Serengeti</Eyebrow>
          <h3 data-stay-title="serengeti">{accommodationStyles.Premium.serengeti.title}</h3>
          <p data-stay-description="serengeti">{accommodationStyles.Premium.serengeti.description}</p>
        </article>
        <article className="stay-card">
          <div className="stay-card__image">
            <Image data-stay-image="zanzibar" src={accommodationStyles.Premium.zanzibar.image} alt={accommodationStyles.Premium.zanzibar.imageAlt} fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="(max-width: 800px) 100vw, 588px" />
            <span>Example photo</span>
            <a className="stay-card__credit" data-stay-credit="zanzibar" href="/image-credits.html" target="_blank" rel="noreferrer" aria-label="Zanzibar example photo credits (opens in a new tab)" hidden>Photo credit</a>
          </div>
          <Eyebrow>Days 4–7 · Zanzibar</Eyebrow>
          <h3 data-stay-title="zanzibar">{accommodationStyles.Premium.zanzibar.title}</h3>
          <p data-stay-description="zanzibar">{accommodationStyles.Premium.zanzibar.description}</p>
        </article>
      </div>
    </section>
  );
}

function Kilimanjaro() {
  const points = [
    ["/icons/kili-1.svg", "Adds extra travel days before your safari"],
    ["/icons/kili-2.svg", "Priced separately from this Safari + Zanzibar offer"],
    ["/icons/kili-3.svg", "Planned with our experienced mountain guides"],
  ];
  return (
    <section className="kilimanjaro section" id="kilimanjaro" aria-labelledby="kilimanjaro-title">
      <div className="kilimanjaro__inner">
        <div className="kilimanjaro__main-image">
          <Image src="/images/trek-1.webp" alt="Mount Kilimanjaro glowing at sunrise" fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="(max-width: 800px) 100vw, 640px" />
        </div>
        <div className="kilimanjaro__copy">
          <span className="outline-badge">Optional extension · Paid add-on</span>
          <h2 id="kilimanjaro-title">Want to Climb Kilimanjaro Too?</h2>
          <p>Planning a bigger Tanzania adventure? We can also arrange a Kilimanjaro trek before your safari. Tell us what you’d like to experience and we’ll put together a trip that works for you.</p>
          <ul className="kilimanjaro__points">
            {points.map(([icon, label]) => (
              <li key={label}><Icon src={icon} size={20} /><span>{label}</span></li>
            ))}
          </ul>
          <div className="kilimanjaro__photos">
            <Image src="/images/trek-2.webp" alt="GAPI trekkers on a Kilimanjaro trail" fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="234px" />
            <Image src="/images/kilimanjaro.webp" alt="Tents at a Kilimanjaro mountain camp" fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="234px" />
          </div>
          <small>Photos from GAPI Kilimanjaro treks</small>
          <ButtonLink kilimanjaro variant="dark">Ask About Kilimanjaro</ButtonLink>
        </div>
      </div>
    </section>
  );
}

const advantages = [
  ["/icons/why-4.svg", "Private, customized safari experiences"],
  ["/icons/why-1.svg", "Experienced Tanzanian guides"],
  ["/icons/why-3.svg", "Locally based team in Arusha"],
  ["/icons/why-2.svg", "Personal assistance planning the trip"],
];

const guides = [
  ["/images/why-image-3.webp", "Gapi Stephano", "Founder & lead guide", "11 years guiding"],
  ["/images/why-image-2.webp", "Lameck Stanslaus", "Senior safari guide", "11 years · leopard specialist"],
  ["/images/why-image-4.webp", "John Mazigwa", "Mountain & cultural guide", "200+ Kilimanjaro summits"],
  ["/images/why-image-1.webp", "Richard Mbuya", "Migration specialist", "300+ Mara crossings"],
];

function WhyGapi() {
  return (
    <section className="why section" id="why-gapi" aria-labelledby="why-title">
      <div className="why__intro">
        <div className="why__copy">
          <Eyebrow light>Why travel with GAPI</Eyebrow>
          <h2 id="why-title">Your Trip, Planned by Local Experts.</h2>
          <p>A Tanzanian-owned team based in Arusha. We plan every trip personally, from first message to last beach day.</p>
          <div className="why__advantages">
            {advantages.map(([icon, label]) => (
              <article key={label}>
                <span className="why__icon"><Icon src={icon} size={22} /></span>
                <h3>{label}</h3>
              </article>
            ))}
          </div>
        </div>
        <div className="why__main-image">
          <Image src="/images/why-image-1.webp" alt="GAPI guide Richard Mbuya looking for wildlife from a safari vehicle" fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="500px" />
          <span>GAPI guide Richard Mbuya on a game drive</span>
        </div>
      </div>
      <div className="why__facts">
        <div><strong>Est. 2015</strong><span>Planning trips in Tanzania</span></div>
        <div><strong>100%</strong><span>Tanzanian owned</span></div>
        <div><strong>Arusha</strong><span>Head office, Tanzania</span></div>
        <div><strong>TATO</strong><span>Member, Tanzania Association of Tour Operators</span></div>
      </div>
      <div className="why__guides">
        <h3>Meet some of our guides</h3>
        <div className="guide-grid">
          {guides.map(([image, name, role, fact]) => (
            <article className="guide-card" key={name}>
              <div className="guide-card__image"><Image src={image} alt={`${name}, ${role}`} fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="282px" /></div>
              <h4>{name}</h4>
              <p>{role}</p>
              <small>{fact}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const inclusionGroups = [
  {
    title: "Included in this offer",
    icon: "/icons/included-1.svg",
    bullet: "/icons/included-2.svg",
    tone: "olive",
    items: [
      "3 days of private Serengeti safari",
      "Experienced local safari guide",
      "4 days in Zanzibar — the extra day free",
      "Personal trip planning by our Arusha team",
    ],
  },
  {
    title: "Confirmed in your quote",
    icon: "/icons/included-4.svg",
    bullet: "/icons/included-3.svg",
    tone: "gold",
    items: [
      "Safari vehicle details",
      "Serengeti safari accommodation",
      "Zanzibar accommodation",
      "Park entry fees",
      "Meals",
      "Airport and hotel transfers",
      "Travel between the Serengeti and Zanzibar",
    ],
  },
  {
    title: "Not included",
    icon: "/icons/included-5.svg",
    bullet: "/icons/included-6.svg",
    tone: "muted",
    items: [
      "International flights",
      "Visas and travel insurance",
      "Tips and personal expenses",
      "Optional activities and excursions",
      "Kilimanjaro trek (optional paid extension)",
    ],
  },
];

function Included() {
  return (
    <section className="included section" id="included" aria-labelledby="included-title">
      <div className="section-heading included__heading">
        <Eyebrow>What’s included</Eyebrow>
        <h2 id="included-title">Clear from the start.</h2>
      </div>
      <div className="included__grid">
        {inclusionGroups.map((group) => (
          <article className="included-card" key={group.title}>
            <h3><span className={`included-card__icon included-card__icon--${group.tone}`}><Icon src={group.icon} size={16} /></span>{group.title}</h3>
            <ul>
              {group.items.map((item) => <li key={item}><Icon src={group.bullet} size={5} /><span>{item}</span></li>)}
            </ul>
          </article>
        ))}
      </div>
      <p className="included__note">Final inclusions and exclusions are listed in your personalized quote before you book.</p>
    </section>
  );
}

function Quote() {
  return (
    <section className="quote section" id="quote" aria-label="Get your free quote">
      <div className="quote__card">
        <aside className="quote__recap">
          <Image src="/images/quote-recap.webp" alt="Aerial view of a Zanzibar resort and turquoise ocean" fill unoptimized loading="lazy" placeholder="blur" blurDataURL={IMAGE_BLUR} sizes="520px" />
          <div className="quote__shade" />
          <div className="quote__recap-content">
            <Eyebrow light>Your package</Eyebrow>
            <h2><span>3 Serengeti Days +</span><span>4 Zanzibar Days</span></h2>
            <strong className="quote__free">Extra Zanzibar day free</strong>
            <ul>
              <CheckItem light>Private Serengeti safari with an experienced local guide</CheckItem>
              <CheckItem light>Accommodation matched to your preferred style</CheckItem>
              <CheckItem light>Zanzibar beach time at your own pace</CheckItem>
              <CheckItem light>Personal help from our Arusha team</CheckItem>
            </ul>
            <div className="quote__contact">
              <h3>Prefer to chat?</h3>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer"><Icon src="/icons/hero-4.svg" size={18} />WhatsApp +255 755 002 863</a>
              <a href={EMAIL_URL}><Icon src="/icons/footer-2.svg" size={18} />info@gapiafricasafaris.com</a>
              <small>Mon–Sat, 08:00–18:00 EAT</small>
            </div>
          </div>
        </aside>
        <QuoteForm />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="faq section" id="faq" aria-labelledby="faq-title">
      <div className="section-heading faq__heading">
        <Eyebrow>FAQ</Eyebrow>
        <h2 id="faq-title">Good questions.</h2>
      </div>
      <FaqList />
      <p className="faq__contact">Another question? WhatsApp us on <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">+255 755 002 863</a></p>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer__brand">
        <Image src="/images/gapi-logo.png" alt="GAPI Africa Safaris" width={85} height={60} />
        <div><strong>GAPI Africa Safaris</strong><span>Arusha, Tanzania · 100% Tanzanian owned · TATO member</span><WebsiteCredit /></div>
      </div>
      <div className="footer__contacts">
        <a className="footer__button footer__button--primary" href={MAIN_SITE_URL} target="_blank" rel="noreferrer">Visit main GAPI website <span aria-hidden="true">↗</span></a>
        <a className="footer__button" href={PHONE_URL}><Icon src="/icons/footer-1.svg" size={16} />+255 755 002 863</a>
        <a className="footer__button" href={EMAIL_URL}><Icon src="/icons/footer-2.svg" size={16} />info@gapiafricasafaris.com</a>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "TravelAgency"],
        "@id": "https://gapiafricasafaris.com/#organization",
        name: "GAPI Africa Safaris",
        logo: "https://gapiafricasafaris.com/images/gapi-logo.png",
        address: { "@type": "PostalAddress", addressLocality: "Arusha", addressCountry: "TZ" },
        telephone: "+255755002863",
        email: "info@gapiafricasafaris.com",
        url: "https://gapiafricasafaris.com",
      },
      {
        "@type": "WebSite",
        "@id": "https://gapiafricasafaris.com/#website",
        name: "GAPI Africa Safaris",
        url: "https://gapiafricasafaris.com",
        publisher: { "@id": "https://gapiafricasafaris.com/#organization" },
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": "https://gapiafricasafaris.com/#faq",
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Offer />
        <Experience />
        <Stay />
        <Kilimanjaro />
        <WhyGapi />
        <Included />
        <Quote />
        <Faq />
      </main>
      <Footer />
      <InteractionScript />
    </>
  );
}
