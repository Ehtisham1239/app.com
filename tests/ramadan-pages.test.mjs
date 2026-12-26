import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { RAMADAN_MARKETS, RAMADAN_PATHS, iftarTable, ramadanDates } from "../src/lib/ramadan.js";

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
