// Sunset for a place and date (NOAA solar equations), so city pages can plan lessons around Maghrib.
// Maghrib begins at sunset. Times are rounded to five minutes and always shown as "about".
import { CITY_COORDINATES } from "./city-coordinates.js";
import { TIME_FACTS_YEAR } from "./location-time-facts.js";
import { PERMANENT_FROM, PERMANENT_OFFSETS } from "./lesson-time.js";

const rad = (degrees) => (degrees * Math.PI) / 180;
const deg = (radians) => (radians * 180) / Math.PI;
const HORIZON = 90.833; // refraction and the sun's radius

function solar(julianDay) {
  const t = (julianDay - 2451545) / 36525;
  const meanLong = (280.46646 + t * (36000.76983 + t * 0.0003032)) % 360;
  const anomaly = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const eccentricity = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const centre = Math.sin(rad(anomaly)) * (1.914602 - t * (0.004817 + 0.000014 * t)) + Math.sin(rad(2 * anomaly)) * (0.019993 - 0.000101 * t) + Math.sin(rad(3 * anomaly)) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const apparentLong = meanLong + centre - 0.00569 - 0.00478 * Math.sin(rad(omega));
  const obliquity = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(rad(omega));
  const y = Math.tan(rad(obliquity / 2)) ** 2;
  const equationOfTime = 4 * deg(y * Math.sin(2 * rad(meanLong)) - 2 * eccentricity * Math.sin(rad(anomaly)) + 4 * eccentricity * y * Math.sin(rad(anomaly)) * Math.cos(2 * rad(meanLong)) - 0.5 * y * y * Math.sin(4 * rad(meanLong)) - 1.25 * eccentricity * eccentricity * Math.sin(2 * rad(anomaly)));
  return { equationOfTime, declination: deg(Math.asin(Math.sin(rad(obliquity)) * Math.sin(rad(apparentLong)))) };
}

/** Moment of sunset on a calendar day (month 1-12), or null where the sun does not set. */
export function sunsetAt([lat, lon], year, month, day) {
  const midnight = Date.UTC(year, month - 1, day);
  let minutes = 1080 - 4 * lon;
  for (let pass = 0; pass < 3; pass++) {
    const { equationOfTime, declination } = solar(midnight / 86400000 + 2440587.5 + minutes / 1440);
    const cosHour = Math.cos(rad(HORIZON)) / (Math.cos(rad(lat)) * Math.cos(rad(declination))) - Math.tan(rad(lat)) * Math.tan(rad(declination));
    if (Math.abs(cosHour) > 1) return null;
    minutes = 720 - 4 * lon - equationOfTime + 4 * deg(Math.acos(cosHour));
  }
  return new Date(midnight + minutes * 60000);
}

// Local clock minutes after midnight. Past midnight counts on, so 24:05 is 1445.
function localMinutes(coordinates, clock, year, month, day) {
  const at = sunsetAt(coordinates, year, month, day);
  if (!at) return null;
  const parts = Object.fromEntries(clock.formatToParts(at).map((p) => [p.type, Number(p.value)]));
  return parts.hour * 60 + parts.minute + parts.second / 60 + (parts.day === day ? 0 : 1440);
}
const localClock = (timeZone) => new Intl.DateTimeFormat("en-GB", { timeZone, hourCycle: "h23", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric" });
// British Columbia, Alberta and Manitoba keep one clock all year since November 2026. A machine with older time-zone data
// puts their winter sunsets an hour early, so the rule of the lesson planner counts here too (28 Dec 2026).
function zoneOn(timeZone, year, month, day) {
  const offset = PERMANENT_OFFSETS[timeZone];
  if (offset === undefined || new Date(Date.UTC(year, month - 1, day)).toISOString() < PERMANENT_FROM) return timeZone;
  return `Etc/GMT${offset < 0 ? "+" : "-"}${Math.abs(offset) / 60}`; // the sign of these zones is turned round
}
const toFive = (minutes) => Math.round(minutes / 5) * 5;

/** Local clock minutes after midnight, rounded to five, or null where the sun does not set. */
export function sunsetMinutes(coordinates, timeZone, year, month, day) {
  const minutes = localMinutes(coordinates, localClock(zoneOn(timeZone, year, month, day)), year, month, day);
  return minutes === null ? null : toFive(minutes);
}

export function clockLabel(minutes) {
  const m = ((minutes % 1440) + 1440) % 1440;
  const hour = Math.floor(m / 60);
  return `${hour % 12 || 12}:${String(m % 60).padStart(2, "0")} ${hour < 12 ? "am" : "pm"}`;
}

const halfHourAfter = (minutes) => Math.ceil(minutes / 30) * 30;
const quarterBefore = (minutes) => Math.floor(minutes / 15) * 15;
const lessonHour = (minutes) => clockLabel(minutes).replace(":00 ", " ");

function lessonHint(sunset, ramadan) {
  if (sunset > 1200) return ramadan ? "Lessons fit any time before iftar, but afternoons are long while fasting" : "Any hour from 4 pm to 7 pm is clear of Maghrib";
  if (sunset > 1080) return ramadan ? "Finish by about 5 pm so that iftar is not rushed" : "A 4 pm or 5 pm lesson ends before Maghrib";
  if (sunset > 990) return `Finish by about ${lessonHour(quarterBefore(sunset - 10))}, or start after ${ramadan ? "iftar" : "dinner"}`;
  return `Start after Maghrib, from about ${lessonHour(halfHourAfter(sunset + 20))}`;
}

// Can one after-school hour work all year? A half-hour lesson at 4 pm must end before the earliest sunset.
function yearRound(earliest, latest) {
  const evening = halfHourAfter(latest + 10);
  const before = earliest > 990;
  if (evening <= 1200) return `All year, ${before ? "a half-hour lesson at 4 pm ends before Maghrib and " : ""}a lesson at ${lessonHour(evening)} starts after ${before ? "it" : "Maghrib"}.`;
  if (before) return "All year, a half-hour lesson at 4 pm ends before Maghrib.";
  return "No single after-school hour is clear of Maghrib all year, so agree one for the short days and one for the long days.";
}

// A half-hour lesson at 4:30 pm ends at 5 pm. On the days when the sun sets before that, it runs into Maghrib.
const LESSON_END = 1020;
/** First and last day of that season, or null. North of the equator it runs over the turn of the year. */
function earlySeason(days) {
  const first = days.indexOf(true);
  if (first < 0) return null;
  if (!days[0] || !days.at(-1)) return [first, days.lastIndexOf(true)];
  return days.includes(false) ? [days.lastIndexOf(false) + 1, days.indexOf(false) - 1] : [0, days.length - 1];
}

/**
 * The line of a chart: sunset through one year as [day of the year, minutes after midnight], in parts that break where the clocks
 * change. Returns null where the sun does not set on some day.
 */
export function sunsetCurve(coordinates, timeZone, year = TIME_FACTS_YEAR, step = 6) {
  const clock = localClock(zoneOn(timeZone, year, 1, 1));
  const days = (Date.UTC(year + 1, 0, 1) - Date.UTC(year, 0, 1)) / 86400000;
  const parts = [[]], months = [];
  let before = null;
  for (let day = 0; day < days; day++) {
    const date = new Date(Date.UTC(year, 0, 1 + day));
    const minutes = localMinutes(coordinates, clock, year, date.getUTCMonth() + 1, date.getUTCDate());
    if (minutes === null) return null;
    if (before !== null && Math.abs(minutes - before) > 30) {
      if (parts.at(-1).at(-1)[0] !== day - 1) parts.at(-1).push([day - 1, before]);
      parts.push([[day, minutes]]);
    } else if (day % step === 0 || day === days - 1) parts.at(-1).push([day, minutes]);
    if (date.getUTCDate() === 15) months.push(minutes);
    before = minutes;
  }
  const all = parts.flat();
  const end = (compare) => all.reduce((best, point) => (compare(point[1], best[1]) ? point : best));
  return { year, days, parts, months, earliest: end((a, b) => a < b), latest: end((a, b) => a > b) };
}

// Expected dates; moon sighting can move them by a day. Add the next year together with TIME_FACTS_YEAR.
export const RAMADAN = { 2027: { first: [2, 8], last: [3, 8] } };

/** Sunset through the year for one city page, or null when the city has no coordinates. */
export function citySunset(countrySlug, citySlug, timeZone, locale = "en-GB", year = TIME_FACTS_YEAR) {
  const coordinates = CITY_COORDINATES[`${countrySlug}/${citySlug}`];
  if (!coordinates) return null;
  const longDate = new Intl.DateTimeFormat(locale, { timeZone: "UTC", day: "numeric", month: "long" });
  const ramadan = RAMADAN[year];
  const days = [[1, 5], ...(ramadan ? [ramadan.first, ramadan.last] : [[3, 1]]), [6, 21], [9, 22], [12, 21]];
  const rows = days.flatMap(([month, day], index) => {
    const minutes = sunsetMinutes(coordinates, timeZone, year, month, day);
    if (minutes === null) return [];
    const inRamadan = Boolean(ramadan) && (index === 1 || index === 2);
    const note = inRamadan ? (index === 1 ? "Ramadan is expected to begin" : "around the end of Ramadan") : "";
    return [{ date: longDate.format(new Date(Date.UTC(year, month - 1, day))), note, sunset: clockLabel(minutes), minutes, hint: lessonHint(minutes, inRamadan) }];
  });
  const clock = localClock(zoneOn(timeZone, year, 1, 1));
  let earliest = null, latest = null;
  const early = [];
  for (let n = 0; n < 365; n++) {
    const date = new Date(Date.UTC(year, 0, 1 + n));
    const minutes = localMinutes(coordinates, clock, year, date.getUTCMonth() + 1, date.getUTCDate());
    early.push(minutes !== null && minutes < LESSON_END);
    if (minutes === null) continue;
    if (!earliest || minutes < earliest.minutes) earliest = { minutes, date };
    if (!latest || minutes > latest.minutes) latest = { minutes, date };
  }
  const month = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "long" });
  const extreme = ({ minutes, date }) => ({ minutes: toFive(minutes), time: clockLabel(toFive(minutes)), month: month.format(date) });
  const on = (day, format = longDate) => format.format(new Date(Date.UTC(year, 0, 1 + day)));
  const shortDate = new Intl.DateTimeFormat(locale, { timeZone: "UTC", day: "numeric", month: "short" });
  const season = earlySeason(early);
  return { year, rows, earliest: extreme(earliest), latest: extreme(latest), before5: season && { from: on(season[0]), to: on(season[1]), short: season.map((day) => on(day, shortDate)) }, yearRound: yearRound(toFive(earliest.minutes), toFive(latest.minutes)) };
}
