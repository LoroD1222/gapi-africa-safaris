import Head from "next/head";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  BedDouble,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Crown,
  Info,
  Star,
  Utensils,
  X,
} from "lucide-react";
import type { Itinerary } from "@/content/itineraries";
import { getItineraryRouteStops } from "@/content/itinerary-route-stops";
import { accommodationStyles } from "./accommodation";
import ItineraryEnquiry from "./ItineraryEnquiry";
import ItineraryRouteMap from "./ItineraryRouteMap";
import WebsiteCredit from "./WebsiteCredit";
import s from "./ItineraryPages.module.css";

const origin = (process.env.NEXT_PUBLIC_SITE_URL || "https://gapiafricasafaris.com").replace(/\/$/, "");
const mainSiteUrl = "https://gapiafricasafaris.com/";
const allItinerariesUrl = "https://gapiafricasafaris.com/all-itineraries/";
const whatsapp = (title?: string) => `https://wa.me/255755002863?text=${encodeURIComponent(title ? `Hello GAPI Africa Safaris, I would like to know more about ${title}.` : "Hello GAPI Africa Safaris, please help me plan a Tanzania trip.")}`;

export function TripMetadata({ title, description, path, image, schema }: { title: string; description: string; path: string; image: string; schema?: object }) {
  return <Head>
    <title>{title} | GAPI Africa Safaris</title>
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href={`${origin}${path}`} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="GAPI Africa Safaris" />
    <meta property="og:title" content={`${title} | GAPI Africa Safaris`} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={`${origin}${path}`} />
    <meta property="og:image" content={`${origin}${image}`} />
    <meta property="og:image:alt" content={title} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={`${origin}${image}`} />
    <link rel="icon" href="/favicon.ico" />
    <meta name="theme-color" content="#231b14" />
    {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
  </Head>;
}

export function TripShell({ children }: { children: ReactNode }) {
  return <div className={s.site}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className={`${s.header} ${s.shell}`}>
      <a className={s.brand} href="/" aria-label="GAPI Africa Safaris home"><Image src="/images/gapi-logo.png" alt="GAPI Africa Safaris" width={92} height={65} /></a>
      <nav aria-label="Main navigation"><a href="/">Safari + beach offer</a><a href="/itineraries" className={s.currentNav}>Our itineraries</a><a className={s.mainSiteLink} href={mainSiteUrl} target="_blank" rel="noreferrer">Main GAPI website <span aria-hidden="true">↗</span></a><a className={s.headerContact} href={whatsapp()} target="_blank" rel="noreferrer">Talk to a local expert <span aria-hidden="true">↗</span></a></nav>
    </header>
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className={s.footer}>
      <div className={s.shell}>
        <div><Image src="/images/gapi-logo.png" alt="GAPI Africa Safaris" width={85} height={60} /><h2>Your Tanzania. Your way.</h2><p>Locally planned journeys, from the mountain to the ocean.</p></div>
        <nav aria-label="Footer navigation"><a href={mainSiteUrl} target="_blank" rel="noreferrer">Visit main GAPI website ↗</a><a href="/itineraries">Explore all itineraries</a><a href="/">Serengeti + Zanzibar offer</a><a href="tel:+255755002863">+255 755 002 863</a><a href="mailto:info@gapiafricasafaris.com">info@gapiafricasafaris.com</a></nav>
      </div>
      <div className={`${s.shell} ${s.footerBottom}`}><span>GAPI Africa Safaris · Arusha, Tanzania</span><span>Every journey starts with a conversation.</span><WebsiteCredit /></div>
    </footer>
  </div>;
}

function Eyebrow({ children }: { children: ReactNode }) { return <p className={s.eyebrow}>{children}</p>; }
function Arrow() { return <ArrowUpRight aria-hidden="true" />; }

export function TripCard({ trip }: { trip: Itinerary }) {
  return <article className={s.card} data-trip-card data-category={trip.category}>
    <a href={`/itineraries/${trip.slug}`} className={s.cardImage} tabIndex={-1} aria-hidden="true"><Image src={trip.hero.src} alt="" fill sizes="(max-width: 650px) 100vw, (max-width: 1000px) 50vw, 33vw" /><span>{trip.category === "Combo" ? "Safari + beach" : trip.category}</span></a>
    <div className={s.cardCopy}><p className={s.cardMeta}>{trip.duration === 1 ? "Full-day adventure" : `${trip.duration} days of discovery`}<span>Tanzania</span></p><h3><a href={`/itineraries/${trip.slug}`}>{trip.shortTitle}</a></h3><p>{trip.summary}</p><div className={s.cardBottom}><span>Tailor-made · Quote on request</span><a href={`/itineraries/${trip.slug}`} aria-label={`View ${trip.shortTitle}`}>View itinerary <Arrow /></a></div></div>
  </article>;
}

export function ItineraryDirectory({ trips }: { trips: Itinerary[] }) {
  const [category, setCategory] = useState("All journeys");
  const [query, setQuery] = useState("");
  const categories = ["All journeys", "Kilimanjaro", "Safari", "Day trip", "Zanzibar", "Combo"];
  const filtered = trips.filter(trip => (category === "All journeys" || trip.category === category) && `${trip.title} ${trip.summary} ${trip.region} ${trip.route.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <TripShell>
    <TripMetadata title="Tanzania Safari, Kilimanjaro & Zanzibar Itineraries" description="Explore six GAPI journeys: Kilimanjaro, a northern Tanzania safari, a day hike, Zanzibar, and two safari-and-beach combinations. Plan a trip around you." path="/itineraries" image="/images/itineraries/safari.webp" schema={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: trips.map((trip, index) => ({ "@type": "ListItem", position: index + 1, name: trip.title, url: `${origin}/itineraries/${trip.slug}` })) }} />
    <section className={`${s.directoryHero} ${s.shell}`}>
      <div><Eyebrow>Journeys by GAPI</Eyebrow><h1>Find your kind<br />of Tanzania.</h1><p>Wild plains. Mountain trails. Barefoot island days. Start with a journey you love, and we’ll make it yours.</p><a className={s.primary} href="#journeys">Explore our itineraries <span aria-hidden="true">↓</span></a></div>
      <div className={s.directoryPhoto}><Image src="/images/itineraries/safari.webp" alt="A male lion resting on the Tanzanian savannah" fill priority sizes="(max-width: 800px) 100vw, 52vw" /><div><small>From the savannah to the sea</small><strong>One country.<br />So many ways to explore.</strong></div></div>
    </section>
    <section className={`${s.directory} ${s.shell}`} id="journeys" aria-labelledby="journeys-title">
      <div className={s.sectionHeading}><div><Eyebrow>A little inspiration</Eyebrow><h2 id="journeys-title">Where will your story begin?</h2></div><p>Six starting points. A trip that’s entirely yours.</p></div>
      <div className={s.filters}><div role="group" aria-label="Filter itineraries by category">{categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item === "Combo" ? "Safari + beach" : item}</button>)}</div><label><span className="sr-only">Search itineraries</span><input type="search" placeholder="Search a place or journey…" value={query} onChange={event => setQuery(event.target.value)} /></label></div>
      <p className={s.results} role="status">{filtered.length} {filtered.length === 1 ? "journey" : "journeys"} to inspire you</p>
      <div className={s.cardGrid}>{filtered.map(trip => <TripCard key={trip.slug} trip={trip} />)}</div>
      {!filtered.length && <div className={s.empty}><h3>No journeys found</h3><p>Try another place or explore all our itineraries.</p><button className={s.primary} onClick={() => { setCategory("All journeys"); setQuery(""); }}>Show all journeys</button></div>}
      <aside className={s.directoryCta} aria-labelledby="more-gapi-itineraries"><div><Eyebrow>More GAPI journeys</Eyebrow><h2 id="more-gapi-itineraries">Looking for even more itineraries?</h2><p>Visit the main GAPI Africa Safaris website to explore the complete collection of safaris, Kilimanjaro climbs, island escapes and private journeys.</p></div><div className={s.directoryCtaActions}><a href={allItinerariesUrl} className={s.primary} target="_blank" rel="noreferrer">Explore more itineraries <span aria-hidden="true">↗</span></a><a href={whatsapp()} className={s.textLink} target="_blank" rel="noreferrer">Ask our local team <span aria-hidden="true">↗</span></a></div></aside>
    </section>
  </TripShell>;
}

function PhotoGallery({ images }: { images: Itinerary["gallery"] }) {
  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const photo = images[active];
  const showPrevious = () => setActive(current => (current + images.length - 1) % images.length);
  const showNext = () => setActive(current => (current + 1) % images.length);

  return <div
    className={s.gallery}
    role="region"
    aria-roledescription="carousel"
    aria-label="Trip photo gallery"
    tabIndex={0}
    onKeyDown={event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); showPrevious(); }
      if (event.key === "ArrowRight") { event.preventDefault(); showNext(); }
    }}
  >
    <figure
      className={s.galleryMain}
      onTouchStart={event => { touchStartX.current = event.changedTouches[0]?.clientX ?? null; }}
      onTouchEnd={event => {
        if (touchStartX.current === null) return;
        const distance = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(distance) < 45) return;
        if (distance > 0) showPrevious(); else showNext();
      }}
    >
      <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="(max-width: 900px) 100vw, 45vw" />
      <figcaption>
        <span className={s.galleryCounter} aria-live="polite" aria-atomic="true">Photo {active + 1} of {images.length}</span>
        {images.length > 1 && <div className={s.galleryControls}>
          <button type="button" aria-label="Previous photo" title="Previous photo" onClick={showPrevious}><ChevronLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next photo" title="Next photo" onClick={showNext}><ChevronRight aria-hidden="true" /></button>
        </div>}
      </figcaption>
    </figure>
    {images.length > 1 && <div className={s.thumbnails} aria-label="Choose a gallery photo">{images.map((item, index) => <button key={`${item.src}-${index}`} type="button" aria-label={`Show photo ${index + 1}: ${item.alt}`} aria-pressed={index === active} onClick={() => setActive(index)}><Image src={item.src} alt="" fill sizes="120px" /></button>)}</div>}
    <p className={s.photoNote}>Destination inspiration. Specific stays and arrangements are confirmed in your quote.</p>
  </div>;
}

const itineraryVisuals: Record<string, { src: string; alt: string }[]> = {
  "kilimanjaro-northern-circuit": [
    { src: "/images/itineraries/day-trek.webp", alt: "Kilimanjaro’s snow-covered summit above the clouds" },
    { src: "/images/envato/kilimanjaro-hikers.webp", alt: "Hikers crossing Kilimanjaro’s open alpine landscape" },
    { src: "/images/itineraries/kilimanjaro-savannah.webp", alt: "Mount Kilimanjaro rising beyond the Tanzania savannah" },
    { src: "/images/envato/kilimanjaro-horombo.webp", alt: "Mount Kilimanjaro seen across the Horombo highlands" },
    { src: "/images/itineraries/kilimanjaro.webp", alt: "An aerial view of Kilimanjaro’s summit and volcanic ridges" },
  ],
  "northern-tanzania-wildlife-culture": [
    { src: "/images/itineraries/tarangire.webp", alt: "An elephant walking near a baobab in Tarangire country" },
    { src: "/images/itineraries/cultural-encounter.webp", alt: "A Maasai shepherd watching cattle in open grassland" },
    { src: "/images/envato/serengeti-herd-landscape.webp", alt: "Zebras and wildebeest grazing across the Serengeti plains" },
    { src: "/images/itineraries/migration.webp", alt: "Wildebeest spread across the plains" },
    { src: "/images/itineraries/serengeti-pair.webp", alt: "A lion and lioness resting on the grasslands" },
    { src: "/images/itineraries/ngorongoro.webp", alt: "A buffalo with oxpeckers in crater grassland" },
  ],
  "kilimanjaro-machame-day-hike": [
    { src: "/images/envato/kilimanjaro-hikers.webp", alt: "Hikers crossing Kilimanjaro’s open alpine landscape" },
  ],
  "zanzibar-stone-town-beach": [
    { src: "/images/itineraries/zanzibar.webp", alt: "Zanzibar’s white-sand coast and turquoise water" },
    { src: "/images/envato/zanzibar-stone-town-dhow.webp", alt: "A traditional dhow sailing off Stone Town, Zanzibar" },
    { src: "/images/envato/zanzibar-muyuni-landscape.webp", alt: "A traditional wooden boat on the white sands of Muyuni Beach, Zanzibar" },
    { src: "/images/experience-zanzibar.jpg", alt: "A traditional Zanzibar coastal experience" },
    { src: "/images/itineraries/island.webp", alt: "A sandy island beach and clear blue ocean" },
  ],
  "serengeti-zanzibar-seven-days": [
    { src: "/images/itineraries/safari.webp", alt: "A male lion resting on the savannah" },
    { src: "/images/itineraries/zebras.webp", alt: "Zebras splashing through water during a crossing" },
    { src: "/images/itineraries/migration.webp", alt: "Wildebeest herds crossing the Serengeti plains" },
    { src: "/images/envato/serengeti-herd-landscape.webp", alt: "Zebras and wildebeest grazing across the Serengeti plains" },
    { src: "/images/envato/zanzibar-stone-town-dhow.webp", alt: "A traditional dhow sailing off Stone Town, Zanzibar" },
    { src: "/images/envato/zanzibar-muyuni-landscape.webp", alt: "A traditional wooden boat on the white sands of Muyuni Beach, Zanzibar" },
  ],
  "tanzania-safari-zanzibar-honeymoon": [
    { src: "/images/why-image-2.webp", alt: "Green northern Tanzania landscape near Arusha" },
    { src: "/images/itineraries/ngorongoro.webp", alt: "A buffalo with oxpeckers in crater grassland" },
    { src: "/images/itineraries/serengeti-pair.webp", alt: "A lion and lioness resting in Tanzania" },
    { src: "/images/envato/serengeti-herd-landscape.webp", alt: "Zebras and wildebeest grazing across the Serengeti plains" },
    { src: "/images/itineraries/migration.webp", alt: "Wildebeest across the Serengeti plains" },
    { src: "/images/itineraries/zebras.webp", alt: "Zebras splashing through a river crossing" },
    { src: "/images/envato/zanzibar-stone-town-dhow.webp", alt: "A traditional dhow sailing off Stone Town, Zanzibar" },
    { src: "/images/envato/zanzibar-muyuni-landscape.webp", alt: "A traditional wooden boat on the white sands of Muyuni Beach, Zanzibar" },
    { src: "/images/itineraries/island.webp", alt: "A sandy beach and clear blue ocean" },
  ],
};

function getDayVisual(trip: Itinerary, index: number) {
  const pool = itineraryVisuals[trip.slug] || trip.gallery;
  return trip.days[index].image || pool[index % pool.length] || trip.hero;
}

type StayTier = "Luxury" | "Mid-range" | "Budget";
type StayOption = { tier: StayTier; property: string; images: { src: string; alt: string }[] };

const mountainStayImages = [
  { src: "/images/itineraries/kilimanjaro-camp.webp", alt: "A mountain camp beneath Kilimanjaro" },
  { src: "/images/trek-2.webp", alt: "A Kilimanjaro mountain camp and trekking landscape" },
  { src: "/images/itineraries/day-trek.webp", alt: "Kilimanjaro above the clouds near camp" },
];
const safariStayImages = [
  { src: "/images/stay-comfort-serengeti.webp", alt: "A mid-range tented safari camp in northern Tanzania" },
  { src: "/images/stay-serengeti.webp", alt: "A safari camp veranda in the Serengeti" },
  { src: "/images/stay-luxury-serengeti.webp", alt: "A comfortable safari lodge in northern Tanzania" },
];
const zanzibarStayImages = [
  { src: "/images/stay-comfort-zanzibar.webp", alt: "A mid-range Zanzibar beach stay" },
  { src: "/images/stay-zanzibar.webp", alt: "A Zanzibar resort beside the Indian Ocean" },
  { src: "/images/stay-luxury-zanzibar.webp", alt: "A premium Zanzibar beach retreat" },
];
const tierImages = <T,>(images: T[], primary: number) => images.map((_, index) => images[(index + primary) % images.length]);
const serengetiNamedStays: StayOption[] = [
  { tier: "Budget", property: accommodationStyles.Comfort.serengeti.title, images: tierImages(safariStayImages, 0) },
  { tier: "Mid-range", property: accommodationStyles.Premium.serengeti.title, images: tierImages(safariStayImages, 1) },
  { tier: "Luxury", property: accommodationStyles.Luxury.serengeti.title, images: tierImages(safariStayImages, 2) },
];
const zanzibarNamedStays: StayOption[] = [
  { tier: "Budget", property: accommodationStyles.Comfort.zanzibar.title, images: tierImages(zanzibarStayImages, 0) },
  { tier: "Mid-range", property: accommodationStyles.Premium.zanzibar.title, images: tierImages(zanzibarStayImages, 1) },
  { tier: "Luxury", property: accommodationStyles.Luxury.zanzibar.title, images: tierImages(zanzibarStayImages, 2) },
];
const arushaStayImages = [
  { src: "/images/accommodations/mount-meru-hotel.jpg", alt: "A hotel stay in Arusha" },
  { src: "/images/accommodations/arumeru-river-lodge.jpg", alt: "A lodge stay near Arusha" },
  { src: "/images/accommodations/arusha-coffee-lodge.jpg", alt: "A lodge in the green outskirts of Arusha" },
];

function stayOptionsForDay(trip: Itinerary, index: number): StayOption[] {
  const day = trip.days[index];
  const last = index === trip.days.length - 1;
  if (trip.category === "Day trip" || last) return [];

  if (trip.category === "Kilimanjaro") {
    const property = index === 8 ? "Moshi hotel or lodge" : `${day.location} mountain camp`;
    return [{ tier: "Mid-range", property, images: index === 8 ? arushaStayImages : mountainStayImages }];
  }

  const coastDay = trip.category === "Zanzibar" || /zanzibar|stone town|beach|nungwi|ocean/i.test(`${day.title} ${day.location}`);
  if (coastDay) {
    if (/stone town/i.test(`${day.title} ${day.location}`)) return [{ tier: "Mid-range", property: "Stone Town hotel", images: zanzibarStayImages }];
    return zanzibarNamedStays;
  }

  if (/serengeti|ndutu/i.test(`${day.title} ${day.location}`)) return serengetiNamedStays;

  const arushaDay = /arusha/i.test(`${day.title} ${day.location}`);
  return [{
    tier: "Mid-range",
    property: arushaDay ? "Arusha hotel or lodge" : `${day.location} camp or lodge`,
    images: arushaDay ? arushaStayImages : safariStayImages,
  }];
}

function AccommodationOptions({ dayNumber, stays }: { dayNumber: number; stays: StayOption[] }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mealInfoOpen, setMealInfoOpen] = useState(false);
  const selected = stays[selectedIndex] ?? stays[0];
  const slides = selected?.images ?? [];
  const slide = slides[slideIndex] ?? slides[0];

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setSlideIndex(current => (current + 1) % slides.length), 4500);
    return () => window.clearInterval(timer);
  }, [paused, selectedIndex, slides.length]);

  if (!selected || !slide) return null;
  const move = (direction: number) => setSlideIndex(current => (current + direction + slides.length) % slides.length);

  return <>
    <div className={s.dayMeta}>
      <span className={s.accommodationLabel}><span className={s.metaIcon} aria-hidden="true"><BedDouble /></span>Day {dayNumber} · Accommodation</span>
      <button className={s.mealButton} type="button" aria-expanded={mealInfoOpen} aria-controls={`meal-note-${dayNumber}`} onClick={() => setMealInfoOpen(open => !open)}>
        <Utensils aria-hidden="true" />
        <span>Meal plan confirmed in quote</span>
        <Info aria-hidden="true" />
      </button>
    </div>
    {mealInfoOpen && <p className={s.mealNote} id={`meal-note-${dayNumber}`}>The daily meal plan and any dietary arrangements are confirmed in your final trip proposal.</p>}
    <div className={s.lodge}>
      <div className={s.lodgeOptions} role="group" aria-label={`Day ${dayNumber} accommodation options`}>
        <p>Options based on your packages:</p>
        {stays.map((stay, index) => {
          const active = selectedIndex === index;
          return <button type="button" className={`${s.lodgeOption}${active ? ` ${s.lodgeOptionActive}` : ""}`} aria-pressed={active} onClick={() => { setSelectedIndex(index); setSlideIndex(0); }} key={`${stay.tier}-${stay.property}`}>
            <span className={s.lodgeTier}><span className={s.lodgeTierIcon} aria-hidden="true">{stay.tier === "Luxury" ? <Crown /> : <Star />}</span>{stay.tier}</span>
            <span className={s.lodgeName}>{stay.property}</span>
          </button>;
        })}
        <small>Property availability and the final room category are confirmed in your trip proposal.</small>
      </div>
      <figure className={s.lodgeGallery} aria-live="polite" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
        <Image key={`${selectedIndex}-${slideIndex}-${slide.src}`} src={slide.src} alt={slide.alt} width={900} height={600} />
        <span className={s.accommodationExample}>Example style</span>
        <span className={`${s.accommodationTier} ${selected.tier === "Luxury" ? s.accommodationTierLuxury : selected.tier === "Budget" ? s.accommodationTierBudget : s.accommodationTierMidrange}`}>{selected.tier}</span>
        <div className={s.lodgeArrows}>
          <button type="button" aria-label={`Previous ${selected.tier.toLowerCase()} accommodation image`} onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
          <span>{slideIndex + 1} / {slides.length}</span>
          <button type="button" aria-label={`Next ${selected.tier.toLowerCase()} accommodation image`} onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
        </div>
        <figcaption>{selected.property}</figcaption>
      </figure>
    </div>
  </>;
}

function DayByDay({ trip }: { trip: Itinerary }) {
  const [openDays, setOpenDays] = useState<Set<number>>(() => new Set([0]));
  const [selected, setSelected] = useState(0);
  const routeStops = getItineraryRouteStops(trip);
  const allOpen = openDays.size === trip.days.length;
  function toggleDay(index: number) {
    const stopIndex = routeStops.findIndex(stop => stop.dayNumber === index + 1);
    if (stopIndex >= 0) setSelected(stopIndex);
    setOpenDays(current => { const next = new Set(current); if (next.has(index)) next.delete(index); else next.add(index); return next; });
  }
  function selectDay(index: number) {
    const stopIndex = routeStops.findIndex(stop => stop.dayNumber === index + 1);
    if (stopIndex >= 0) setSelected(stopIndex);
    setOpenDays(current => new Set([...current, index]));
    document.getElementById(`day-${index + 1}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }
  const activeStop = routeStops[selected];
  return <section className={`${s.daySection} ${s.shell}`} id="itinerary" aria-labelledby="itinerary-title">
    <aside className={s.routeAside} aria-label="Your trip route"><div className={s.routeSticky}>
      <div className={s.routeCard}>{routeStops.length > 0 && <ItineraryRouteMap stops={routeStops} selectedIndex={selected} onSelect={setSelected} />}<div className={s.routeBody}><Eyebrow>Your journey, day by day</Eyebrow><ol>{routeStops.map((stop, index) => <li key={`${stop.name}-${index}`}><button type="button" aria-pressed={selected === index} onClick={() => selectDay(stop.dayNumber - 1)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{stop.name}</strong><small>{stop.label}</small></button></li>)}</ol>{activeStop && <div className={s.routeDetail} aria-live="polite"><strong>{activeStop.name}</strong><p>{activeStop.description}</p><button type="button" onClick={() => selectDay(activeStop.dayNumber - 1)}>Open day {activeStop.dayNumber} <Arrow /></button></div>}</div></div>
      <div className={s.planCard}><div className={s.planCardCopy}><Eyebrow>Plan your trip</Eyebrow><h3>A local team.<br />A journey that’s yours.</h3><p>Share your dates and ideas with our Arusha team. We’ll help shape the details.</p></div><div className={s.planCardActions}><a href="#enquire" className={s.primary}>Request a quote <Arrow /></a><a className={s.textLink} href={whatsapp(trip.title)} target="_blank" rel="noreferrer">Ask a question</a></div></div>
    </div></aside>
    <div className={s.days}><div className={s.daysHeading}><div><Eyebrow>Daily plan</Eyebrow><h2 id="itinerary-title">Itinerary</h2></div><button type="button" className={s.outlineButton} aria-expanded={allOpen} onClick={() => setOpenDays(allOpen ? new Set() : new Set(trip.days.map((_, index) => index)))}>{allOpen ? "Collapse all days" : "Show all days"}</button></div>
      {trip.days.map((day, index) => {
        const visual = getDayVisual(trip, index);
        const stays = stayOptionsForDay(trip, index);
        return <details className={s.day} key={index} id={`day-${index + 1}`} data-itinerary-day={index + 1} open={openDays.has(index)}><summary onClick={event => { event.preventDefault(); toggleDay(index); }}><span className={s.dayNumber}>Day {index + 1}</span><span className={s.dayDot} aria-hidden="true" /><span className={s.dayName}>{day.title}</span><span className={s.chevron} aria-hidden="true"><ChevronDown /></span></summary><div className={s.dayContent}><p className={s.dayCopy}>{day.description}</p><div className={s.dayExperience}><figure className={s.dayPhoto}><Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 900px) 100vw, 42vw" /></figure><div className={s.activities}><span>Experiences today</span><ul>{day.activities.map(activity => <li key={activity}><Check aria-hidden="true" />{activity}</li>)}</ul></div></div>
          {stays.length > 0 && <AccommodationOptions dayNumber={index + 1} stays={stays} />}
        </div></details>;
      })}
      {trip.note && <p className={s.itineraryNote}>{trip.note}</p>}
      <button type="button" className={`${s.textLink} ${s.printButton}`} onClick={() => { setOpenDays(new Set(trip.days.map((_, index) => index))); window.setTimeout(() => window.print(), 100); }}>Print or save this itinerary as PDF <Arrow /></button>
    </div>
  </section>;
}

export function ItineraryDetail({ trip, related }: { trip: Itinerary; related: Itinerary[] }) {
  const path = `/itineraries/${trip.slug}`;
  return <TripShell>
    <TripMetadata title={trip.title} description={trip.summary} path={path} image={trip.hero.src} schema={{ "@context": "https://schema.org", "@graph": [{ "@type": "TouristTrip", name: trip.title, description: trip.summary, url: `${origin}${path}`, image: `${origin}${trip.hero.src}`, touristType: trip.category, itinerary: { "@type": "ItemList", itemListElement: trip.days.map((day, index) => ({ "@type": "ListItem", position: index + 1, name: day.title })) }, provider: { "@type": "TravelAgency", name: "GAPI Africa Safaris", url: origin, telephone: "+255755002863" } }, { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: origin }, { "@type": "ListItem", position: 2, name: "Itineraries", item: `${origin}/itineraries` }, { "@type": "ListItem", position: 3, name: trip.title, item: `${origin}${path}` }] }] }} />
    <section className={`${s.hero} ${s.shell}`}><Image src={trip.hero.src} alt={trip.hero.alt} fill priority sizes="(max-width: 650px) 1100px, 100vw" /><div className={s.heroShade} /><div className={s.heroCopy}><nav className={s.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/itineraries">Itineraries</a><span>/</span><span>{trip.category}</span></nav><Eyebrow>{trip.duration === 1 ? "One extraordinary day" : `${trip.duration} days of discovery`} · {trip.category === "Combo" ? "Safari & beach" : trip.category}</Eyebrow><h1>{trip.shortTitle}</h1><p>{trip.summary}</p><div className={s.heroActions}><a className={s.lightButton} href="#enquire">Get a free quote <Arrow /></a><a href={whatsapp(trip.title)} target="_blank" rel="noreferrer">Chat with GAPI <Arrow /></a></div></div><aside className={s.heroQuote}><small>Your journey, personalized</small><strong>Quote on request</strong><p>Your dates, group size and preferred travel style shape the final price.</p><hr /><div><span aria-hidden="true">✧</span><p><b>Planned by our local team</b><br />Based in Arusha, Tanzania</p></div></aside></section>
    <section className={`${s.facts} ${s.shell}`} aria-label="Trip at a glance">{[["01", "Duration", trip.duration === 1 ? "Full day" : `${trip.duration} days`], ["02", "Experience", trip.category === "Combo" ? "Safari + beach" : trip.category], ["03", "Explore", trip.region], ["04", "Your route", `${trip.route.length} highlights`], ["05", "Planning", "Tailored to you"]].map(([number, label, value]) => <div key={label}><span aria-hidden="true">{number}</span><div><small>{label}</small><strong>{value}</strong></div></div>)}</section>
    <nav className={s.sectionNav} aria-label="Trip sections"><div className={s.shell}><div><a href="#overview">Overview</a><a href="#itinerary">Itinerary</a><a href="#included">What’s included</a><a href="#enquire">Price & quote</a><a href="#trip-faq">FAQ</a></div><a className={s.primary} href="#enquire">Plan this trip <Arrow /></a></div></nav>
    <section className={`${s.overview} ${s.shell}`} id="overview"><div><Eyebrow>The journey</Eyebrow><h2>A little closer to<br />extraordinary.</h2><p>{trip.description}</p><h3>The highlights</h3><ul className={s.highlights}>{trip.highlights.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><div className={s.routeLine}><small>Your route</small><p>{trip.route.join(" → ")}</p></div></div><PhotoGallery key={trip.slug} images={trip.gallery.length ? trip.gallery : [trip.hero]} /></section>
    <DayByDay key={trip.slug} trip={trip} />
    <section className={`${s.inclusions} ${s.shell}`} id="included"><Eyebrow>Clear from the start</Eyebrow><h2>Know what to expect.</h2><p>Here’s the starting point. Your personalized quote sets out the final inclusions and exclusions.</p><div>{[{ title: "Part of the experience", items: trip.included, icon: <Check /> }, { title: "Confirmed in your quote", items: trip.confirmed, icon: <Clock3 /> }, { title: "Not included", items: trip.excluded, icon: <X /> }].map((group, index) => <article key={group.title} className={index === 0 ? s.includedPrimary : undefined}><h3><span aria-hidden="true">{group.icon}</span>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className={s.enquire} id="enquire"><div className={s.shell}><div className={s.enquireCopy}><Eyebrow>Your trip, your way</Eyebrow><h2>Let’s make<br />this one yours.</h2><p>No two journeys are quite the same. Tell us when you’d like to travel, who’s coming, and what matters most.</p><div><span>01</span><p><strong>Start with your ideas</strong>Share your dates and travel preferences.</p></div><div><span>02</span><p><strong>We shape the details</strong>Our team prepares a personalized route and quote.</p></div><div><span>03</span><p><strong>You choose your journey</strong>Review your arrangements before you book.</p></div><small>Quote on request · No obligation to book</small></div><ItineraryEnquiry key={trip.slug} title={trip.title} category={trip.category} /></div></section>
    <section className={`${s.related} ${s.shell}`}><div className={s.sectionHeading}><div><Eyebrow>Keep exploring</Eyebrow><h2>More ways to see Tanzania.</h2></div><a className={s.textLink} href="/itineraries">View all itineraries <Arrow /></a></div><div className={s.cardGrid}>{related.map(item => <TripCard key={item.slug} trip={item} />)}</div></section>
    <section className={`${s.faq} ${s.shell}`} id="trip-faq"><div><Eyebrow>Good to know</Eyebrow><h2>A few good questions.</h2><p>Still curious? <a href={whatsapp(trip.title)} target="_blank" rel="noreferrer">Ask our local team ↗</a></p></div><div>{trip.faqs.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true">+</span></summary><p>{item.answer}</p></details>)}</div></section>
  </TripShell>;
}
