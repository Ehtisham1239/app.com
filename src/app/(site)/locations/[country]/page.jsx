import { notFound } from "next/navigation";
import { LocationPage } from "@/components/site/location-page";
import { getLocation, locationCmsSlug, INDEXED_MARKETS, LOCATIONS, isLiveLocation } from "@/lib/locations";
import { indexableMarketLanguages } from "@/lib/market-alternates";
import { placeMetadata } from "@/lib/place-metadata";
import { getPage } from "@/lib/site-data";
export const revalidate = 3600;
// Live: the five market hubs and the other countries in RESTORED_LOCATION_PATHS. next.config.mjs redirects the retired ones.
export function generateStaticParams() { return LOCATIONS.filter((c) => isLiveLocation(c, null)).map((c) => ({ country: c.slug })); }
async function resolve(params) {
  const p = await params;
  const country = getLocation(p.country);
  const city = null;
  if (!country || !isLiveLocation(country, null)) notFound();
  return { country, city };
}
export async function generateMetadata({ params }) {
  const { country, city } = await resolve(params);
  const page = await getPage(locationCmsSlug(country, city));
  const languages = INDEXED_MARKETS.includes(country.slug) ? await indexableMarketLanguages(country.slug, page) : undefined;
  return placeMetadata(country, city, { page, languages });
}
export default async function Page({ params }) { return <LocationPage {...await resolve(params)} />; }
