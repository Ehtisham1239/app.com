import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { AUSTRALIA_REGION_PLACES, AUSTRALIA_REGIONS, australiaRegionPath } from "../src/lib/australia-regions.js";
import { CITY_COORDINATES } from "../src/lib/city-coordinates.js";
import { LOCATIONS, INDEXED_MARKETS, RESTORED_LOCATION_PATHS, getLocation, isLiveLocation, locationCmsSlug, locationFromCmsSlug, locationTimeZone } from "../src/lib/locations.js";
import { PLACE_GUIDES, guideHtml, withPlaceGuide } from "../src/lib/place-guides/index.js";
import { cleanHtml } from "../src/lib/sanitize.js";
import { sunsetMinutes } from "../src/lib/sunset.js";
import { US_STATES } from "../src/lib/us-states.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

// Owner, 29 Dec 2026 (written request in chat): every page of the site is open to search. A page can only stay open with a text
// that is true for its place alone, so a place without one belongs on the retired lists in src/lib/locations.js.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const guides = Object.entries(PLACE_GUIDES).map(([place, guide]) => ({ place, ...guide, html: guideHtml(guide.body) }));
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&");
const words = (html) => text(html).toLowerCase().match(/[a-z0-9’']+/g);
// Their text is in the CMS (migrations of 25 Dec 2026).
const IN_THE_CMS = ["united-states/new-york", "united-states/chicago", "united-states/houston", "united-states/dallas", "united-states/los-angeles", "united-states/maryland", "united-states/massachusetts",
  "australia/sydney", "australia/melbourne", "australia/brisbane", "australia/adelaide", "australia/perth", "austria/vienna", "belgium/brussels", "belgium/antwerp", "sweden/stockholm", "ireland/dublin", "spain/barcelona", ...INDEXED_MARKETS];
const EVERY_PLACE = [...INDEXED_MARKETS, ...RESTORED_LOCATION_PATHS, ...US_STATES.map(({ slug }) => `united-states/${slug}`), ...AUSTRALIA_REGION_PLACES.map(({ slug }) => `australia/${slug}`)];

test("every place page has a text of its own, in the code or in the CMS, and never in both", () => {
  assert.deepEqual([...Object.keys(PLACE_GUIDES), ...IN_THE_CMS].sort(), [...EVERY_PLACE].sort());
});

test("a guide stands in only while the CMS page has no text", () => {
  const empty = withPlaceGuide({ slug: "locations-finland", body_html: "", seo_title: null, seo_noindex: false }, "finland");
  assert.deepEqual([empty.seo_title, empty.seo_description, empty.place_intro, empty.seo_noindex], [PLACE_GUIDES.finland.title, PLACE_GUIDES.finland.description, PLACE_GUIDES.finland.intro, false]);
  assert.match(empty.body_html, /<h2>/);
  assert.equal(withPlaceGuide(null, "finland", "helsinki").seo_title, PLACE_GUIDES["finland/helsinki"].title);
  assert.equal(withPlaceGuide({ body_html: " ", seo_title: "Staff title" }, "finland").seo_title, "Staff title");
  const staff = { body_html: "<p>Written by staff.</p>" };
  assert.equal(withPlaceGuide(staff, "finland"), staff);
  assert.equal(withPlaceGuide(null, "canada"), null, "a market page has no guide here");
});

test("each guide has a title, a description and a length that fit, in plain words", () => {
  for (const field of ["title", "description", "intro"]) assert.equal(new Set(guides.map((guide) => guide[field])).size, guides.length, `every ${field} is different`);
  for (const { place, title, description, intro, html } of guides) {
    const all = `${title} ${description} ${intro} ${text(html)}`, count = words(html).length;
    assert.ok(title.length <= 60 && description.length >= 120 && description.length <= 155, `${place}: ${title.length} and ${description.length} characters`);
    assert.ok(count >= 280 && count <= 470, `${place}: ${count} words`);
    assert.doesNotMatch(all, FORM_LETTER, place);
    assert.doesNotMatch(all, /[£$€]\s?\d|guarantee|\boffice\b|licen[cs]/i, place);
    assert.match(all, /online/i, place);
    assert.match(all, /Ramadan|Eid/, place);
    if (place.startsWith("united-states/")) assert.doesNotMatch(all, /\b(?:centre|memoris\w*|practise\w*|neighbour\w*|programme)\b/i, place);
    else assert.doesNotMatch(all, /\b(?:memoriz\w*|neighbor\w*)\b/i, place);
  }
});

// 29 Dec 2026: 35 pages promised "Kids & Adults" in the title and spoke of only one of them, or of neither, on the first screen.
test("the first lines under the title keep its promise: Quran lessons, for children and for adults", () => {
  const missing = guides.filter(({ intro }) => ![/quran/i, /\b(?:child|children|kids)\b/i, /\b(?:adults?|parents?|students?)\b/i].every((word) => word.test(intro)));
  assert.deepEqual(missing.filter(({ title }) => title.includes("Kids & Adults")).map(({ place }) => place), []);
});

test("no two guides share their sentences", () => {
  const phrases = new Map(guides.map(({ place, html }) => { const list = words(html); return [place, new Set(list.slice(5).map((_, i) => list.slice(i, i + 6).join(" ")))]; }));
  for (const [a, one] of phrases) for (const [b, other] of phrases) if (a < b) {
    const shared = [...one].filter((phrase) => other.has(phrase)).length / Math.min(one.size, other.size);
    assert.ok(shared < 0.08, `${a} and ${b} share ${(shared * 100).toFixed(0)}%`);
  }
});

test("links in the guides lead to pages, and the sanitizer keeps the text as it is", () => {
  const articles = new Set([...read("src/lib/article-resources.js").matchAll(/^ {2}"([a-z0-9-]+)": "/gm)].map((m) => m[1]));
  for (const { place, html } of guides) {
    const paths = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
    assert.ok(paths.length >= 2, `${place}: ${paths.length} links`);
    for (const path of paths) {
      if (path.startsWith("/blog/")) assert.ok(articles.has(path.slice(6).split("#")[0]), `${place} -> ${path}`);
      else if (path.startsWith("/locations/")) assert.ok(EVERY_PLACE.includes(path.slice(11).split("#")[0]), `${place} -> ${path}`);
      else if (path.startsWith("/")) assert.match(path, /^\/(?:courses(?:\/[a-z-]+)?|learn\/[a-z-]+|locations|pricing|teachers|free-trial|contact|glossary|quran-study|ramadan-2027(?:\/[a-z-]+)?|free-quran-learning-resources)(?:#[a-z-]+)?$/, `${place} -> ${path}`);
      else assert.match(path, /^https:\/\//, `${place} -> ${path}`);
    }
    assert.equal(cleanHtml(html).replace(/<div class="article-table-scroll"[^>]*>|<\/div>| target="_blank" rel="noopener noreferrer"/g, ""), html, place);
  }
});

test("the small Markdown of the guides becomes clean HTML", () => {
  assert.equal(guideHtml("## One & two\n\nText with **weight**, [a link](/pricing) and {سلام}.\n\n- first\n- second"),
    '<h2>One &amp; two</h2>\n<p>Text with <strong>weight</strong>, <a href="/pricing">a link</a> and <span lang="ar" dir="rtl" class="arabic">سلام</span>.</p>\n<ul><li>first</li><li>second</li></ul>');
  // The first line of a table is its head; the row of dashes of ordinary Markdown is not used.
  assert.equal(guideHtml("| A | B |\n| 1 | 2 |"), '<table><thead><tr><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody><tr><td>1</td><td>2</td></tr></tbody></table>');
  assert.ok(guides.every(({ html }) => !html.includes("---")));
});

// Quoted sunsets against the calculation that also fills the table on the page.
test("sunsets quoted in the guides match the calculation to within five minutes", () => {
  const quotes = {
    "australia/states/tasmania": [["3-8", "7:45"]], "australia/states/australian-capital-territory": [["4-3", "6:55"], ["4-4", "5:55"], ["6-12", "5"]],
    "canada/toronto": [["3-13", "6:20"], ["3-14", "7:20"], ["12-5", "4:40"]], "canada/ottawa": [["12-8", "4:20"], ["6-21", "8:55"]], "canada/montreal": [["12-8", "4:10"], ["6-21", "8:45"]],
    "canada/calgary": [["12-15", "5:30"]], "canada/vancouver": [["12-12", "5:15"]],
    "finland/helsinki": [["12-14", "3:10"]], "ireland/cork": [["12-12", "4:25"]], "netherlands/rotterdam": [["12-14", "4:30"]], "russia/moscow": [["12-14", "3:55"], ["6-21", "9:20"]],
    "switzerland/geneva": [["12-10", "4:50"], ["6-21", "9:30"]], "turkey/istanbul": [["12-8", "5:35"]],
    "united-kingdom/glasgow": [["12-8", "3:45"]],
  };
  for (const [place, list] of Object.entries(quotes)) {
    const [slug, ...rest] = place.split("/"), country = getLocation(slug), city = [...country.cities, ...AUSTRALIA_REGION_PLACES].find((c) => c.slug === rest.join("/"));
    for (const [date, clock] of list) {
      const [month, day] = date.split("-").map(Number), [h, m = 0] = clock.split(":").map(Number);
      const actual = sunsetMinutes(CITY_COORDINATES[place], locationTimeZone(country, city), 2027, month, day);
      assert.ok(Math.abs(actual - ((h + 12) * 60 + m)) <= 5, `${place} ${date} ${clock}: ${Math.floor(actual / 60) - 12}:${String(actual % 60).padStart(2, "0")}`);
      assert.ok(text(guideHtml(PLACE_GUIDES[place].body)).includes(m ? clock : `${h} pm`), `${place} quotes ${clock}`);
    }
  }
});

test("Tasmania, the ACT and the NT have a page; a state is answered by the page of its capital", async () => {
  const redirects = new Map((await (await import("../next.config.mjs")).default.redirects()).map((rule) => [rule.source, rule]));
  assert.deepEqual(AUSTRALIA_REGION_PLACES.map(({ name }) => name).sort(), ["Australian Capital Territory", "Northern Territory", "Tasmania"]);
  for (const region of AUSTRALIA_REGIONS) {
    const old = `/locations/australia/states/${region.slug}`, city = getLocation("australia").cities.find((c) => c.slug === region.citySlug);
    if (region.citySlug) {
      assert.ok(isLiveLocation(getLocation("australia"), city), region.slug);
      assert.deepEqual([redirects.get(old)?.destination, redirects.get(old)?.permanent], [`/locations/australia/${region.citySlug}`, true]);
    } else assert.equal(redirects.has(old), false, old);
    assert.equal(australiaRegionPath(region), region.citySlug ? `/locations/australia/${region.citySlug}` : old);
  }
  const tasmania = AUSTRALIA_REGION_PLACES.find(({ name }) => name === "Tasmania");
  assert.equal(locationCmsSlug(getLocation("australia"), tasmania), "locations-australia-states-tasmania");
  assert.equal(locationFromCmsSlug("locations-australia-states-tasmania").city, tasmania);
});

test("the migration opens exactly these pages and takes away only the near-identical state texts", async () => {
  const sql = read("supabase/migrations/20261229190000_open_every_place_page.sql"), [open, states] = sql.split("-- Eight state pages");
  const named = (part) => [...part.matchAll(/'(locations-[a-z-]+)'/g)].map((m) => m[1]).sort();
  const cms = Object.keys(PLACE_GUIDES).filter((place) => !place.startsWith("australia/states/")).map((place) => `locations-${place.replace("/", "-")}`).sort();
  assert.deepEqual(named(open), cms);
  assert.deepEqual(named(states), cms.filter((slug) => slug.startsWith("locations-united-states-")));
  const db = new PGlite();
  await db.exec("create table public.pages (slug text primary key, title text, status text default 'published', seo_noindex boolean, body_html text not null default '', excerpt text, seo_title text, seo_description text)");
  const others = LOCATIONS.flatMap((country) => [null, ...country.cities].map((city) => locationCmsSlug(country, city))).filter((slug) => !cms.includes(slug));
  const old = "<h2>Why Do Families Choose Online Quran Classes in Arizona?</h2>";
  for (const slug of [...cms, ...others]) await db.query("insert into public.pages (slug, title, seo_noindex, body_html, excerpt, seo_title, seo_description) values ($1, 'Title', true, $2, 'Old', 'Search title', 'Old')", [slug, slug === "locations-united-states-indiana" ? "<p>Rewritten by staff.</p>" : named(states).includes(slug) ? old : ""]);
  await db.exec(sql);
  await db.exec(sql);
  const rows = (await db.query("select * from public.pages")).rows;
  assert.deepEqual(rows.filter((row) => !row.seo_noindex).map((row) => row.slug).sort(), cms);
  assert.ok(rows.every((row) => row.title === "Title" && row.seo_title === "Search title" && row.status === "published"));
  for (const row of rows) {
    const emptied = named(states).includes(row.slug) && row.slug !== "locations-united-states-indiana";
    assert.deepEqual([row.excerpt, row.seo_description], emptied ? ["", null] : ["Old", "Old"], row.slug);
    if (emptied) assert.equal(row.body_html, "", row.slug);
  }
  assert.equal(rows.find((row) => row.slug === "locations-united-states-indiana").body_html, "<p>Rewritten by staff.</p>");
});
