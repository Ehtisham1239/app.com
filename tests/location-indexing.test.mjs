import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  LOCATIONS,
  INDEXED_MARKETS,
  RESTORED_LOCATION_PATHS,
  RETIRED_LOCATION_PATHS,
  getLocation,
  isLiveLocation,
  locationIndexRecord,
  locationPath,
  relatedLocationLinks,
} from "../src/lib/locations.js";
import { shouldIncludeInSitemap } from "../src/lib/seo.js";

const SITE_URL = "https://www.onlinequrancollege.com";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("every country and city has a live page, except the retired ones (owner, 29 Dec 2026)", () => {
  const places = LOCATIONS.flatMap((country) => [null, ...country.cities].map((city) => ({ country, city, path: `${country.slug}${city ? `/${city.slug}` : ""}` })));
  assert.equal(new Set(RESTORED_LOCATION_PATHS).size, RESTORED_LOCATION_PATHS.length);
  for (const { country, city, path } of places) {
    const hub = !city && INDEXED_MARKETS.includes(country.slug);
    assert.equal(isLiveLocation(country, city), !RETIRED_LOCATION_PATHS.includes(path), path);
    assert.equal(RESTORED_LOCATION_PATHS.includes(path), !hub && !RETIRED_LOCATION_PATHS.includes(path), path);
  }
});

test("a live place is open to search unless staff close it in the CMS (owner, 29 Dec 2026)", () => {
  const path = locationPath(getLocation("australia"), getLocation("australia").cities.find((city) => city.slug === "melbourne"));
  for (const open of [undefined, null, {}, { title: "No decision" }, { seo_noindex: null }, { seo_noindex: false }]) {
    assert.equal(locationIndexRecord(open).seo_noindex, false, JSON.stringify(open));
    assert.equal(shouldIncludeInSitemap(locationIndexRecord(open), path, SITE_URL), true, JSON.stringify(open));
  }
  assert.equal(locationIndexRecord({ seo_noindex: true }).seo_noindex, true);
  assert.equal(shouldIncludeInSitemap(locationIndexRecord({ seo_noindex: true }), path, SITE_URL), false);
  assert.equal((read("src/app/sitemap.js").match(/shouldIncludeInSitemap\(locationIndexRecord\(page\), path, SITE_URL\)/g) || []).length, 2, "places and US states");
  assert.match(read("src/lib/place-metadata.js"), /\.\.\.locationIndexRecord\(page\),/);
});

test("no public page asks search engines to stay away, apart from the pages after a form", () => {
  for (const file of ["academic-subjects/page.jsx", "locations/page.jsx", "locations/[country]/page.jsx", "locations/[country]/[city]/page.jsx", "locations/australia/states/[state]/page.jsx", "courses/[slug]/page.jsx"]) assert.doesNotMatch(read(`src/app/(site)/${file}`), /noindex: true|\bindex: false/, file);
  assert.match(read("public/usa-quran-classes/index.html"), /<meta name="robots" content="index, follow/);
  assert.match(read("public/usa-quran-classes/thank-you/index.html"), /<meta name="robots" content="noindex/);
});

test("the text of a place stands before the shared course list; the five market pages keep theirs below their own sections", () => {
  const src = read("src/components/site/location-page.jsx");
  assert.match(src, /const cms = withPlaceGuide\(row, country\.slug, city\?\.slug\);/);
  assert.match(src, /const localGuide = hub \? null : cms\?\.body_html \|\| null;/);
  assert.ok(src.indexOf("{localGuide && <section") < src.indexOf('aria-labelledby="local-courses"'));
  assert.match(src, /\{hub && cms\?\.body_html && <section/, "the text is shown once");
});

test("a place links to its country, its other cities and the countries around it", () => {
  const links = (country, city) => relatedLocationLinks(getLocation(country), getLocation(country).cities.find((c) => c.slug === city)).map((l) => l.path);
  assert.deepEqual(links("united-states", "new-york").sort(), ["/locations/united-states", ...["chicago", "dallas", "houston", "los-angeles"].map((c) => `/locations/united-states/${c}`)]);
  const vienna = links("austria", "vienna");
  for (const path of ["/locations/austria", "/locations/germany", "/locations/switzerland", "/locations/czechia", "/locations/italy"]) assert.ok(vienna.includes(path), path);
  assert.equal(vienna.includes("/locations/austria/vienna"), false);
  assert.ok(links("australia", "sydney").includes("/locations/australia/states/tasmania"));
});
