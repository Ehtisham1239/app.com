import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { PAGES, STATE_LANDING_PAGES } from "../scripts/responsive-audit.mjs";
import nextConfig from "../next.config.mjs";
import { getLocation, locationPath, locationFromCmsSlug } from "../src/lib/locations.js";
import { withPlaceGuide } from "../src/lib/place-guides/index.js";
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

test("all ten US state pages and the US trial page are included in live responsive audits", () => {
  assert.deepEqual(STATE_LANDING_PAGES, [
    "/usa-quran-classes",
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
    // Maryland and Massachusetts keep the text in us-states.js as their fallback, the other eight a guide (owner, 29 Dec 2026).
    const guide = withPlaceGuide(null, "united-states", slug), body = guide?.body_html ?? data.body;
    assert.equal(Boolean(guide), !data.body, `${name} has one text`);
    const description = guide?.seo_description ?? data.seoDescription;
    assert.ok(description.length >= 80 && description.length <= 160, name);
    const { sections, faq } = splitStateBody(cleanHtml(body));
    assert.ok(sections.length >= 3 && faq.faqs.length >= 3, `${name}: ${sections.length} sections, ${faq.faqs.length} questions`);
    for (const city of cities) if (data.body) assert.ok(body.includes(city), `${name} includes ${city}`);
    assert.ok(!existsSync(resolve(root, `public/${slug}-quran-classes/index.html`)), `old static ${name} file is gone`);
  }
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

// The list of states was a page of its own that nobody found. It is a section of the US page now (owner, 29 Dec 2026).
test("the old state directory leads to the list on the US page", async () => {
  const rule = (await nextConfig.redirects()).find((r) => r.source === "/usa-quran-classes/states");
  assert.deepEqual([rule?.destination, rule?.permanent], ["/locations/united-states#us-states", true]);
  assert.match(read("src/components/site/location-page.jsx"), /<section id="us-states"/);
  assert.equal(existsSync(resolve(root, "public/usa-quran-classes/states")), false);
  assert.ok(read("public/usa-quran-classes/index.html").includes('href="/locations/united-states#us-states"'));
});

test("priority commercial metadata descriptions stay within the snippet guardrail", () => {
  const pricing = read("src/app/(site)/pricing/page.jsx");
  const description = pricing.match(/description: "([^"]+)"/)?.[1] || "";
  assert.ok(description.length >= 100 && description.length <= 160, "pricing description is concise and complete");
});

test("the home page links to its list of US cities and states", () => {
  const home = read("src/app/(site)/page.jsx");
  assert.match(home, /\["#us-states", "US cities"\]/);
  assert.match(home, /id="us-states"/);
  assert.match(home, /US_LOCAL_PAGES\.map\(/);
});

// They were opened again on 29 Dec 2026, each with a guide of its own (tests/place-guides.test.mjs).
test("the migration of 25 Dec hid eight near-duplicate state pages and changed nothing else", () => {
  const sql = read("supabase/migrations/20261225140000_hide_near_duplicate_state_pages.sql");
  for (const slug of ["north-carolina", "minnesota", "arizona", "wisconsin", "missouri", "connecticut", "indiana", "tennessee"]) assert.ok(sql.includes(`locations-united-states-${slug}`), slug);
  assert.doesNotMatch(sql, /maryland'|massachusetts'|delete /i);
  assert.match(sql, /set seo_noindex = true/);
});
