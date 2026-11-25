import type { GetStaticPaths, GetStaticProps } from "next";
import { ItineraryDetail } from "@/components/ItineraryPages";
import { itineraries } from "@/content/itineraries";
import type { Itinerary } from "@/content/itineraries";

type Props = { trip: Itinerary; related: Itinerary[] };

export const getStaticPaths: GetStaticPaths = async () => ({ paths: itineraries.map(trip => ({ params: { slug: trip.slug } })), fallback: false });

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const trip = itineraries.find(item => item.slug === params?.slug);
  if (!trip) return { notFound: true };
  const related = itineraries.filter(item => item.slug !== trip.slug).sort((a, b) => Number(b.category === trip.category) - Number(a.category === trip.category)).slice(0, 3);
  return { props: { trip, related } };
};

export default function TripPage({ trip, related }: Props) { return <ItineraryDetail trip={trip} related={related} />; }
