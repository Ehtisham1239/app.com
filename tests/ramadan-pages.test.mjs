import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JUZ_STARTS, MUSHAF_PAGES } from "../src/lib/juz.js";
import { heroAyahFor } from "../src/lib/hero-ayat.js";
import { MOON_8_MARCH, RAMADAN_HUB, RAMADAN_MARKETS, RAMADAN_PATHS, iftarTable, iftarWorld, oddNights, ramadanCalendar, ramadanCountdown, ramadanDates, ramadanKeyDates } from "../src/lib/ramadan.js";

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

test("dates are the forecast, written the way each market writes them", () => {
  assert.equal(ramadanDates("united-states").firstFastFull, "Monday, February 8, 2027");
  assert.equal(ramadanDates("australia").firstFastFull, "Monday 8 February 2027");
  assert.deepEqual(ramadanDates("australia").lastFast, ["8 March", "9 March"]);
  assert.deepEqual(ramadanDates("united-states").eid, ["March 9", "March 10"]);
});

test("iftar is sunset for each city, about the time a timetable shows", () => {
  const us = iftarTable("united-states"), au = iftarTable("australia");
  assert.equal(us.rows.length, 5); assert.equal(au.rows.length, 5);
  const row = (table, name) => table.rows.find((r) => r.name === name);
  assert.equal(row(us, "New York").times[0], "5:20 pm");
  assert.equal(row(au, "Sydney").times[0], "7:55 pm");
  assert.equal(row(au, "Perth").times[0], "7:15 pm");
  for (const r of [...us.rows, ...au.rows]) assert.match(r.beforeIftar, /^\d{1,2}:\d{2} pm$/);
});

test("the page carries no Quran or hadith text and sends families to their mosque for exact times", () => {
  const page = read("src/app/(site)/ramadan-2027/[country]/page.jsx");
  assert.doesNotMatch(page.split("\n").filter((line) => !line.trim().startsWith("//")).join("\n"), /lang="ar"|quran\.com\/\d|Sahih|hadith/i);
  assert.match(page, /use your mosque's timetable/);
  assert.match(page, /dynamicParams = false/);
  assert.match(page, /href="\/blog\/ramadan-quran-plan-for-families"/, "the family plan article holds the full reading plan");
});

// 28 Dec 2026: the address above the two pages answered 404, and nothing on the site said when Ramadan 2027 is.
test("the general page stands above the two country pages and is linked from every page", () => {
  assert.equal(RAMADAN_HUB, "/ramadan-2027");
  const page = read("src/app/(site)/ramadan-2027/page.jsx"), country = read("src/app/(site)/ramadan-2027/[country]/page.jsx");
  assert.match(read("src/app/sitemap.js"), /\[RAMADAN_HUB, \.\.\.RAMADAN_PATHS\]/);
  for (const file of ["src/app/(site)/layout.jsx", "src/app/(site)/page.jsx", "src/components/site/explore-links.jsx", "src/app/llms.txt/route.js"]) assert.match(read(file), /["(]\/ramadan-2027[")]/, file);
  for (const path of RAMADAN_PATHS) assert.ok(page.includes(`href="${path}"`), path);
  assert.match(country, /\{ name: "Ramadan 2027", path: RAMADAN_HUB \}/); assert.match(country, /href=\{RAMADAN_HUB\}/);
  // One date for readers, structured data and sitemap.
  assert.match(page, /Checked on \{new Intl/); for (const source of [page, country]) assert.match(source, /modified=\{RAMADAN_CHECKED\}/); assert.match(read("src/app/sitemap.js"), /lastModified: RAMADAN_CHECKED/);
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
  const country = read("src/app/(site)/ramadan-2027/[country]/page.jsx");
  assert.match(country, /In Australia Eid is more likely on Wednesday/); assert.match(country, /AUSTRALIA_RULE\.href/); assert.match(country, /FCNA_DECLARATION\.href/);
});
