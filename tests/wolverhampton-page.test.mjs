import test from "node:test";
import assert from "node:assert/strict";
import { getLocation, isLiveLocation, locationIndexRecord } from "../src/lib/locations.js";
import { UK_CITY_BOOKING_TIPS, UK_CITY_GUIDES } from "../src/lib/market-guides.js";
import { ownPlacePicture, placeVisual } from "../src/lib/covers.js";
import { PLACE_GUIDES } from "../src/lib/place-guides/index.js";

const uk = getLocation("united-kingdom");
const city = uk.cities.find((c) => c.slug === "wolverhampton");

test("Wolverhampton has its own live page with its own guidance", () => {
  assert.ok(city);
  assert.equal(isLiveLocation(uk, city), true);
  assert.ok(UK_CITY_BOOKING_TIPS.wolverhampton);
  const text = JSON.stringify(UK_CITY_GUIDES.wolverhampton);
  for (const phrase of ["Quran classes in Wolverhampton", "Quran classes near me", "Quran classes for kids", "Noorani Qaida", "Female Quran teacher online"]) assert.ok(text.includes(phrase), phrase);
});

// Owner, 29 Dec 2026: every page that exists is open to search. Until then this one waited for a yes in the CMS.
test("Wolverhampton is open to search with a guide of its own, and claims no local premises", () => {
  assert.equal(locationIndexRecord(null).seo_noindex, false);
  assert.equal(locationIndexRecord({ seo_noindex: true }).seo_noindex, true, "staff can still close a page");
  const guide = PLACE_GUIDES["united-kingdom/wolverhampton"];
  assert.match(guide.body, /Wolverhampton/);
  assert.doesNotMatch(JSON.stringify([UK_CITY_GUIDES.wolverhampton, guide]), /our (office|branch|centre|center)|visit us|Dunstall/i);
});

test("a city without a picture of its own is previewed with its country's clock", () => {
  assert.equal(placeVisual(uk).src, "/images/plates/clock-uk-v2-1200.webp");
  assert.equal(ownPlacePicture({ cover_url: placeVisual(uk).src }, uk), null, "the page draws the clock itself");
});
