import { notFound } from "next/navigation";
import { LocationPage } from "@/components/site/location-page";
import { getLocation, locationCmsSlug, locationIndexRecord, INDEXED_MARKETS, LOCATIONS, isLiveLocation, marketHreflang } from "@/lib/locations";
import { placeMetadata } from "@/lib/place-metadata";
import { SITE_URL } from "@/lib/config";
import { getPage } from "@/lib/site-data";
import { shouldIncludeInSitemap } from "@/lib/seo";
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
async function indexableMarketLanguages(currentSlug, currentPage) {
  const alternates = await Promise.all(Object.entries(marketHreflang(SITE_URL)).map(async ([language, url]) => {
    if (language === "x-default") return [language, url];
    const path = new URL(url).pathname;
    const country = getLocation(path.split("/").at(-1));
    const page = country.slug === currentSlug ? currentPage : await getPage(locationCmsSlug(country));
    return shouldIncludeInSitemap(locationIndexRecord(page), path, SITE_URL)
      ? [language, url]
      : null;
  }));
  const entries = alternates.filter(Boolean);
  return entries.some(([, url]) => url === `${SITE_URL}/locations/${currentSlug}`)
    ? Object.fromEntries(entries)
    : undefined;
}
export async function generateMetadata({ params }) {
  const { country, city } = await resolve(params);
  const page = await getPage(locationCmsSlug(country, city));
  const languages = INDEXED_MARKETS.includes(country.slug) ? await indexableMarketLanguages(country.slug, page) : undefined;
  return placeMetadata(country, city, { page, languages });
}
export default async function Page({ params }) { return <LocationPage {...await resolve(params)} />; }
