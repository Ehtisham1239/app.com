import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JUZ_STARTS, MUSHAF_PAGES } from "../src/lib/juz.js";
import { heroAyahFor } from "../src/lib/hero-ayat.js";
import { MOON_7_FEBRUARY, MOON_8_MARCH, RAMADAN_HUB, RAMADAN_MARKETS, RAMADAN_PATHS, iftarTable, iftarWorld, oddNights, ramadanCalendar, ramadanCountdown, ramadanKeyDates } from "../src/lib/ramadan.js";
import { ramadanQuestions } from "../src/lib/ramadan-questions.js";
import { US_LOCAL_PAGES } from "../src/lib/us-states.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Owner, 26 Dec 2026: Ramadan 2027 pages for the USA and Australia, live before 8 Jan 2027.
test("the two pages exist and are listed in the sitemap and the footer", () => {
  assert.deepEqual(RAMADAN_PATHS, ["/ramadan-2027/united-states", "/ramadan-2027/australia"]);
  assert.match(read("src/app/sitemap.js"), /\.\.\.fixed, \.\.\.ramadan, trialVideo/);
  const layout = read("src/app/(site)/layout.jsx");
  for (const path of RAMADAN_PATHS) assert.ok(layout.includes(`href: "${path}"`), path);
  for (const market of Object.values(RAMADAN_MARKETS)) {
    assert.ok(market.title.length <= 60, market.title);
    assert.ok(market.description.length >= 120 && market.description.length <= 160, `${market.description.length}`);
  }
});

const SECTIONS = { "united-states": read("src/components/site/ramadan-usa.jsx"), australia: read("src/components/site/ramadan-australia.jsx") };
// What a reader sees of a section: the words between the tags and in the attributes that are shown.
const shown = (source) => [...source.matchAll(/>([^<>{}]*[a-z][^<>{}]*)</g), ...source.matchAll(/(?:intro|title|before)="([^"]+)"/g)].map(([, words]) => words).join(" ").replace(/\s+/g, " ");

// 29 Dec 2026: more than half of the six-word phrases of one page stood on the other, so a search engine had no reason to show both.
test("each country has a page of its own, not the other one with the cities changed", () => {
  const phrases = (countrySlug) => {
    const market = RAMADAN_MARKETS[countrySlug], questions = ramadanQuestions(countrySlug, iftarTable(countrySlug)).map(({ question, answer }) => `${question} ${answer}`);
    const words = `${market.intro} ${shown(SECTIONS[countrySlug])} ${questions.join(" ")}`.toLowerCase().match(/[a-z0-9’']+/g);
    return new Set(words.slice(5).map((_, i) => words.slice(i, i + 6).join(" ")));
  };
  const us = phrases("united-states"), au = phrases("australia"), both = [...us].filter((phrase) => au.has(phrase)).length;
  assert.ok(us.size > 500 && au.size > 500, `${us.size} and ${au.size}`);
  assert.ok(both / Math.min(us.size, au.size) < 0.08, `${both} shared phrases`);
  for (const slug of Object.keys(SECTIONS)) assert.doesNotMatch(`${RAMADAN_MARKETS[slug].intro} ${shown(SECTIONS[slug])}`, FORM_LETTER, slug);
});

test("the dates are written the way each country writes them", () => {
  assert.match(SECTIONS["united-states"], /Monday, February 8, 2027/); assert.doesNotMatch(SECTIONS["united-states"], /\b\d{1,2} (?:February|March)\b/);
  assert.match(SECTIONS.australia, /Monday 8 February 2027/); assert.doesNotMatch(SECTIONS.australia, /(?:February|March) \d{1,2}\b/);
});

test("school days, holidays and clock changes stand where the calendar has them", () => {
  const day = (month, date) => new Date(Date.UTC(2027, month - 1, date)), weekday = (month, date) => day(month, date).getUTCDay();
  assert.equal(weekday(2, 15), 1); assert.equal((day(2, 15) - day(2, 8)) / 86400000 + 1, 8, "Presidents’ Day is the eighth fast");
  assert.equal(weekday(3, 10), 3); assert.equal(weekday(3, 8), 1);
  assert.equal((day(3, 8) - day(2, 8)) / 86400000 + 1, 29, "Monday 8 March is the 29th fast");
  assert.equal((day(3, 14) - day(3, 9)) / 86400000, 5, "clocks change five days after Eid");
  assert.equal((day(3, 9) - day(2, 8)) / 86400000, 29, "the council’s month has 29 days");
  assert.equal(28 * 21 + 16, MUSHAF_PAGES); assert.equal(30 * 20 + 4, MUSHAF_PAGES); assert.ok(29 * 21 >= MUSHAF_PAGES);
  const change = (zone, from, to) => { const at = (date) => new Intl.DateTimeFormat("en", { timeZone: zone, timeZoneName: "longOffset" }).formatToParts(date).find((part) => part.type === "timeZoneName").value; return at(from) !== at(to); };
  for (const zone of ["America/New_York", "America/Chicago", "America/Los_Angeles"]) { assert.equal(change(zone, day(2, 8), day(3, 13)), false, zone); assert.equal(change(zone, day(3, 13), day(3, 15)), true, zone); }
  for (const zone of ["Australia/Sydney", "Australia/Hobart", "Australia/Adelaide"]) { assert.equal(change(zone, day(2, 8), day(4, 2)), false, zone); assert.equal(change(zone, day(4, 2), day(4, 5)), true, zone); }
});

test("the crescent of 7 February: hard to see in Australia, easy in the USA", () => {
  // Moonset minus sunset in minutes, from PyEphem and Astropy (see src/lib/ramadan.js).
  assert.ok(MOON_7_FEBRUARY.sydney < 20 && MOON_7_FEBRUARY.perth <= 20 && MOON_7_FEBRUARY.newYork > 60 && MOON_7_FEBRUARY.losAngeles > 60);
  assert.match(SECTIONS["united-states"], /sets more than an hour after the sun/);
  assert.match(SECTIONS.australia, /Nobody is likely to see it/); assert.match(SECTIONS.australia, /MOON_7_FEBRUARY\.sydney\} minutes after the sun/);
});

test("iftar is sunset for each city, about the time a timetable shows", () => {
  const us = iftarTable("united-states"), au = iftarTable("australia");
  // Every US page and all eight Australian capitals, each with a link to its own page.
  assert.deepEqual(us.rows.map((r) => r.path).sort(), US_LOCAL_PAGES.map(([, path]) => path).sort());
  assert.deepEqual(au.rows.map((r) => r.name), ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Hobart", "Canberra", "Darwin"]);
  assert.deepEqual([...new Set(us.rows.map((r) => r.zone))], ["Eastern", "Central", "Mountain", "Pacific"]);
  const row = (table, name) => table.rows.find((r) => r.name === name);
  assert.equal(row(us, "New York").times[0], "5:20 pm");
  assert.equal(row(au, "Sydney").times[0], "7:55 pm");
  assert.equal(row(au, "Perth").times[0], "7:15 pm");
  assert.equal(row(us, "Boston").times[0], "5:05 pm"); assert.equal(row(us, "Phoenix").times[0], "6:05 pm");
  // The sentences beside the tables.
  const moves = (table, name) => row(table, name).minutes.at(-1) - row(table, name).minutes[0];
  assert.deepEqual([moves(us, "Chicago"), moves(us, "Houston")], [35, 20]);
  assert.equal(row(au, "Sydney").minutes[0] - row(au, "Brisbane").minutes[0], 75, "an hour of daylight saving and a quarter of an hour of sun");
  for (const name of ["Melbourne", "Hobart"]) assert.equal(row(au, name).times[0], "8:25 pm");
  for (const r of us.rows) assert.ok(moves(us, r.name) > 0, r.name); for (const r of au.rows) assert.ok(moves(au, r.name) < 0, r.name);
  for (const r of [...us.rows, ...au.rows]) assert.match(r.beforeIftar, /^\d{1,2}:\d{2} pm$/);
});

test("the page carries no Quran or hadith text and sends families to their mosque for exact times", () => {
  const page = read("src/app/(site)/ramadan-2027/[country]/page.jsx");
  for (const source of [page, ...Object.values(SECTIONS)]) assert.doesNotMatch(source.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n"), /lang="ar"|quran\.com\/\d|Sahih|hadith/i);
  assert.match(SECTIONS["united-states"], /use your mosque's timetable/); assert.match(SECTIONS.australia, /Your mosque's timetable has the exact minute/);
  assert.match(page, /dynamicParams = false/);
  for (const source of Object.values(SECTIONS)) assert.match(source, /href="\/blog\/ramadan-quran-plan-for-families"/, "the family plan article holds the full reading plan");
});

// 28 Dec 2026: the address above the two pages answered 404, and nothing on the site said when Ramadan 2027 is.
test("the general page stands above the two country pages and is linked from every page", () => {
  assert.equal(RAMADAN_HUB, "/ramadan-2027");
  const page = read("src/app/(site)/ramadan-2027/page.jsx"), country = read("src/app/(site)/ramadan-2027/[country]/page.jsx");
  assert.match(read("src/app/sitemap.js"), /\[RAMADAN_HUB, \.\.\.RAMADAN_PATHS\]/);
  for (const file of ["src/app/(site)/layout.jsx", "src/app/(site)/page.jsx", "src/components/site/explore-links.jsx", "src/app/llms.txt/route.js"]) assert.match(read(file), /["(]\/ramadan-2027[")]/, file);
  for (const path of RAMADAN_PATHS) assert.ok(page.includes(`href="${path}"`), path);
  assert.match(country, /\{ name: "Ramadan 2027", path: RAMADAN_HUB \}/); for (const source of Object.values(SECTIONS)) assert.match(source, /href=\{RAMADAN_HUB\}/);
  // One date for readers, structured data and sitemap.
  assert.match(page, /Checked on \{new Intl/); assert.match(page, /modified=\{RAMADAN_CHECKED\}/); assert.match(country, /modified=\{RAMADAN_COUNTRIES_UPDATED\}/); assert.match(read("src/app/sitemap.js"), /lastModified: path === RAMADAN_HUB \? RAMADAN_CHECKED : RAMADAN_COUNTRIES_UPDATED/);
  const title = page.match(/TITLE = "([^"]+)"/)[1], description = page.match(/DESCRIPTION = "([^"]+)"/)[1];
  assert.ok(title.length <= 60, `${title.length}`); assert.ok(description.length >= 120 && description.length <= 160, `${description.length}`);
  assert.match(page, /title="When is Ramadan 2027\?"/); assert.match(page, /from your mosque/);
  assert.doesNotMatch(page, /lang="ar"|quran\.com\/\d|Sahih|hadith text:/i);
  for (const path of [RAMADAN_HUB, ...RAMADAN_PATHS]) assert.equal(heroAyahFor(path).ref, "2:185", "the verse about Ramadan");
});

test("each date is given for a first fast on 8 and on 9 February, and a night comes before its day", () => {
  assert.deepEqual(Object.fromEntries(ramadanKeyDates().map(({ name, dates }) => [name, dates])), {
    "First Taraweeh": ["Sunday 7 February, evening", "Monday 8 February, evening"],
    "First fast": ["Monday 8 February", "Tuesday 9 February"],
    "The last ten nights begin": ["Saturday 27 February, evening", "Sunday 28 February, evening"],
    "The 27th night": ["Friday 5 March, evening", "Saturday 6 March, evening"],
    "Last fast": ["Monday 8 or Tuesday 9 March", "Tuesday 9 or Wednesday 10 March"],
    "Eid al-Fitr": ["Tuesday 9 or Wednesday 10 March", "Wednesday 10 or Thursday 11 March"],
  });
  assert.deepEqual(oddNights(), ["27 February", "1 March", "3 March", "5 March", "7 March"]);
  assert.equal(ramadanCountdown(new Date("2026-12-28T17:00:00Z")), "42 days, counted on 28 December 2026. The first fast is expected on Monday 8 February.");
  assert.match(ramadanCountdown(new Date("2027-02-07T12:00:00Z")), /^One day/); assert.match(ramadanCountdown(new Date("2027-02-10T12:00:00Z")), /day 3 for those/); assert.match(ramadanCountdown(new Date("2027-03-08T12:00:00Z")), /day 29 for those/); assert.match(ramadanCountdown(new Date("2027-03-09T12:00:00Z")), /Eid al-Fitr after 29 fasts, and the 30th fast/); assert.match(ramadanCountdown(new Date("2027-04-01T12:00:00Z")), /^Ramadan 2027 is over/);
});

test("the calendar has a juz for each of thirty days, in the order of the Quran", () => {
  const rows = ramadanCalendar(), verse = ([, ref]) => ref.split(":").map(Number);
  assert.equal(rows.length, 30); assert.deepEqual([rows[0].date, rows[20].date, rows[29].date], ["Mon 8 Feb", "Sun 28 Feb", "Tue 9 Mar"]);
  assert.deepEqual([rows[0].start, rows[29].start], ["Al-Fatihah 1:1", "An-Naba 78:1"]);
  JUZ_STARTS.slice(1).forEach((row, i) => { const [s, v] = verse(row), [ps, pv] = verse(JUZ_STARTS[i]); assert.ok(s > ps || (s === ps && v > pv), row[1]); const pages = row[2] - JUZ_STARTS[i][2]; assert.ok(pages >= 19 && pages <= 21, `${row[1]}: ${pages}`); });
  assert.equal(MUSHAF_PAGES - JUZ_STARTS.at(-1)[2] + 1, 23); assert.equal(Math.ceil(MUSHAF_PAGES / 29), 21, "pages a day if the month has 29 days");
});

test("iftar in ten cities follows each city's own clock", () => {
  const { dates, rows } = iftarWorld(), first = Object.fromEntries(rows.map((r) => [r.name, r.times[0]]));
  assert.equal(rows.length, 10); assert.equal(dates.length, 3);
  assert.deepEqual([first["New York"], first.London, first.Dubai, first.Sydney], ["5:20 pm", "5:00 pm", "6:10 pm", "7:55 pm"]);
  // British Columbia has kept summer time all year since 2026, so sunset comes an hour later by the clock than before.
  assert.equal(first.Vancouver, "6:20 pm");
});

test("Australia: by the rule of its Fatwa Council Eid is more likely on 10 March", () => {
  // Moonset minus sunset on 8 March 2027, from two astronomy libraries (see src/lib/ramadan.js).
  assert.ok(MOON_8_MARCH.sydney < 0 && MOON_8_MARCH.perth < 0 && MOON_8_MARCH.losAngeles > 30);
  const cities = read("supabase/migrations/20261229210000_eid_in_two_city_guides.sql");
  assert.match(cities, /'locations-australia-sydney', 'locations-australia-brisbane'/); assert.match(cities, /, 'Eid al-Fitr is expected on Wednesday 10 March, perhaps a day earlier\.'\)/);
  assert.match(SECTIONS.australia, /For Eid al-Fitr, Wednesday 10 March is more likely/); assert.match(SECTIONS.australia, /\{\.\.\.AUSTRALIA_RULE\}/); assert.match(SECTIONS["united-states"], /\{\.\.\.FCNA_DECLARATION\}/);
});
