// Ramadan 2027 (1448 AH) pages for the two priority markets (owner, 26 Dec 2026: live by 8 Jan 2027 as an exception
// to the content freeze). Astronomical forecasts expect the first fast on Monday 8 February 2027 and a month of 29 or
// 30 days; each community confirms the start by its own moon sighting, so it can differ by a day.
// Iftar is at Maghrib, which begins at sunset: times come from the sunset equations in sunset.js for the city centre,
// rounded to five minutes and always shown as "about". Suhoor (Fajr) times depend on a calculation method, so the
// pages send families to their mosque's timetable for those.
import { CITY_COORDINATES } from "./city-coordinates.js";
import { clockLabel, sunsetMinutes } from "./sunset.js";
import { AUSTRALIA_REGION_PLACES } from "./australia-regions.js";
import { LOCATIONS, locationTimeZone } from "./locations.js";
import { STATE_SUNSET, US_STATES } from "./us-states.js";
import { JUZ_STARTS } from "./juz.js";

export const RAMADAN_YEAR = 2027;
export const RAMADAN_SOURCE = { label: "The National, 6 Oct 2026", href: "https://www.thenationalnews.com/news/uae/2026/10/06/ramadan-2027-uae-dates-eid-al-fitr-holiday/" };

export const RAMADAN_MARKETS = {
  "united-states": {
    slug: "united-states",
    title: "Ramadan 2027 USA: Iftar Times & Quran Lessons · OQC",
    heading: "Ramadan 2027 in the USA: iftar times and Quran lessons",
    intro: "The first fast should be on Monday, February 8, at nearly every mosque in the country. Eid is where the dates may part: March 9 or March 10. Here are iftar times for fifteen cities, the school days off, and lesson hours for a winter evening.",
    place: "the USA",
    locale: "en-US",
    ogLocale: "en_US",
    cities: ["new-york", "chicago", "houston", "dallas", "los-angeles"],
    description: "Ramadan 2027 begins on Monday, February 8. Iftar times for 15 US cities, the two possible dates for Eid, school days off, and lesson hours for winter evenings.",
  },
  australia: {
    slug: "australia",
    title: "Ramadan 2027 Australia: Iftar Times & Quran Lessons · OQC",
    heading: "Ramadan 2027 in Australia: iftar times and Quran lessons",
    intro: "The first fast is expected on Monday 8 February, while it is still summer and Term 1 has just begun. In Melbourne and Hobart iftar is at almost half past eight, so a child’s lesson belongs in the morning. Here are the times for all eight capitals and the school dates of every state.",
    place: "Australia",
    locale: "en-AU",
    ogLocale: "en_AU",
    cities: ["sydney", "melbourne", "brisbane", "perth", "adelaide"],
    description: "Ramadan 2027 is expected on Monday 8 February. Iftar times for all eight capitals, the likely date of Eid, Term 1 by state, and hours for a child who fasts.",
  },
};

export const RAMADAN_PATHS = Object.keys(RAMADAN_MARKETS).map((slug) => `/ramadan-2027/${slug}`);
/** The general page above the two country pages: dates for everybody, iftar in ten cities and a calendar with the juz of each day. */
export const RAMADAN_HUB = "/ramadan-2027";
// The day the dates were last compared with the councils' pages: readers see it on the page, search engines in the
// structured data and the sitemap. Change it only when somebody has compared them again.
export const RAMADAN_CHECKED = "2026-12-28T00:00:00.000Z";
/** The day the two country pages were last written. */
export const RAMADAN_COUNTRIES_UPDATED = "2026-12-29T00:00:00.000Z";

// Who fixes the date, read on 28 Dec 2026. North America: the Fiqh Council has declared 8 February and 9 March together with
// the European Council for Fatwa and Research and Diyanet. Australia: the Fatwa Council goes by the birth of the new moon
// before sunset and the time the moon sets, and announces about a week before (13 Feb for 19 Feb, 13 Mar for 20 Mar 2026).
export const FCNA_DECLARATION = { label: "declaration of the Fiqh Council of North America", href: "https://fiqhcouncil.org/ramadan-2027-announcement/" };
export const FCNA_CALENDAR = { label: "calendar of the Fiqh Council", href: "https://fiqhcouncil.org/calendar/" };
export const AUSTRALIA_RULE = { label: "statement for 2026", href: "https://anic.org.au/commencement-of-the-holy-month-of-ramadan-1447h-2026/" };
export const UK_MOSQUES = { label: "The National, February 2026", href: "https://www.thenationalnews.com/news/2026/02/17/will-local-moon-sighting-end-uks-disagreements-over-islamic-calendar" };
// The evening of Monday 8 March 2027, worked out with PyEphem and Astropy (28 Dec 2026, city centres, sea level); the two
// agree to the minute. New moon 09:29 UT. Minutes are moonset minus sunset, so a minus means the moon is down first.
// The start, worked out the same way on 29 Dec 2026: new moon 15:56 UT on 6 February. On the evening of 7 February the crescent is 17 hours
// old in Sydney and 30 in New York, so it is hard to see there and easy here.
export const MOON_7_FEBRUARY = { bornSydney: "2:56 am", sydney: 17, perth: 20, newYork: 72, losAngeles: 74 };
export const MOON_8_MARCH = { bornSydney: "8:29 pm", sydney: -16, perth: -13, dubai: 7, london: 27, newYork: 34, losAngeles: 37 };

// The first expected fast, then a week apart, ending on 8 March (the last fast if the month has 29 days).
const TABLE_DAYS = [[2, 8], [2, 15], [2, 22], [3, 1], [3, 8]];
const quarterBefore = (minutes) => Math.floor(minutes / 15) * 15;
const halfHourAfter = (minutes) => Math.ceil(minutes / 30) * 30;

const US_ZONES = { "America/New_York": "Eastern", "America/Indiana/Indianapolis": "Eastern", "America/Chicago": "Central", "America/Phoenix": "Mountain", "America/Los_Angeles": "Pacific" };

// The places in a market's table: the city pages, then the ten US states under the city their page names, or the three Australian regions
// under their capital. The US table runs from east to west.
function marketPlaces(countrySlug) {
  const country = LOCATIONS.find((c) => c.slug === countrySlug);
  const cities = RAMADAN_MARKETS[countrySlug].cities.map((slug) => {
    const city = country.cities.find((c) => c.slug === slug);
    return { slug, name: city.name, coordinates: CITY_COORDINATES[`${countrySlug}/${slug}`], timeZone: locationTimeZone(country, city), lesson: true };
  });
  if (countrySlug === "australia") return [...cities, ...AUSTRALIA_REGION_PLACES.map((region) => ({ slug: region.slug, name: region.clock, coordinates: CITY_COORDINATES[`australia/${region.slug}`], timeZone: region.timezone }))];
  const states = US_STATES.map((state) => ({ slug: state.slug, ...STATE_SUNSET[state.slug], timeZone: state.timezone }));
  const order = Object.values(US_ZONES);
  return [...cities, ...states].map((place) => ({ ...place, zone: US_ZONES[place.timeZone] })).sort((a, b) => order.indexOf(a.zone) - order.indexOf(b.zone));
}

/** Iftar (sunset) through the month for the market's places, with lesson hours that leave room to break the fast. */
export function iftarTable(countrySlug) {
  const column = new Intl.DateTimeFormat(RAMADAN_MARKETS[countrySlug].locale, { timeZone: "UTC", day: "numeric", month: "short" });
  const dates = TABLE_DAYS.map(([month, day]) => column.format(new Date(Date.UTC(RAMADAN_YEAR, month - 1, day))));
  const rows = marketPlaces(countrySlug).map(({ slug, name, zone, lesson, coordinates, timeZone }) => {
    const minutes = TABLE_DAYS.map(([month, day]) => sunsetMinutes(coordinates, timeZone, RAMADAN_YEAR, month, day));
    const earliest = Math.min(...minutes), latest = Math.max(...minutes);
    return {
      slug, name, zone, lesson: Boolean(lesson), minutes,
      path: `/locations/${countrySlug}/${slug}`,
      times: minutes.map(clockLabel),
      // A half-hour lesson that ends at least half an hour before the earliest iftar of the month.
      beforeIftar: clockLabel(quarterBefore(earliest - 60)),
      // Three quarters of an hour after the latest iftar, so the family has eaten and prayed Maghrib.
      afterIftar: clockLabel(halfHourAfter(latest + 45)),
    };
  });
  return { dates, rows };
}

const DAY = 86400000;
const FIRST_FAST = Date.UTC(RAMADAN_YEAR, 1, 8);
const dayOf = (offset, options) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options }).format(new Date(FIRST_FAST + offset * DAY)).replace(",", "");
const longDay = (offset) => dayOf(offset, { weekday: "long", day: "numeric", month: "long" });

/**
 * The days people ask for, for a first fast on 8 February and for one on 9 February. A night belongs to the day after it,
 * so the 27th night is the evening before the 27th fast.
 */
export function ramadanKeyDates() {
  const rows = [["First Taraweeh", -1, "evening"], ["First fast", 0], ["The last ten nights begin", 19, "evening"], ["The 27th night", 25, "evening"], ["Last fast", 28, "or"], ["Eid al-Fitr", 29, "or"]];
  const weekday = (offset) => dayOf(offset, { weekday: "long", day: "numeric" }).replace(/^(\d+) (\w+)$/, "$2 $1");
  const cell = (offset, kind) => (kind === "or" ? `${weekday(offset)} or ${longDay(offset + 1)}` : `${longDay(offset)}${kind === "evening" ? ", evening" : ""}`);
  return rows.map(([name, offset, kind]) => ({ name, dates: [cell(offset, kind), cell(offset + 1, kind)] }));
}

/** The evenings before the 21st, 23rd, 25th, 27th and 29th fast, for a first fast on 8 February. */
export const oddNights = () => [21, 23, 25, 27, 29].map((fast) => dayOf(fast - 2, { day: "numeric", month: "long" }));

/** Thirty days with the juz that belongs to each, for a first fast on 8 February. */
export function ramadanCalendar() {
  return JUZ_STARTS.map(([surah, verse, page], index) => ({ fast: index + 1, date: dayOf(index, { weekday: "short", day: "numeric", month: "short" }), start: `${surah} ${verse}`, page }));
}

const WORLD_CITIES = [["united-states", "new-york"], ["united-states", "los-angeles"], ["canada", "toronto"], ["canada", "vancouver"], ["united-kingdom", "london"], ["united-kingdom", "glasgow"], ["united-arab-emirates", "dubai"], ["australia", "sydney"], ["australia", "melbourne"], ["australia", "perth"]];
/** Iftar (sunset, rounded to five minutes) in ten cities on the first day, two weeks later and on 8 March. */
export function iftarWorld() {
  const days = [[2, 8], [2, 22], [3, 8]];
  const rows = WORLD_CITIES.map(([countrySlug, citySlug]) => {
    const country = LOCATIONS.find((c) => c.slug === countrySlug), city = country.cities.find((c) => c.slug === citySlug);
    return { name: city.name, times: days.map(([month, day]) => clockLabel(sunsetMinutes(CITY_COORDINATES[`${countrySlug}/${citySlug}`], locationTimeZone(country, city), RAMADAN_YEAR, month, day))) };
  });
  return { dates: ["8 February", "22 February", "8 March"], rows };
}

/** How far away the first fast is on a given day, in words that carry their own date (the page is rebuilt every hour). */
export function ramadanCountdown(now = new Date()) {
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const days = Math.round((FIRST_FAST - today) / DAY);
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" }).format(new Date(today));
  if (days > 1) return `${days} days, counted on ${date}. The first fast is expected on Monday 8 February.`;
  if (days === 1) return `One day, counted on ${date}. The first fast is expected tomorrow.`;
  if (days === -29) return `Ramadan is over or in its last day. ${date} is Eid al-Fitr after 29 fasts, and the 30th fast for those who still wait for the new moon.`;
  if (days > -29) return `Ramadan is here. ${date} is expected to be day ${1 - days} for those who began on 8 February.`;
  return "Ramadan 2027 is over. It was expected from 8 February to 8 or 9 March.";
}
