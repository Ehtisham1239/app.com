import { notFound } from "next/navigation";
import { LocationPage } from "@/components/site/location-page";
import { UsStatePage } from "@/components/site/us-state-page";
import { US_STATES, getUsState, usStatePlace } from "@/lib/us-states";
import { getLocation, isLiveLocation, RESTORED_LOCATION_PATHS } from "@/lib/locations";
import { placeMetadata } from "@/lib/place-metadata";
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
  return placeMetadata(country, city, { state });
}
export default async function Page({ params }) {
  const { country, city, state } = await resolve(params);
  return state ? <UsStatePage state={state} /> : <LocationPage country={country} city={city} />;
}
