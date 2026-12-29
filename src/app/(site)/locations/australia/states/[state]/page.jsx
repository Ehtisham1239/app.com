import { notFound } from "next/navigation";
import { LocationPage } from "@/components/site/location-page";
import { AUSTRALIA_REGION_PLACES } from "@/lib/australia-regions";
import { getLocation } from "@/lib/locations";
import { placeMetadata } from "@/lib/place-metadata";

export const revalidate = 3600;

// Tasmania, the ACT and the Northern Territory. next.config.mjs sends the other states to the page of their capital.
export function generateStaticParams() {
  return AUSTRALIA_REGION_PLACES.map(({ slug }) => ({ state: slug.split("/")[1] }));
}

async function resolve(params) {
  const { state } = await params;
  const city = AUSTRALIA_REGION_PLACES.find(({ slug }) => slug === `states/${state}`);
  if (!city) notFound();
  return { country: getLocation("australia"), city };
}

export async function generateMetadata({ params }) {
  const { country, city } = await resolve(params);
  return placeMetadata(country, city);
}

export default async function AustraliaRegionPage({ params }) {
  return <LocationPage {...await resolve(params)} />;
}
