import test from "node:test";
import assert from "node:assert/strict";
import { getLocation, isLiveLocation, locationIndexRecord } from "../src/lib/locations.js";
import { UK_CITY_BOOKING_TIPS, UK_CITY_GUIDES } from "../src/lib/market-guides.js";
import { readFileSync } from "node:fs";

const uk = getLocation("united-kingdom");
const city = uk.cities.find((c) => c.slug === "wolverhampton");

test("Wolverhampton has its own live page with its own guidance", () => {
  assert.ok(city);
  assert.equal(isLiveLocation(uk, city), true);
  assert.ok(UK_CITY_BOOKING_TIPS.wolverhampton);
  const text = JSON.stringify(UK_CITY_GUIDES.wolverhampton);
  for (const phrase of ["Quran classes in Wolverhampton", "Quran classes near me", "Quran classes for kids", "Noorani Qaida", "Female Quran teacher online"]) assert.ok(text.includes(phrase), phrase);
});

test("Wolverhampton stays noindex until the CMS approves it, and claims no local premises", () => {
  assert.equal(locationIndexRecord(null, uk, city).seo_noindex, true);
  assert.equal(locationIndexRecord({ seo_noindex: false }, uk, city).seo_noindex, false);
  assert.doesNotMatch(JSON.stringify(UK_CITY_GUIDES.wolverhampton), /our (office|branch|centre|center)|visit us|Dunstall/i);
});

test("a city without artwork uses its own country's image", () => {
  const read = (file) => readFileSync(new URL(`../src/lib/${file}`, import.meta.url), "utf8");
  const manifest = JSON.parse(read("image-manifest.json"));
  assert.equal(manifest.some((i) => i.name === "map-united-kingdom-wolverhampton"), false);
  assert.match(manifest.find((i) => i.name === "map-united-kingdom").url, /united-kingdom/);
  assert.match(read("location-image.js"), /city && manifest\.find\(image => image\.name === `map-\$\{country\.slug\}`\)/);
});
