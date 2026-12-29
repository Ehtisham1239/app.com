import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import nextConfig from "../next.config.mjs";
import robots from "../src/app/robots.js";
import { COUNTRIES } from "../src/lib/constants.js";
import { MOVED_ADDRESSES } from "../src/lib/moved-addresses.js";
import { LOCATIONS, INDEXED_MARKETS, RETIRED_CITIES, RETIRED_COUNTRIES, RETIRED_LOCATION_PATHS, getLocation, isLiveLocation, locationCmsSlug, locationPath, retiredLocationTarget } from "../src/lib/locations.js";

// Owner, 29 Dec 2026: pages that hold the site back may be removed completely.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const redirects = new Map((await nextConfig.redirects()).map((rule) => [rule.source, rule]));
const cityOf = (country, slug) => country.cities.find((city) => city.slug === slug) ?? null;
const cmsSlugs = RETIRED_LOCATION_PATHS.map((path) => { const [c, city] = path.split("/"); return locationCmsSlug(getLocation(c), city ? cityOf(getLocation(c), city) : null); });

test("the list names real places outside the five markets, each once", () => {
  assert.equal(new Set([...RETIRED_COUNTRIES, ...RETIRED_CITIES]).size, RETIRED_COUNTRIES.length + RETIRED_CITIES.length);
  for (const slug of RETIRED_COUNTRIES) { assert.ok(getLocation(slug), slug); assert.equal(INDEXED_MARKETS.includes(slug), false, slug); }
  for (const path of RETIRED_CITIES) {
    const [c, city] = path.split("/");
    assert.ok(getLocation(c) && cityOf(getLocation(c), city), path);
    assert.equal(INDEXED_MARKETS.includes(c) || RETIRED_COUNTRIES.includes(c), false, path);
  }
  const expected = RETIRED_COUNTRIES.reduce((n, slug) => n + 1 + getLocation(slug).cities.length, RETIRED_CITIES.length);
  assert.equal(RETIRED_LOCATION_PATHS.length, expected);
});

test("cities with a guide of their own keep their page", () => {
  for (const path of ["austria/vienna", "belgium/brussels", "belgium/antwerp", "sweden/stockholm", "ireland/dublin", "spain/barcelona"]) {
    const [c, city] = path.split("/");
    assert.equal(isLiveLocation(getLocation(c), cityOf(getLocation(c), city)), true, path);
    assert.equal(isLiveLocation(getLocation(c), null), true, c);
  }
});

test("an old link to a retired place ends on a page that helps, in one stop", () => {
  assert.match(read("src/app/(site)/locations/page.jsx"), /<div id="europe-lessons"/, "the section a retired country leads to");
  for (const path of RETIRED_LOCATION_PATHS) {
    const country = getLocation(path.split("/")[0]), rule = redirects.get(`/locations/${path}`);
    assert.equal(rule?.destination, retiredLocationTarget(country), path);
    assert.equal(rule.permanent, true, path);
    if (rule.destination !== "/locations#europe-lessons") assert.equal(isLiveLocation(country, null), true, path);
  }
  // The section is about Europe, so a country elsewhere needs a target of its own.
  for (const slug of RETIRED_COUNTRIES) assert.match(getLocation(slug).timezone, /^Europe\/|^Atlantic\/Reykjavik$|^Asia\/Nicosia$/, slug);
});

test("a family in a retired place can still choose its country on the forms", () => {
  const names = COUNTRIES.map(([name]) => name);
  for (const slug of RETIRED_COUNTRIES) assert.ok(names.includes(getLocation(slug).name), slug);
  assert.match(read("src/components/site/location-directory.jsx"), /We have no page for that place<\/h2>[\s\S]{0,400}href="\/free-trial">Register for free<\/Link> and choose your country on the form/);
});

test("the migration archives exactly these CMS rows and leaves a page that staff opened to search", async () => {
  const sql = read("supabase/migrations/20261229140000_retire_unused_place_pages.sql");
  assert.deepEqual([...sql.matchAll(/'(locations-[a-z-]+)'/g)].map((m) => m[1]).sort(), [...cmsSlugs].sort());
  const all = LOCATIONS.flatMap((country) => [null, ...country.cities].map((city) => locationCmsSlug(country, city)));
  const db = new PGlite();
  await db.exec("create table public.pages (slug text primary key, status text not null, seo_noindex boolean, body_html text)");
  for (const slug of all) await db.query("insert into public.pages values ($1, 'published', $2, 'kept')", [slug, slug === "locations-france-paris" ? false : slug === "locations-greece" ? null : true]);
  await db.exec(sql);
  await db.exec(sql);
  const rows = (await db.query("select slug, status, body_html from public.pages")).rows;
  assert.deepEqual(rows.filter((row) => row.status === "archived").map((row) => row.slug).sort(), cmsSlugs.filter((slug) => slug !== "locations-france-paris").sort());
  assert.ok(rows.every((row) => row.body_html === "kept"));
});

test("the temporary sitemap lists addresses that redirect, and nothing announces it but Search Console", () => {
  const paths = MOVED_ADDRESSES.map(([path]) => path);
  assert.equal(new Set(paths).size, paths.length);
  for (const [path, changed] of MOVED_ADDRESSES) { assert.ok(redirects.has(path), `${path} is a page`); assert.match(changed, /^2026-1[12]-\d\d$/, path); assert.match(path, /^\/[a-z/-]+$/); }
  for (const path of RETIRED_LOCATION_PATHS) assert.ok(paths.includes(`/locations/${path}`), path);
  assert.equal(robots().sitemap.some((url) => url.includes("moved")), false);
  const route = read("src/app/sitemap-moved.xml/route.js");
  assert.match(route, /"X-Robots-Tag": "noindex"/);
  assert.match(route, /application\/xml/);
});

test("nothing on the site links to a retired place", () => {
  const retired = new RegExp(`/locations/(?:${[...RETIRED_COUNTRIES, ...RETIRED_CITIES].join("|")})(?![a-z-])`);
  for (const file of ["src/lib/market-guides.js", "src/lib/search-intent.js", "src/lib/us-states.js", "src/lib/ramadan.js", "src/components/site/chrome.jsx", "public/usa-quran-classes/index.html", "public/usa-quran-classes/states/index.html"]) assert.doesNotMatch(read(file), retired, file);
  assert.equal(locationPath(getLocation("france"), cityOf(getLocation("france"), "paris")), "/locations/france/paris");
});
