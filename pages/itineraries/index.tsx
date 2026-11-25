import { ItineraryDirectory } from "@/components/ItineraryPages";
import { itineraries } from "@/content/itineraries";

export default function ItinerariesPage() { return <ItineraryDirectory trips={itineraries} />; }
