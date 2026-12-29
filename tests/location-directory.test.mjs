import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { placeSearch } from "../src/lib/place-search.js";

// /locations INP (3 Nov 2026): typing must not synchronously re-render every country card.
test("location search defers the card grid and builds search text once", () => {
  const src = readFileSync(new URL("../src/components/site/location-directory.jsx", import.meta.url), "utf8");
  assert.match(src, /const deferredQuery = useDeferredValue\(query\);/);
  assert.match(src, /const term = deferredQuery\.trim\(\);/);
  assert.match(src, /const search = useMemo\(\(\) => placeSearch\(places\), \[places\]\);/);
  assert.match(src, /value=\{query\}/, "the input itself stays bound to the immediate value");
  assert.match(src, /loading="lazy"/, "card images stay lazy");
});

// 25 Dec 2026: the box asks for a "country or city", but a city name found nothing.
test("the search finds countries, cities and US states by name or everyday short name", () => {
  const places = [
    { name: "United Kingdom", path: "/locations/united-kingdom" }, { name: "Australia", path: "/locations/australia" }, { name: "United States", path: "/locations/united-states" },
    { name: "Sydney", country: "Australia", path: "/locations/australia/sydney" }, { name: "Maryland", country: "United States", path: "/locations/united-states/maryland" },
  ];
  const search = placeSearch(places), names = (query) => search(query).map((place) => place.name);
  assert.deepEqual(names("  sydNEY "), ["Sydney"]);
  assert.deepEqual(names("maryland"), ["Maryland"]);
  assert.deepEqual(names("uk"), ["United Kingdom"]);
  assert.deepEqual(names("usa"), ["United States"]);
  assert.deepEqual(names("australia"), ["Australia", "Sydney"], "a country also brings its cities");
  assert.deepEqual(names("atlantis"), []);
  assert.deepEqual(names("   "), [], "an empty box shows the country cards instead");
  const page = readFileSync(new URL("../src/app/(site)/locations/page.jsx", import.meta.url), "utf8");
  assert.match(page, /index\.flatMap\(\(\{ country, cities \}\)/, "cities are part of the search");
  assert.match(page, /\.\.\.US_STATES\.map/, "so are the US states");
});

// 29 Dec 2026: Berlin has no page any more, Germany has one.
test("a city without a page is found through its country", () => {
  const names = (query) => placeSearch([{ name: "Germany", path: "/locations/germany", also: "Berlin Hamburg" }, { name: "Munich", country: "Germany", path: "/locations/germany/munich" }])(query).map((place) => place.name);
  assert.deepEqual(names("berlin"), ["Germany"]);
  assert.deepEqual(names("germany"), ["Germany", "Munich"]);
  assert.match(readFileSync(new URL("../src/app/(site)/locations/page.jsx", import.meta.url), "utf8"), /also: country\.cities\.filter\(\(city\) => !isLiveLocation\(country, city\)\)/);
});
