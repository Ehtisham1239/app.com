import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { AUSTRALIA_REGION_PLACES } from "../src/lib/australia-regions.js";
import { LOCATIONS, locationTimeZone } from "../src/lib/locations.js";
import { CITY_COORDINATES } from "../src/lib/city-coordinates.js";
import { sunsetAt, sunsetMinutes, clockLabel, citySunset } from "../src/lib/sunset.js";

const at = (city, zone, date) => clockLabel(sunsetMinutes(CITY_COORDINATES[city], zone, ...date.split("-").map(Number)));

test("every city page and every Australian region has coordinates and a full table", () => {
  const cities = LOCATIONS.flatMap((country) => [...country.cities, ...(country.slug === "australia" ? AUSTRALIA_REGION_PLACES : [])].map((city) => [country, city]));
  assert.equal(Object.keys(CITY_COORDINATES).length, cities.length, "one entry per city, none left over");
  for (const [country, city] of cities) {
    const sunset = citySunset(country.slug, city.slug, locationTimeZone(country, city));
    assert.equal(sunset?.rows.length, 6, `${country.slug}/${city.slug}`);
    assert.ok(sunset.earliest.minutes < sunset.latest.minutes, city.slug);
  }
  assert.equal(citySunset("nowhere", "none", "UTC"), null);
});

// The widely published solstice times for three cities. The code was also compared with the Python "astral" library
// on 25 Dec 2026: 1,230 city and date pairs, all but one within two minutes.
test("sunsets match the published solstice times to within three minutes", () => {
  for (const [city, date, expected] of [
    ["united-kingdom/london", [2027, 6, 21], "2027-06-21T20:21:00Z"],
    ["united-kingdom/london", [2027, 12, 21], "2027-12-21T15:53:00Z"],
    ["united-states/new-york", [2027, 6, 21], "2027-06-22T00:30:00Z"],
    ["united-states/new-york", [2027, 12, 21], "2027-12-21T21:32:00Z"],
    ["australia/sydney", [2027, 12, 21], "2027-12-21T09:05:00Z"],
  ]) assert.ok(Math.abs(sunsetAt(CITY_COORDINATES[city], ...date) - Date.parse(expected)) <= 180000, `${city} ${date}: ${sunsetAt(CITY_COORDINATES[city], ...date).toISOString()}`);
});

test("times follow local clock changes, late northern evenings and the page's date style", () => {
  assert.equal(at("austria/vienna", "Europe/Vienna", "2027-03-27"), "6:15 pm");
  assert.equal(at("austria/vienna", "Europe/Vienna", "2027-03-28"), "7:20 pm");
  assert.equal(at("iceland/reykjavik", "Atlantic/Reykjavik", "2027-06-21"), "12:05 am");
  assert.equal(citySunset("united-states", "chicago", "America/Chicago", "en-US").rows[1].date, "February 8");
  assert.equal(citySunset("australia", "perth", "Australia/Perth", "en-AU").rows[1].date, "8 February");
});

// British Columbia and Alberta stopped changing their clocks in 2026. The rule stands in the code, because a machine with older
// time-zone data puts their winter sunsets an hour early: the Node 20 job in the pipeline did (28 Dec 2026).
test("winter sunsets in Vancouver and Calgary keep to the one clock since November 2026, on any machine", () => {
  const dates = ["2025-12-21", "2026-12-21", "2027-02-08", "2027-06-21"];
  assert.deepEqual(dates.map((date) => at("canada/vancouver", "America/Vancouver", date)), ["4:15 pm", "5:15 pm", "6:20 pm", "9:20 pm"]);
  assert.deepEqual(dates.map((date) => at("canada/calgary", "America/Edmonton", date)), ["4:30 pm", "5:30 pm", "6:40 pm", "9:55 pm"]);
  assert.equal(citySunset("canada", "vancouver", "America/Vancouver", "en-CA").rows[1].sunset, "6:20 pm");
});

test("the year-round sentence never promises an hour that touches Maghrib", () => {
  for (const country of LOCATIONS) for (const city of country.cities) {
    const { yearRound, earliest, latest } = citySunset(country.slug, city.slug, locationTimeZone(country, city));
    if (/4 pm ends before Maghrib/.test(yearRound)) assert.ok(earliest.minutes >= 995, city.slug);
    else assert.ok(earliest.minutes < 995, city.slug);
    const late = yearRound.match(/at (\d+)(?::(\d+))? pm starts after/);
    if (late) assert.ok((Number(late[1]) + 12) * 60 + Number(late[2] || 0) >= latest.minutes + 10, city.slug);
  }
});

test("city pages show the Maghrib table and keep the country comparison for countries", () => {
  const src = readFileSync(new URL("../src/components/site/location-time-facts.jsx", import.meta.url), "utf8");
  assert.match(src, /city \? citySunset\(/);
  assert.match(src, /follow your local mosque’s timetable/);
  assert.doesNotMatch(src, /other dates, differs/);
});
