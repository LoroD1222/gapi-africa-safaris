export type ItineraryImage = { src: string; alt: string };

export type Itinerary = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Kilimanjaro" | "Safari" | "Day trip" | "Zanzibar" | "Combo";
  duration: number;
  region: string;
  summary: string;
  description: string;
  hero: ItineraryImage;
  gallery: ItineraryImage[];
  highlights: string[];
  route: string[];
  days: {
    title: string;
    location: string;
    description: string;
    activities: string[];
    image?: ItineraryImage;
  }[];
  included: string[];
  confirmed: string[];
  excluded: string[];
  faqs: { question: string; answer: string }[];
  sourceUrls: string[];
  note?: string;
};

const images = {
  mountain: {
    src: "/images/itineraries/kilimanjaro.webp",
    alt: "An aerial view of Kilimanjaro’s summit and volcanic ridges",
  },
  dayTrek: {
    src: "/images/itineraries/day-trek.webp",
    alt: "The snow-covered summit of Kilimanjaro above clouds",
  },
  safari: {
    src: "/images/itineraries/safari.webp",
    alt: "A male lion resting among low shrubs and grass",
  },
  migration: {
    src: "/images/itineraries/migration.webp",
    alt: "A large herd of wildebeest spread across the plains",
  },
  zanzibar: {
    src: "/images/itineraries/zanzibar.webp",
    alt: "Thatched waterfront buildings beside a white-sand beach and turquoise sea",
  },
  island: {
    src: "/images/itineraries/island.webp",
    alt: "An aerial view of a sandy beach and blue ocean",
  },
  trek: {
    src: "/images/trek-1.webp",
    alt: "Kilimanjaro’s snowy summit above clouds at sunset",
  },
  safariStay: {
    src: "/images/stay-serengeti.webp",
    alt: "An example tented safari camp with a wooden veranda",
  },
  beachStay: {
    src: "/images/stay-zanzibar.webp",
    alt: "An example beach resort with a path leading toward the ocean",
  },
  kilimanjaroHorombo: {
    src: "/images/envato/kilimanjaro-horombo.webp",
    alt: "Mount Kilimanjaro seen across the Horombo highlands",
  },
  kilimanjaroHikers: {
    src: "/images/envato/kilimanjaro-hikers.webp",
    alt: "Hikers crossing Kilimanjaro’s open alpine landscape",
  },
  safariTree: {
    src: "/images/envato/serengeti-herd-landscape.webp",
    alt: "Zebras and wildebeest grazing across the Serengeti plains",
  },
  zanzibarDhow: {
    src: "/images/envato/zanzibar-stone-town-dhow.webp",
    alt: "A traditional dhow sailing off Stone Town, Zanzibar",
  },
  zanzibarMuyuni: {
    src: "/images/envato/zanzibar-muyuni-landscape.webp",
    alt: "A traditional wooden boat on the white sands of Muyuni Beach, Zanzibar",
  },
} satisfies Record<string, ItineraryImage>;

const standardExclusions = [
  "International flights",
  "Visas and travel insurance",
  "Tips and personal expenses",
  "Optional experiences not listed in your confirmed quote",
];

const quoteFaq = {
  question: "How is my price confirmed?",
  answer:
    "Tell our Arusha team your dates, group size and accommodation preferences. Your personalized quote will set out the price, availability, inclusions and booking terms before you decide.",
};

const photoFaq = {
  question: "Are the photographs my exact accommodation?",
  answer:
    "The images illustrate the style of the trip. Your named camps, hotels or resorts will be confirmed in your personalized quote, subject to availability.",
};

// Adapted from GAPI's published itineraries, checked on 24 November 2026.
// Prices, named accommodation and wildlife sightings are deliberately not promised.
// The seven-day combo follows the approved offer already on this website; its
// individual days, and the honeymoon's grouped days, are clearly marked samples.
export const itineraries: Itinerary[] = [
  {
    slug: "kilimanjaro-northern-circuit",
    title: "10-Day Kilimanjaro Northern Circuit",
    shortTitle: "Kilimanjaro Northern Circuit",
    category: "Kilimanjaro",
    duration: 10,
    region: "Kilimanjaro · Northern Tanzania",
    summary:
      "Nine trekking days via Lemosho, the Shira Plateau and Kilimanjaro’s quiet northern slopes, followed by departure from Moshi.",
    description:
      "Follow a wide circuit around Kilimanjaro, from rainforest to open moorland and high mountain camps. The route approaches the summit from School Hut and descends through Mweka. This ten-day plan includes nine mountain days and a departure day; arrival arrangements are tailored separately.",
    hero: images.mountain,
    gallery: [images.mountain, images.kilimanjaroHikers, images.kilimanjaroHorombo],
    highlights: [
      "Lemosho rainforest approach",
      "Expansive views from the Shira Plateau",
      "Remote camps on the Northern Circuit",
      "Guided summit attempt at Uhuru Peak",
    ],
    route: ["Lemosho Gate", "Shira Plateau", "Moir Hut", "Northern Circuit", "School Hut", "Uhuru Peak", "Mweka Gate", "Moshi"],
    days: [
      {
        title: "Lemosho Gate to Mti Mkubwa",
        location: "Kilimanjaro rainforest",
        description: "Complete park registration, then begin the guided forest walk to Mti Mkubwa, also known as Big Tree Camp.",
        activities: ["Park registration and guide briefing", "Rainforest trek", "First night at mountain camp"],
        image: images.dayTrek,
      },
      {
        title: "Onto the Shira Plateau",
        location: "Shira 1 Camp",
        description: "Leave the forest for heather and open moorland, reaching the Shira Plateau and your next mountain camp.",
        activities: ["Guided ascent from Mti Mkubwa", "Views toward Kibo", "Overnight at Shira 1"],
      },
      {
        title: "Cross the plateau to Shira 2",
        location: "Shira 2 Camp",
        description: "Walk across the plateau’s volcanic landscape, with time at camp and a short additional walk if your guide recommends it.",
        activities: ["Plateau crossing", "Mountain photography", "Rest at Shira 2"],
      },
      {
        title: "Continue to Moir Hut",
        location: "Moir Hut",
        description: "Head toward the quieter side of the mountain and settle at Moir Hut, ready to enter the Northern Circuit.",
        activities: ["Guided mountain trek", "High-altitude landscapes", "Camp at Moir Hut"],
      },
      {
        title: "Moir Hut to Buffalo Camp",
        location: "Buffalo / Pofu Camp",
        description: "Cross ridges on the northern slopes, with broad views toward Kenya when the weather is clear.",
        activities: ["Northern Circuit trek", "Scenic ridge viewpoints", "Overnight at Buffalo Camp"],
      },
      {
        title: "Follow the northern slopes",
        location: "Third Cave Camp",
        description: "Continue through the remote northern landscape to Third Cave, followed by an evening at camp.",
        activities: ["Guided trek to Third Cave", "Photography stops", "Rest before the higher camps"],
      },
      {
        title: "Prepare at School Hut",
        location: "School Hut",
        description: "Climb into sparse alpine terrain. Your guides check equipment and brief you before an early dinner and rest.",
        activities: ["Ascent to School Hut", "Equipment check", "Summit briefing"],
      },
      {
        title: "Uhuru Peak summit attempt",
        location: "Uhuru Peak → Millennium / Mweka",
        description: "Set out overnight toward Gilman’s Point and Uhuru Peak, then descend to a lower camp. Progress depends on conditions and your guide’s assessment.",
        activities: ["Guided summit attempt", "Crater-rim views, conditions permitting", "Descent to lower camp"],
        image: images.mountain,
      },
      {
        title: "Return through the rainforest",
        location: "Mweka Gate → Moshi",
        description: "Descend to Mweka Gate, complete park formalities and transfer back to Moshi for the night.",
        activities: ["Forest descent", "Park checkout", "Transfer to Moshi"],
      },
      {
        title: "Departure from Moshi",
        location: "Kilimanjaro International Airport",
        description: "Enjoy time in Moshi as your flight schedule allows, then take your arranged airport transfer.",
        activities: ["Time at leisure", "Airport transfer as confirmed"],
      },
    ],
    included: [
      "Professional mountain guides, cook and porters",
      "Mountain tents, mattresses and camping logistics",
      "Meals and drinking water on the mountain",
      "Park, camping and conservation fees for the agreed route",
      "Pre-trek briefing and guided mountain support",
    ],
    confirmed: ["Arrival and airport transfers", "Moshi accommodation before and after the trek", "Personal equipment and rental requirements", "Final route, camp arrangements and departure schedule"],
    excluded: [...standardExclusions, "Personal trekking clothing and equipment unless specified"],
    faqs: [
      { question: "Is this a nine-day or ten-day trip?", answer: "The mountain route covers nine trekking days. This itinerary adds a tenth day for departure from Moshi. Your arrival night and any extra nights will be detailed in your quote." },
      { question: "Is reaching the summit guaranteed?", answer: "No. Weather, mountain conditions and individual circumstances can change the plan. Your mountain guide determines whether to continue or turn around." },
      quoteFaq,
    ],
    sourceUrls: ["https://gapiafricasafaris.com/itinerary/10-day-northern-circuit-kilimanjaro-route/"],
    note: "Nine trekking days plus one departure day. Mountain plans may change with conditions; your final logistics and inclusions are confirmed before booking.",
  },
  {
    slug: "northern-tanzania-wildlife-culture",
    title: "6-Day Northern Tanzania Wildlife & Culture",
    shortTitle: "Wildlife & Culture Safari",
    category: "Safari",
    duration: 6,
    region: "Tarangire · Lake Eyasi · Ndutu · Ngorongoro",
    summary: "Elephant country, community visits and the open plains, ending with a game drive inside Ngorongoro Crater.",
    description: "Combine northern Tanzania’s wildlife with visits around Lake Eyasi. Begin in Tarangire, continue into the Ndutu and Serengeti ecosystem, and finish in the Ngorongoro Highlands. The route balances time on game drives with cultural encounters and changing landscapes.",
    hero: images.safari,
    gallery: [images.safari, images.safariTree, images.migration],
    highlights: ["Tarangire’s elephants and baobabs", "Datoga and Hadzabe community visits", "Two days exploring the Ndutu ecosystem", "Ngorongoro Crater game drive"],
    route: ["Arusha", "Tarangire", "Lake Eyasi", "Ndutu", "Ngorongoro", "Arusha"],
    days: [
      { title: "Arusha to Tarangire", location: "Tarangire National Park", description: "Travel from Arusha into Tarangire for a game drive among baobab trees and elephant habitat, with a picnic stop along the way.", activities: ["Drive from Arusha", "Tarangire game drive", "Picnic lunch"], image: images.safari },
      { title: "Lake Eyasi and Datoga culture", location: "Lake Eyasi", description: "Continue to Lake Eyasi for a guided Datoga community visit, including an introduction to local life and traditional metalworking.", activities: ["Scenic transfer", "Datoga community visit", "Evening near Lake Eyasi"] },
      { title: "Hadzabe visit and the plains", location: "Lake Eyasi → Ndutu", description: "Meet members of the Hadzabe community in the morning, then travel toward Ndutu for an introduction to its wildlife-rich plains.", activities: ["Guided cultural visit", "Transfer to Ndutu", "Afternoon game drive"] },
      { title: "A full day in Ndutu", location: "Ndutu / Serengeti ecosystem", description: "Spend the day on game drives with a picnic lunch. Your guide follows current wildlife activity; seasonal herds and sightings vary.", activities: ["Extended game drives", "Picnic in the bush", "Wildlife photography"], image: images.migration },
      { title: "Into the Ngorongoro Highlands", location: "Ndutu → Ngorongoro", description: "Enjoy a final early drive in Ndutu before heading toward the cooler Ngorongoro Highlands for the evening.", activities: ["Morning game drive", "Highland transfer", "Rest before the crater visit"] },
      { title: "Ngorongoro Crater and return", location: "Ngorongoro Crater → Arusha", description: "Descend into the crater for a game drive and picnic lunch, then ascend and return to Arusha.", activities: ["Crater game drive", "Picnic lunch", "Return to Arusha"] },
    ],
    included: ["Private 4×4 safari vehicle and driver-guide", "Game drives on the agreed route", "Park and conservation fees specified in the itinerary", "Accommodation and meals as confirmed", "Drinking water in the safari vehicle"],
    confirmed: ["Named camps and lodges", "Seasonal routing around Ndutu", "Community visit arrangements", "Airport transfers and any extra nights"],
    excluded: standardExclusions,
    faqs: [
      { question: "Will we see the migration?", answer: "Migration movements depend on rainfall and season. Ndutu is part of the wider Serengeti ecosystem, but a particular herd location or wildlife sighting cannot be guaranteed. We will discuss the best routing for your dates." },
      { question: "Can we change the cultural visits?", answer: "Yes. Tell us your interests when requesting a quote so the team can confirm suitable community visits and adjust the balance between culture and wildlife." },
      photoFaq,
      quoteFaq,
    ],
    sourceUrls: ["https://gapiafricasafaris.com/itinerary/deep-wild-deep-culture-safari/"],
    note: "Wildlife sightings and seasonal herd locations vary. Community visits, accommodation and any extra activities are confirmed in your quote.",
  },
  {
    slug: "kilimanjaro-machame-day-hike",
    title: "1-Day Kilimanjaro Machame Hike",
    shortTitle: "Kilimanjaro Day Hike",
    category: "Day trip",
    duration: 1,
    region: "Machame Route · Kilimanjaro",
    summary: "A guided day on Kilimanjaro’s forested Machame Route, with a picnic stop and a return to Arusha.",
    description: "Experience the mountain without a multi-day summit expedition. Travel to Machame Gate, walk through the montane rainforest toward Machame Camp, and return by the same trail. Your guide will adapt the pace and turnaround point to the group and conditions.",
    hero: images.dayTrek,
    gallery: [images.dayTrek, images.kilimanjaroHikers, images.kilimanjaroHorombo],
    highlights: ["Guided Machame rainforest walk", "Mountain flora and birdlife", "Picnic lunch on the trail", "Return transfers from Arusha"],
    route: ["Arusha", "Machame Gate", "Machame trail", "Machame Gate", "Arusha"],
    days: [
      {
        title: "A day on the Machame Route",
        location: "Arusha → Machame → Arusha",
        description: "After pickup in Arusha, complete registration and a guide briefing at Machame Gate. Walk through the rainforest toward Machame Camp, pause for a packed lunch, then descend to the gate for your return transfer. Reaching the camp depends on the day’s pace and conditions.",
        activities: ["Morning pickup and drive to Machame Gate", "Park registration and safety briefing", "Guided forest hike with picnic lunch", "Afternoon descent and return to Arusha"],
        image: images.dayTrek,
      },
    ],
    included: ["Hotel pickup and drop-off in Arusha", "Private transport to and from Machame Gate", "Professional mountain guide", "Park entry and hiking permits", "Packed picnic lunch and drinking water"],
    confirmed: ["Pickup time and hotel location", "Walking pace and planned turnaround", "Suitable clothing and equipment", "Any transfer outside Arusha"],
    excluded: [...standardExclusions, "Overnight accommodation", "A Kilimanjaro summit climb"],
    faqs: [
      { question: "Does this day trip reach Kilimanjaro’s summit?", answer: "No. This is a rainforest day hike on the lower Machame Route, not a summit climb. A summit expedition requires a separate multi-day itinerary." },
      { question: "Will we definitely reach Machame Camp?", answer: "The planned walk heads toward Machame Camp, but the guide sets a suitable turnaround based on your pace, weather and trail conditions. Tell us about your hiking experience before booking." },
      { question: "Where does the trip start?", answer: "The published plan includes pickup and return in Arusha. Ask the team to confirm your hotel and whether a different starting point can be arranged." },
      quoteFaq,
    ],
    sourceUrls: ["https://gapiafricasafaris.com/itinerary/1-day-kilimanjaro-machame-hike/"],
    note: "This is a guided day hike, not a summit expedition. The actual walking distance and turnaround point are decided with your guide.",
  },
  {
    slug: "zanzibar-stone-town-beach",
    title: "7-Day Zanzibar Stone Town & Beach Escape",
    shortTitle: "Zanzibar Island Escape",
    category: "Zanzibar",
    duration: 7,
    region: "Stone Town · Zanzibar coast",
    summary: "Stone Town stories, spice-farm discoveries and sunset sailing, followed by unhurried days beside the Indian Ocean.",
    description: "Begin with two nights in Stone Town before moving to the coast. Explore the island’s history and spices, enjoy a sunset dhow experience, and leave room for beach time or optional ocean adventures. Your resort and final activities are selected around your preferences.",
    hero: images.zanzibar,
    gallery: [images.zanzibar, images.zanzibarDhow, images.zanzibarMuyuni],
    highlights: ["Private Stone Town and spice tours", "A sunset dhow experience", "Six nights across town and coast", "Flexible beach and ocean days"],
    route: ["Zanzibar Airport", "Stone Town", "Spice farm", "Zanzibar coast", "Zanzibar Airport"],
    days: [
      { title: "Welcome to Stone Town", location: "Zanzibar Airport → Stone Town", description: "Arrive on Zanzibar, meet your transfer and settle into Stone Town. Spend the evening at leisure around the historic waterfront.", activities: ["Airport pickup", "Hotel check-in", "Evening at leisure"], image: images.zanzibar },
      { title: "History and spices", location: "Stone Town and spice farm", description: "Explore Stone Town with a private guide, then visit a spice farm for an introduction to the island’s fragrant crops.", activities: ["Private Stone Town tour", "Spice-farm visit", "Time by the harbour"] },
      { title: "Move to the beach", location: "Zanzibar coast", description: "Transfer to your chosen coastal resort and leave the afternoon free for swimming, relaxation or simply enjoying the sea view.", activities: ["Coastal transfer", "Resort check-in", "Beach time"], image: images.island },
      { title: "Slow morning, sunset sail", location: "Zanzibar coast", description: "Enjoy a relaxed day before your planned sunset dhow experience, with sailing arrangements subject to weather and the confirmed itinerary.", activities: ["Morning at leisure", "Sunset dhow experience", "Evening at your resort"] },
      { title: "Choose an ocean adventure", location: "Zanzibar coast", description: "Keep the day easy or request an optional snorkeling or Safari Blue excursion. Ocean activities depend on conditions and are quoted separately unless specified.", activities: ["Beach time", "Optional snorkeling or boat excursion", "Flexible evening"] },
      { title: "An island day, your way", location: "Zanzibar", description: "Leave the schedule open for the beach, a spa visit or an optional trip to Jozani. The team can help arrange your preferred experience.", activities: ["Day at leisure", "Optional island excursion", "Last full evening on the coast"] },
      { title: "Farewell to Zanzibar", location: "Zanzibar Airport", description: "Enjoy your remaining time on the island before the airport transfer, scheduled around your departure flight.", activities: ["Breakfast at your hotel", "Airport transfer"] },
    ],
    included: ["Private transfers within Zanzibar", "Six nights of accommodation as confirmed", "Daily breakfast", "Private Stone Town and spice tours", "One signature experience: sunset dhow or agreed equivalent"],
    confirmed: ["Named Stone Town hotel and beach resort", "Flight arrangements and arrival time", "Dhow timing and any alternative experience", "Meals beyond breakfast and optional excursions"],
    excluded: [...standardExclusions, "Flights to and from Zanzibar unless specified", "Spa treatments and optional ocean excursions"],
    faqs: [
      { question: "Can I add this to a safari?", answer: "Yes. Share your safari plan and flight dates so our team can connect the two trips and quote the transfers and flights clearly." },
      { question: "Are snorkeling and Safari Blue included?", answer: "They are optional choices in this sample plan. The team will confirm availability, conditions and the extra cost in your quote before booking them." },
      photoFaq,
      quoteFaq,
    ],
    sourceUrls: ["https://gapiafricasafaris.com/itinerary/ultimate-7-day-zanzibar-honeymoon-stone-town-sunset-dhow-dreamy-beach-all-the-romance/"],
    note: "Coastal accommodation, ocean activities and the signature experience are subject to availability and weather. Exact arrangements appear in your personalized quote.",
  },
  {
    slug: "serengeti-zanzibar-seven-days",
    title: "7-Day Serengeti Safari & Zanzibar Escape",
    shortTitle: "Serengeti + Zanzibar Special",
    category: "Combo",
    duration: 7,
    region: "Serengeti · Zanzibar",
    summary: "Three days of private Serengeti safari, followed by four Zanzibar days—with the extra beach day included free in this offer.",
    description: "Pair the Serengeti’s open plains with Zanzibar’s white-sand coast. This is the seven-day offer featured on our home page: three safari days and four days on the island. The sequence below is a sample arrangement; our team confirms the transfers, stays and daily timings in your quote.",
    hero: images.migration,
    gallery: [images.migration, images.safariTree, images.zanzibarDhow, images.zanzibarMuyuni],
    highlights: ["Three days of private Serengeti safari", "Experienced local safari guide", "Four days on Zanzibar", "An extra Zanzibar day free in this offer"],
    route: ["Serengeti", "Zanzibar"],
    days: [
      { title: "Begin your Serengeti safari", location: "Serengeti", description: "Meet your safari guide and begin exploring the plains, with arrival arrangements and the first game drive fitted to your confirmed schedule.", activities: ["Meet your guide", "Private game drive as scheduled", "Settle into your safari stay"], image: images.safari },
      { title: "A day on the open plains", location: "Serengeti", description: "Spend the day on private game drives, following wildlife activity with your local guide and enjoying the Serengeti’s changing scenery.", activities: ["Private game drives", "Wildlife photography", "Time to relax at camp"] },
      { title: "More Serengeti discoveries", location: "Serengeti", description: "Enjoy your third safari day. Your guide plans the route around conditions, your interests and the onward travel arrangements.", activities: ["Private safari experience", "Scenic stops", "Prepare for the island chapter"], image: images.migration },
      { title: "From the plains to the coast", location: "Serengeti → Zanzibar", description: "Continue to Zanzibar using the travel arrangements agreed in your quote, then settle into your beach accommodation.", activities: ["Onward travel as confirmed", "Hotel transfer", "First evening by the ocean"], image: images.zanzibar },
      { title: "Zanzibar at your own pace", location: "Zanzibar", description: "Keep the day relaxed, with time for the beach and your hotel’s facilities. Optional excursions can be arranged separately.", activities: ["Beach time", "Relaxation", "Optional island activities"] },
      { title: "Explore or simply unwind", location: "Zanzibar", description: "Choose another easy island day or ask the team about a separately quoted cultural or ocean excursion.", activities: ["Flexible island day", "Optional excursion", "Evening at leisure"] },
      { title: "Your extra Zanzibar day", location: "Zanzibar", description: "Enjoy the additional island day included in the offer, with the departure transfer and available beach time matched to your travel schedule.", activities: ["Extra Zanzibar day in the offer", "Final beach moments", "Departure arrangements as confirmed"], image: images.island },
    ],
    included: ["Three days of private Serengeti safari", "Experienced local safari guide", "Four Zanzibar days, including the extra day free", "Personal trip planning by our Arusha team"],
    confirmed: ["Safari vehicle, camps and Zanzibar accommodation", "Park fees and meals", "Airport and hotel transfers", "Travel between Serengeti and Zanzibar", "Offer availability for your travel dates"],
    excluded: [...standardExclusions, "Kilimanjaro trek, available as a separate paid extension"],
    faqs: [
      { question: "How does the extra Zanzibar day work?", answer: "The home-page offer combines three Serengeti days with three booked Zanzibar days and an additional Zanzibar day free. The team will confirm eligibility, dates and the exact accommodation arrangements in your quote." },
      { question: "Are the flight and hotels already included in a fixed price?", answer: "There is no fixed price displayed for this offer. Your quote confirms the accommodation, park fees, meals, transfers and travel between Serengeti and Zanzibar before you book." },
      photoFaq,
      quoteFaq,
    ],
    sourceUrls: ["https://gapiafricasafaris.com/"],
    note: "Sample daily arrangement based on the 3-day Serengeti + 4-day Zanzibar offer already featured on this website. The exact sequence, transfer method and inclusions are confirmed in your quote.",
  },
  {
    slug: "tanzania-safari-zanzibar-honeymoon",
    title: "10-Day Tanzania Safari & Zanzibar Honeymoon",
    shortTitle: "Safari + Island Honeymoon",
    category: "Combo",
    duration: 10,
    region: "Arusha · Ngorongoro · Serengeti · Zanzibar",
    summary: "A journey for two through Ngorongoro and the Serengeti, ending with an unhurried Zanzibar north-coast stay.",
    description: "This customizable journey follows GAPI’s published ten-day honeymoon outline. Begin in Arusha, spend time around Ngorongoro and the Central Serengeti, then fly to Zanzibar for the final chapter. Private experiences, accommodation and flight arrangements are tailored to your dates and preferences.",
    hero: images.island,
    gallery: [images.island, images.safariTree, images.migration, images.zanzibarDhow],
    highlights: ["Private safari time for two", "Ngorongoro Highlands and crater", "Three days in the Central Serengeti", "Zanzibar’s north-coast beaches"],
    route: ["Arusha", "Ngorongoro", "Central Serengeti", "Zanzibar north coast"],
    days: [
      { title: "Arrive in Arusha", location: "Kilimanjaro Airport → Arusha", description: "Meet your arrival transfer and settle into your lodge, with time to discuss the journey ahead with the team.", activities: ["Airport pickup", "Lodge check-in", "Welcome and itinerary briefing"] },
      { title: "Into the Ngorongoro Highlands", location: "Ngorongoro", description: "Begin the Ngorongoro chapter of your trip, with the transfer and crater activities arranged across these two days.", activities: ["Transfer to the highlands", "Scenic viewpoints", "Time at your lodge"] },
      { title: "Explore Ngorongoro", location: "Ngorongoro Crater", description: "Enjoy your planned crater safari and time in the highlands. Exact drive timing and any special experiences are set out in your quote.", activities: ["Crater game drive as scheduled", "Wildlife viewing", "Highland evening"], image: images.safari },
      { title: "Journey to the Serengeti", location: "Central Serengeti", description: "Continue into the Central Serengeti for the first of three days dedicated to private safari experiences.", activities: ["Transfer to the Serengeti", "Private game drive as scheduled", "Camp check-in"], image: images.migration },
      { title: "The Serengeti, just for you", location: "Central Serengeti", description: "Explore with your own guide and vehicle. A private bush dinner can form part of your personalized honeymoon arrangements.", activities: ["Private game drives", "Wildlife photography", "Bush dinner if confirmed"] },
      { title: "Another day in the wild", location: "Central Serengeti", description: "Follow wildlife at your own pace. If you would like a dawn balloon flight, ask about availability and the additional cost.", activities: ["Private safari", "Optional balloon safari", "Time at camp"] },
      { title: "Fly from safari to Zanzibar", location: "Serengeti → Zanzibar", description: "Travel by air to Zanzibar and transfer to the north coast. The flight type, timing and any morning game drive are confirmed in your quote.", activities: ["Flight to Zanzibar as confirmed", "North-coast transfer", "Settle into your beach stay"], image: images.zanzibar },
      { title: "North-coast beach time", location: "Zanzibar north coast", description: "Slow down beside the Indian Ocean. A sunset dhow experience or other special touches can be arranged as part of your plan.", activities: ["Beach relaxation", "Time together", "Optional sunset sailing"] },
      { title: "Your island day", location: "Zanzibar", description: "Choose quiet time on the coast or request an island excursion, such as Stone Town, a spice farm or an ocean outing.", activities: ["Flexible beach day", "Optional island or reef experience", "Final evening in Zanzibar"], image: images.island },
      { title: "Depart from Zanzibar", location: "Zanzibar Airport", description: "Enjoy the last moments of your island stay before your arranged transfer to the airport.", activities: ["Time at leisure as flights allow", "Airport transfer"] },
    ],
    included: ["Personalized honeymoon itinerary planning", "Private safari guide and vehicle in the proposed plan", "Coordination of the safari and beach portions"],
    confirmed: ["Named lodges, camps and north-coast accommodation", "Park fees, meals and transfers", "Serengeti–Zanzibar flight type and schedule", "Bush dinner, sunset dhow and other private experiences", "All inclusions and total price before booking"],
    excluded: [...standardExclusions, "Balloon safari and other upgrades unless specified"],
    faqs: [
      { question: "Is this a fixed honeymoon package?", answer: "No. GAPI publishes this as an example of a ten-day honeymoon. The daily outline here expands that sample; the team will tailor the details and confirm every arrangement in your quote." },
      { question: "Is a private charter included?", answer: "The source honeymoon example proposes a private charter from the Serengeti to Zanzibar. Your flight type, availability and cost must be agreed in the personalized quote; no flight is promised by this sample page." },
      photoFaq,
      quoteFaq,
    ],
    sourceUrls: ["https://gapiafricasafaris.com/honeymoons/"],
    note: "Customizable sample based on GAPI’s ten-day honeymoon outline. The original groups days 2–3, 4–6 and 8–10; their daily breakdown here is illustrative, not a confirmed booking schedule.",
  },
];
