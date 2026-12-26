import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES, STATE_LANDING_PAGES } from "../scripts/responsive-audit.mjs";
import nextConfig from "../next.config.mjs";
import { getLocation, locationPath, locationFromCmsSlug, locationIndexRecord } from "../src/lib/locations.js";
import { US_STATES, getUsState, usStatePlace, splitStateBody } from "../src/lib/us-states.js";
import { cleanHtml } from "../src/lib/sanitize.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const states = [
  ["maryland", "Maryland", ["Baltimore", "Silver Spring", "Rockville"]],
  ["massachusetts", "Massachusetts", ["Boston", "Worcester", "Springfield"]],
  ["north-carolina", "North Carolina", ["Charlotte", "Raleigh", "Durham"]],
  ["minnesota", "Minnesota", ["Minneapolis", "Saint Paul", "Rochester"]],
  ["arizona", "Arizona", ["Phoenix", "Tucson", "Mesa"]],
  ["wisconsin", "Wisconsin", ["Milwaukee", "Madison", "Green Bay"]],
  ["missouri", "Missouri", ["Kansas City", "St. Louis", "Springfield"]],
  ["connecticut", "Connecticut", ["Hartford", "New Haven", "Stamford"]],
  ["indiana", "Indiana", ["Indianapolis", "Fort Wayne", "South Bend"]],
  ["tennessee", "Tennessee", ["Nashville", "Memphis", "Knoxville"]],
];

const read = (path) => readFileSync(resolve(root, path), "utf8");

test("all ten US state pages and the state directory are included in live responsive audits", () => {
  assert.deepEqual(STATE_LANDING_PAGES, [
    "/usa-quran-classes/states",
    ...states.map(([slug]) => `/locations/united-states/${slug}`),
  ]);
  for (const path of STATE_LANDING_PAGES) {
    assert.ok(PAGES.includes(path), `${path} is included in the viewport audit`);
  }
});

test("the ten states live under Locations → United States with their content", () => {
  assert.deepEqual(US_STATES.map((s) => s.slug), states.map(([slug]) => slug));
  const us = getLocation("united-states");
  for (const [slug, name, cities] of states) {
    const data = getUsState(slug);
    const place = usStatePlace(data);
    assert.equal(locationPath(us, place), `/locations/united-states/${slug}`);
    assert.deepEqual(locationFromCmsSlug(`locations-united-states-${slug}`), { country: us, city: place });
    assert.ok(!us.cities.some((city) => city.slug === slug), `${name} stays out of the city lists used by forms`);
    assert.equal(data.title, `Online Quran Classes in ${name} for Kids & Adults`);
    assert.equal(data.seoTitle, `Online Quran Classes in ${name} | OQC`);
    assert.ok(data.seoDescription.length >= 80 && data.seoDescription.length <= 160, name);
    const { sections, faq } = splitStateBody(cleanHtml(data.body));
    assert.equal(sections.length, 4, `${name} keeps courses, steps, cities and checklist`);
    assert.equal(faq.faqs.length, 5, `${name} has five FAQ entries`);
    for (const city of cities) assert.ok(data.body.includes(city), `${name} includes ${city}`);
    for (const link of ["/courses/noorani-qaida", "/courses/quran-nazara", "/courses/hifz-quran", "/pricing?currency=USD", "/locations/united-states"]) assert.ok(data.body.includes(`href="${link}"`), `${name} links ${link}`);
    // Not approved in the CMS → noindex; the published CMS decision is authoritative.
    assert.equal(locationIndexRecord(null, us, place).seo_noindex, true);
    assert.equal(locationIndexRecord({ seo_noindex: false }, us, place).seo_noindex, false);
    assert.ok(!existsSync(resolve(root, `public/${slug}-quran-classes/index.html`)), `old static ${name} file is gone`);
  }
  assert.equal(new Set(US_STATES.map((s) => s.body)).size, 10);
  assert.match(read("src/app/sitemap.js"), /US_STATES\.flatMap/);
});

test("old state URLs permanently redirect to the Locations URLs", async () => {
  const redirects = await nextConfig.redirects();
  for (const [slug] of states) {
    for (const source of [`/${slug}-quran-classes`, `/locations-united-states-${slug}`]) {
      const rule = redirects.find((r) => r.source === source);
      assert.equal(rule?.destination, `/locations/united-states/${slug}`, source);
      assert.equal(rule.permanent, true);
    }
  }
});

test("US state directory links to all ten pages and stays out of search (owner, 26 Dec 2026)", () => {
  const hub = read("public/usa-quran-classes/states/index.html");
  const hubDescription = hub.match(/<meta name="description" content="([^"]+)">/)?.[1] || "";
  assert.ok(hubDescription.length >= 80 && hubDescription.length <= 160, "state directory description is between 80 and 160 characters");
  assert.match(hub, /<meta name="robots" content="noindex,follow">/);
  assert.ok(hub.includes('"@type":"CollectionPage"'));
  assert.ok(hub.includes('"EducationalOrganization"'));
  assert.ok(hub.includes('data-hero-visual'));
  assert.match(hub, /class="hero directory-hero"/);
  assert.match(hub, /class="hero-photo directory-photo"/);
  assert.doesNotMatch(hub, /Online classes, not local branches/);
  assert.ok(hub.includes('width="1200" height="800"'));
  assert.match(hub, /<link rel="canonical" href="https:\/\/www\.onlinequrancollege\.com\/usa-quran-classes\/states">/);
  for (const [slug] of states) assert.ok(hub.includes(`href="/locations/united-states/${slug}"`));
  assert.ok(read("public/usa-quran-classes/index.html").includes('href="/usa-quran-classes/states"'));
  assert.ok(!read("src/app/sitemap.js").includes("`${SITE_URL}/usa-quran-classes/states`"));
  assert.ok(read("next.config.mjs").includes('source: "/usa-quran-classes/states"'));
});

test("priority commercial metadata descriptions stay within the snippet guardrail", () => {
  const pricing = read("src/app/(site)/pricing/page.jsx");
  const description = pricing.match(/description: "([^"]+)"/)?.[1] || "";
  assert.ok(description.length >= 100 && description.length <= 160, "pricing description is concise and complete");
});

// Owner, 25 Dec 2026: eight state pages are hidden from search until they have text of their own, so the home page
// sends its links to the US pages that search engines may show. The directory still lists all ten states.
test("homepage links to the US pages with their own local text and to the full state directory", () => {
  const home = read("src/app/(site)/page.jsx");
  assert.match(home, /\["#us-states", "US cities"\]/);
  assert.match(home, /id="us-states"/);
  for (const slug of ["new-york", "chicago", "houston", "dallas", "los-angeles", "maryland", "massachusetts"]) {
    assert.ok(home.includes(`"/locations/united-states/${slug}"`), `${slug} is linked from the homepage`);
  }
  assert.doesNotMatch(home, /locations\/united-states\/(?:north-carolina|minnesota|arizona|wisconsin|missouri|connecticut|indiana|tennessee)/);
  assert.match(home, /\["More US states", "\/usa-quran-classes\/states"\]/);
  assert.match(home, /browse all featured states/);
});

test("the eight near-duplicate state pages are hidden through the CMS and nothing else changes", () => {
  const sql = read("supabase/migrations/20261225140000_hide_near_duplicate_state_pages.sql");
  for (const slug of ["north-carolina", "minnesota", "arizona", "wisconsin", "missouri", "connecticut", "indiana", "tennessee"]) assert.ok(sql.includes(`locations-united-states-${slug}`), slug);
  assert.doesNotMatch(sql, /maryland'|massachusetts'|delete /i);
  assert.match(sql, /set seo_noindex = true/);
});

test("featured state directory keeps the light hero, the clocks and the reduced-motion guard", () => {
  const css = read("public/usa-state-pages/state-pages.css"), html = read("public/usa-quran-classes/states/index.html");
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(html, /\/images\/plates\/clock-usa-v1-1200\.webp/);
  assert.doesNotMatch(html, /<script(?! type="application\/ld\+json")/, "the directory needs no script");
});
