// Ramadan 2027 (1448 AH) pages for the two priority markets (owner, 26 Dec 2026: live by 8 Jan 2027 as an exception
// to the content freeze). Astronomical forecasts expect the first fast on Monday 8 February 2027 and a month of 29 or
// 30 days; each community confirms the start by its own moon sighting, so it can differ by a day.
// Iftar is at Maghrib, which begins at sunset: times come from the sunset equations in sunset.js for the city centre,
// rounded to five minutes and always shown as "about". Suhoor (Fajr) times depend on a calculation method, so the
// pages send families to their mosque's timetable for those.
import { CITY_COORDINATES } from "./city-coordinates.js";
import { clockLabel, sunsetMinutes } from "./sunset.js";
import { LOCATIONS, locationTimeZone } from "./locations.js";

export const RAMADAN_YEAR = 2027;
export const RAMADAN_SOURCE = { label: "The National, 6 Oct 2026", href: "https://www.thenationalnews.com/news/uae/2026/10/06/ramadan-2027-uae-dates-eid-al-fitr-holiday/" };

export const RAMADAN_MARKETS = {
  "united-states": {
    slug: "united-states",
    title: "Ramadan 2027 USA: Iftar Times & Quran Lessons · OQC",
    heading: "Ramadan 2027 in the USA: iftar times and Quran lessons",
    place: "the USA",
    locale: "en-US",
    ogLocale: "en_US",
    cities: ["new-york", "chicago", "houston", "dallas", "los-angeles"],
    description: "Ramadan 2027 is expected to begin on Monday, February 8. Iftar times for New York, Chicago, Houston, Dallas and Los Angeles, and lesson hours around the fast.",
  },
  australia: {
    slug: "australia",
    title: "Ramadan 2027 Australia: Iftar Times & Quran Lessons · OQC",
    heading: "Ramadan 2027 in Australia: iftar times and Quran lessons",
    place: "Australia",
    locale: "en-AU",
    ogLocale: "en_AU",
    cities: ["sydney", "melbourne", "brisbane", "adelaide", "perth"],
    description: "Ramadan 2027 is expected to begin on Monday 8 February. Iftar times for Sydney, Melbourne, Brisbane, Adelaide and Perth, and lesson hours around the fast.",
  },
};

export const RAMADAN_PATHS = Object.keys(RAMADAN_MARKETS).map((slug) => `/ramadan-2027/${slug}`);

// The first expected fast, then a week apart, ending on 8 March (the last fast if the month has 29 days).
const TABLE_DAYS = [[2, 8], [2, 15], [2, 22], [3, 1], [3, 8]];
const quarterBefore = (minutes) => Math.floor(minutes / 15) * 15;
const halfHourAfter = (minutes) => Math.ceil(minutes / 30) * 30;

/** Expected dates written for the market's readers ("February 8" in the US, "8 February" in Australia). */
export function ramadanDates(countrySlug) {
  const { locale } = RAMADAN_MARKETS[countrySlug];
  const day = new Intl.DateTimeFormat(locale, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" });
  const short = new Intl.DateTimeFormat(locale, { timeZone: "UTC", day: "numeric", month: "long" });
  const at = (month, date) => new Date(Date.UTC(RAMADAN_YEAR, month - 1, date));
  const full = new Intl.DateTimeFormat(locale, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return {
    firstFast: day.format(at(2, 8)),
    firstFastFull: full.format(at(2, 8)),
    crescentEvening: day.format(at(2, 7)),
    lastFast: [short.format(at(3, 8)), short.format(at(3, 9))],
    eid: [short.format(at(3, 9)), short.format(at(3, 10))],
  };
}

/** Iftar (sunset) through the month for the market's cities, with lesson hours that leave room to break the fast. */
export function iftarTable(countrySlug) {
  const market = RAMADAN_MARKETS[countrySlug];
  const country = LOCATIONS.find((c) => c.slug === countrySlug);
  const column = new Intl.DateTimeFormat(market.locale, { timeZone: "UTC", day: "numeric", month: "short" });
  const dates = TABLE_DAYS.map(([month, day]) => column.format(new Date(Date.UTC(RAMADAN_YEAR, month - 1, day))));
  const rows = market.cities.flatMap((slug) => {
    const city = country?.cities.find((c) => c.slug === slug);
    const coordinates = CITY_COORDINATES[`${countrySlug}/${slug}`];
    if (!city || !coordinates) return [];
    const timeZone = locationTimeZone(country, city);
    const minutes = TABLE_DAYS.map(([month, day]) => sunsetMinutes(coordinates, timeZone, RAMADAN_YEAR, month, day));
    if (minutes.some((m) => m === null)) return [];
    const earliest = Math.min(...minutes), latest = Math.max(...minutes);
    return [{
      name: city.name,
      path: `/locations/${countrySlug}/${slug}`,
      times: minutes.map(clockLabel),
      // A half-hour lesson that ends at least half an hour before the earliest iftar of the month.
      beforeIftar: clockLabel(quarterBefore(earliest - 60)),
      // Three quarters of an hour after the latest iftar, so the family has eaten and prayed Maghrib.
      afterIftar: clockLabel(halfHourAfter(latest + 45)),
    }];
  });
  return { dates, rows };
}
