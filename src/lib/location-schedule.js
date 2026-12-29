import { MARKET_TIME_ZONES } from "./market-timezones.js";
import { locationTimeZone } from "./locations.js";

/** The places a location page's planner offers. Server side only: it brings in the full list of countries and cities. */
export function schedulingLocations(country, city) {
  return (city ? [city] : [...country.cities, ...(MARKET_TIME_ZONES[country.name] || [])]).map((item) => ({ name: item.clock || item.name, slug: item.slug, timezone: locationTimeZone(country, item) }));
}
