import { contentMetadata } from "@/lib/seo-metadata";
import { placeVisual } from "@/lib/covers";
import { notFound } from "next/navigation";
import { LocationPage } from "@/components/site/location-page";
import { UsStatePage } from "@/components/site/us-state-page";
import { US_STATES, getUsState, usStatePlace } from "@/lib/us-states";
import { getLocation, locationPath, locationCmsSlug, locationSearchTitle, locationLocale, locationSearchIntro, locationIndexRecord, locationHeading, isLiveLocation, RESTORED_LOCATION_PATHS } from "@/lib/locations";
import { getPage } from "@/lib/site-data";
import { SEARCH_INTENTS } from "@/lib/search-intent";
export const revalidate = 3600;
// Live: the cities in RESTORED_LOCATION_PATHS and the US states. next.config.mjs redirects the retired cities.
export function generateStaticParams() { return [...RESTORED_LOCATION_PATHS.filter((p) => p.includes("/")).map((p) => { const [country, city] = p.split("/"); return { country, city }; }), ...US_STATES.map((state) => ({ country: "united-states", city: state.slug }))]; }
async function resolve(params) {
  const p = await params;
  const country = getLocation(p.country);
  const state = p.country === "united-states" ? getUsState(p.city) : null;
  if (state) return { country, city: usStatePlace(state), state };
  const city = country?.cities.find((c) => c.slug === p.city) || null;
  if (!country || !city || !isLiveLocation(country, city)) notFound();
  return { country, city };
}
export async function generateMetadata({ params }) {
  const { country, city, state } = await resolve(params);
  const page = await getPage(locationCmsSlug(country, city));
  const image = placeVisual(country), cover = { cover_url: page?.cover_url || image.src, cover_alt: page?.cover_url ? page.cover_alt : image.alt };
  if (state) return contentMetadata({ ...locationIndexRecord(page, country, city), ...cover, seo_title: page?.seo_title || state.seoTitle }, { path: locationPath(country, city), locale: "en_US", title: page?.title || state.title, description: page?.seo_description || state.seoDescription });
  return contentMetadata({ ...locationIndexRecord(page, country, city), ...cover, seo_title: page?.seo_title || locationSearchTitle(country, city) }, { path: locationPath(country, city), locale: locationLocale(country), title: locationHeading(country, city, page?.title), description: page?.seo_description || SEARCH_INTENTS[locationPath(country, city)]?.description || locationSearchIntro(country, city) });
}
export default async function Page({ params }) {
  const { country, city, state } = await resolve(params);
  return state ? <UsStatePage state={state} /> : <LocationPage country={country} city={city} />;
}
