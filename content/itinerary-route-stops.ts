import type { Itinerary } from "./itineraries";

export type ItineraryRouteStop = {
  name: string;
  label: string;
  description: string;
  dayNumber: number;
  coordinates: { lat: number; lng: number };
};

type StopSeed = Omit<ItineraryRouteStop, "label">;

const routes: Record<string, StopSeed[]> = {
  "kilimanjaro-northern-circuit": [
    { name: "Mti Mkubwa", dayNumber: 1, coordinates: { lat: -2.99674, lng: 37.1752 }, description: "Rainforest camp on Kilimanjaro’s western Lemosho approach." },
    { name: "Shira 1", dayNumber: 2, coordinates: { lat: -3.01283, lng: 37.22938 }, description: "A moorland camp on the broad Shira Plateau." },
    { name: "Shira 2", dayNumber: 3, coordinates: { lat: -3.0352, lng: 37.2626 }, description: "A higher camp with wide views across the plateau." },
    { name: "Moir Hut", dayNumber: 4, coordinates: { lat: -3.0206, lng: 37.299 }, description: "A quieter high-altitude camp below the northern slopes." },
    { name: "Buffalo Camp", dayNumber: 5, coordinates: { lat: -2.9912, lng: 37.3315 }, description: "A remote Northern Circuit camp with broad views toward Kenya." },
    { name: "Third Cave", dayNumber: 6, coordinates: { lat: -3.0338, lng: 37.401 }, description: "A sheltered camp on the mountain’s less-travelled northern side." },
    { name: "School Hut", dayNumber: 7, coordinates: { lat: -3.067, lng: 37.42 }, description: "The final camp used to prepare for the summit attempt." },
    { name: "Uhuru Peak", dayNumber: 8, coordinates: { lat: -3.07641, lng: 37.354 }, description: "Africa’s highest point at 5,895 metres, reached only if conditions allow." },
    { name: "Mweka Gate", dayNumber: 9, coordinates: { lat: -3.21954, lng: 37.34156 }, description: "The forest trailhead where the mountain trek finishes." },
    { name: "Kilimanjaro Airport", dayNumber: 10, coordinates: { lat: -3.4294, lng: 37.0745 }, description: "Your onward departure point after the mountain journey." },
  ],
  "northern-tanzania-wildlife-culture": [
    { name: "Tarangire", dayNumber: 1, coordinates: { lat: -3.8333, lng: 36.0 }, description: "Baobab country, the Tarangire River and important elephant habitat." },
    { name: "Lake Eyasi", dayNumber: 2, coordinates: { lat: -3.65, lng: 35.05 }, description: "Rift Valley landscapes and locally hosted cultural visits." },
    { name: "Ndutu", dayNumber: 3, coordinates: { lat: -3.0, lng: 34.98 }, description: "Seasonal wildlife country in the wider Serengeti ecosystem." },
    { name: "Ndutu Plains", dayNumber: 4, coordinates: { lat: -2.95, lng: 34.9 }, description: "Open plains explored flexibly around current wildlife activity." },
    { name: "Ngorongoro Highlands", dayNumber: 5, coordinates: { lat: -3.24, lng: 35.48 }, description: "Cooler highland scenery above the crater conservation area." },
    { name: "Ngorongoro Crater", dayNumber: 6, coordinates: { lat: -3.1618, lng: 35.5877 }, description: "A wildlife-rich caldera with grassland, woodland and soda lake." },
  ],
  "kilimanjaro-machame-day-hike": [
    { name: "Machame Gate", dayNumber: 1, coordinates: { lat: -3.1731, lng: 37.2387 }, description: "The forested trailhead for this guided Kilimanjaro day hike." },
  ],
  "zanzibar-stone-town-beach": [
    { name: "Stone Town", dayNumber: 1, coordinates: { lat: -6.1622, lng: 39.1921 }, description: "Zanzibar’s historic centre of carved doors, markets and waterfront life." },
    { name: "Spice country", dayNumber: 2, coordinates: { lat: -6.09, lng: 39.24 }, description: "Farms introducing the cloves, vanilla and tropical fruits of the island." },
    { name: "Zanzibar coast", dayNumber: 3, coordinates: { lat: -5.84, lng: 39.34 }, description: "White-sand coast and warm Indian Ocean water." },
    { name: "Sunset dhow", dayNumber: 4, coordinates: { lat: -5.77, lng: 39.31 }, description: "A coastal sailing experience, subject to weather and sea conditions." },
    { name: "North coast", dayNumber: 5, coordinates: { lat: -5.7263, lng: 39.2965 }, description: "A base for beach time and optional ocean adventures." },
    { name: "Jozani & island", dayNumber: 6, coordinates: { lat: -6.2644, lng: 39.4164 }, description: "An optional forest excursion or another unhurried day by the sea." },
    { name: "Zanzibar Airport", dayNumber: 7, coordinates: { lat: -6.222, lng: 39.225 }, description: "Your island departure point after the final transfer." },
  ],
  "serengeti-zanzibar-seven-days": [
    { name: "Serengeti", dayNumber: 1, coordinates: { lat: -2.4426, lng: 34.8218 }, description: "Central plains and kopjes explored with a private safari guide." },
    { name: "Serengeti Plains", dayNumber: 2, coordinates: { lat: -2.3333, lng: 34.8333 }, description: "A full safari day shaped around wildlife movement and conditions." },
    { name: "Serengeti Airstrip", dayNumber: 3, coordinates: { lat: -2.4206, lng: 34.8225 }, description: "The safari chapter ends around your confirmed onward arrangements." },
    { name: "Zanzibar coast", dayNumber: 4, coordinates: { lat: -6.05, lng: 39.38 }, description: "Transfer from the plains to an Indian Ocean beach stay." },
    { name: "Zanzibar beach", dayNumber: 5, coordinates: { lat: -5.84, lng: 39.35 }, description: "A flexible island day for swimming and relaxation." },
    { name: "Zanzibar island", dayNumber: 6, coordinates: { lat: -6.15, lng: 39.33 }, description: "Beach time or an optional cultural or ocean excursion." },
    { name: "Zanzibar Airport", dayNumber: 7, coordinates: { lat: -6.222, lng: 39.225 }, description: "The final transfer is planned around your departure schedule." },
  ],
  "tanzania-safari-zanzibar-honeymoon": [
    { name: "Arusha", dayNumber: 1, coordinates: { lat: -3.3869, lng: 36.683 }, description: "GAPI’s home base and a comfortable place to begin the journey." },
    { name: "Ngorongoro Highlands", dayNumber: 2, coordinates: { lat: -3.24, lng: 35.48 }, description: "Highland scenery and a base above the conservation area." },
    { name: "Ngorongoro Crater", dayNumber: 3, coordinates: { lat: -3.1618, lng: 35.5877 }, description: "A compact caldera supporting a rich mix of resident wildlife." },
    { name: "Central Serengeti", dayNumber: 4, coordinates: { lat: -2.4426, lng: 34.8218 }, description: "The Seronera plains and kopjes offer rewarding year-round game viewing." },
    { name: "Serengeti", dayNumber: 5, coordinates: { lat: -2.36, lng: 34.78 }, description: "A private safari day with the route adjusted around current sightings." },
    { name: "Serengeti Plains", dayNumber: 6, coordinates: { lat: -2.29, lng: 34.86 }, description: "Another unhurried day in the wild before the island chapter." },
    { name: "Zanzibar north coast", dayNumber: 7, coordinates: { lat: -5.7263, lng: 39.2965 }, description: "White-sand beaches and a relaxed Indian Ocean arrival." },
    { name: "Zanzibar beach", dayNumber: 8, coordinates: { lat: -5.77, lng: 39.32 }, description: "A slow day by the sea with optional sunset sailing." },
    { name: "Zanzibar island", dayNumber: 9, coordinates: { lat: -6.08, lng: 39.34 }, description: "Keep the day open or add a separately confirmed island experience." },
    { name: "Zanzibar Airport", dayNumber: 10, coordinates: { lat: -6.222, lng: 39.225 }, description: "The final transfer is timed around your onward flight." },
  ],
};

export function getItineraryRouteStops(trip: Pick<Itinerary, "slug">): ItineraryRouteStop[] {
  return (routes[trip.slug] || []).map(stop => ({ ...stop, label: `Day ${stop.dayNumber}` }));
}
