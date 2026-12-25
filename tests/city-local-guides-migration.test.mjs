import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { cleanHtml } from "../src/lib/sanitize.js";
import { LOCATIONS, isLiveLocation, locationPath, locationTimeZone, getLocation } from "../src/lib/locations.js";
import { CITY_COORDINATES } from "../src/lib/city-coordinates.js";
import { sunsetMinutes } from "../src/lib/sunset.js";

const sql = readFileSync(new URL("../supabase/migrations/20261225150000_city_local_guides.sql", import.meta.url), "utf8");
const REWRITTEN = ["united-states-new-york", "united-states-chicago", "united-states-houston", "united-states-dallas", "united-states-los-angeles", "australia-sydney", "australia-melbourne", "australia-brisbane", "australia-adelaide"];
const OPENED = ["austria-vienna", "belgium-brussels", "belgium-antwerp", "sweden-stockholm", "ireland-dublin", "spain-barcelona"];
const placeholder = (name) => `<h2>Quran learning from home in ${name}</h2><p>Tell our coordinator your city and preferred local class time.</p>`;
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ");
const words = (html) => text(html).toLowerCase().match(/[a-z0-9’']+/g);

async function run(rows) {
  const db = new PGlite();
  await db.exec("create table public.pages (slug text not null, locale text default 'en', title text, excerpt text, template text, body_html text not null default '', show_in_footer boolean, sort_order int, status text default 'published', seo_title text, seo_description text, seo_focus_keyword text, seo_noindex boolean default false, canonical_url text, published_at timestamptz, unique (slug, locale))");
  for (const row of rows) await db.query("insert into public.pages (slug, body_html, seo_noindex, seo_title) values ($1, $2, $3, $4)", [row.slug, row.body, row.noindex, row.title ?? null]);
  await db.exec(sql);
  await db.exec(sql);
  return Object.fromEntries((await db.query("select * from public.pages")).rows.map((row) => [row.slug.replace("locations-", ""), row]));
}
const production = [
  ...REWRITTEN.map((slug) => ({ slug: `locations-${slug}`, body: "<h2>How Much Do Online Quran Classes Cost in the City?</h2>", noindex: false, title: "Staff title" })),
  ...OPENED.map((slug) => ({ slug: `locations-${slug}`, body: placeholder(slug), noindex: true })),
];
const guides = await run(production);
const all = [...REWRITTEN, ...OPENED, "australia-perth"];

test("sixteen city pages get a local guide; nine keep their titles and seven are opened with their own", () => {
  assert.deepEqual(Object.keys(guides).sort(), [...all].sort());
  for (const slug of REWRITTEN) assert.deepEqual([guides[slug].seo_title, guides[slug].seo_description, guides[slug].seo_noindex], ["Staff title", null, false], slug);
  for (const slug of [...OPENED, "australia-perth"]) {
    const { seo_noindex, seo_title, seo_description, status } = guides[slug];
    assert.equal(seo_noindex, false, slug);
    assert.equal(status, "published", slug);
    assert.ok(seo_title.length <= 60 && seo_description.length >= 120 && seo_description.length <= 155, `${slug} ${seo_title.length}/${seo_description.length}`);
  }
});

test("each guide is local: no shared passages, no repeated fees, no promise and no classroom", () => {
  const phrases = {};
  for (const slug of all) {
    const html = guides[slug].body_html, list = words(html);
    assert.ok(list.length >= 300 && list.length <= 460, `${slug} ${list.length} words`);
    assert.doesNotMatch(html, /[£$€]\s?\d|guarantee|\boffice\b|<h1|style=|eligible plan|How Much Do/i, slug);
    assert.match(text(html), /(?:no|not have a|have no) (?:classroom|centre)/, `${slug} says lessons are online only`);
    assert.match(html, /Ramadan|Eid/, `${slug} plans for Ramadan or Eid`);
    phrases[slug] = new Set(list.slice(5).map((_, i) => list.slice(i, i + 6).join(" ")));
  }
  for (const a of all) for (const b of all) if (a < b) {
    const shared = [...phrases[a]].filter((phrase) => phrases[b].has(phrase)).length / Math.min(phrases[a].size, phrases[b].size);
    assert.ok(shared < 0.08, `${a} and ${b} share ${(shared * 100).toFixed(0)}%`);
  }
});

test("spelling follows the reader and links stay inside live pages", () => {
  for (const slug of all) {
    const html = guides[slug].body_html;
    if (slug.startsWith("united-states")) assert.doesNotMatch(text(html), /\b(?:centre|memoris|practise|neighbour|programme|revise)/i, slug);
    else assert.doesNotMatch(text(html), /\b(?:center|memoriz|neighbor|program\b)/i, slug);
    for (const [, path] of html.matchAll(/href="(\/locations\/[^"]+)"/g)) {
      const [, , country, city] = path.split("/");
      const c = getLocation(country);
      assert.ok(c && isLiveLocation(c, city ? c.cities.find((x) => x.slug === city) : null), `${slug} -> ${path}`);
    }
    for (const [, path] of html.matchAll(/href="(\/[^"]+)"/g)) assert.match(path, /^\/(?:blog\/[a-z0-9-]+|courses(?:\/[a-z-]+)?|learn\/[a-z-]+|locations\/[a-z/-]+|pricing|teachers|free-trial|free-quran-learning-resources)$/, `${slug} -> ${path}`);
    assert.equal(cleanHtml(html).includes("<h2>"), true);
  }
});

// Every sunset the guides quote, checked against the calculation that also fills the table on the page.
test("quoted sunsets match the calculation to within five minutes", () => {
  const quotes = {
    "united-states/new-york": [["11-06", "5:45"], ["11-07", "4:45"], ["3-13", "6:00"], ["3-14", "7:00"]],
    "united-states/chicago": [["12-5", "4:20"], ["6-20", "8:30"], ["2-8", "5:15"], ["3-8", "5:50"]],
    "united-states/houston": [["12-1", "5:20"]],
    "united-states/dallas": [["12-1", "5:20"], ["7-1", "8:40"]],
    "united-states/los-angeles": [["2-8", "5:30"], ["3-8", "5:55"]],
    "australia/sydney": [["6-10", "4:50"], ["2-8", "7:55"], ["4-3", "6:50"], ["4-4", "5:45"]],
    "australia/melbourne": [["2-8", "8:25"], ["3-6", "7:50"], ["4-3", "7:10"], ["4-4", "6:10"]],
    "australia/brisbane": [["6-10", "5:00"], ["1-10", "6:45"], ["2-8", "6:40"]],
    "australia/adelaide": [["6-10", "5:10"], ["2-8", "8:15"], ["4-3", "7:10"], ["4-4", "6:05"]],
    "australia/perth": [["6-10", "5:20"], ["1-10", "7:25"], ["2-8", "7:15"], ["3-8", "6:45"]],
    "austria/vienna": [["12-12", "4:00"], ["6-21", "9:00"], ["3-27", "6:15"], ["3-28", "7:20"]],
    "belgium/brussels": [["12-12", "4:40"], ["6-21", "10:00"]],
    "belgium/antwerp": [["2-8", "5:45"], ["3-8", "6:35"], ["6-28", "10:00"]],
    "sweden/stockholm": [["12-15", "2:45"], ["3-1", "5:15"], ["3-5", "5:25"]],
    "ireland/dublin": [["12-12", "4:05"], ["1-15", "4:35"], ["3-27", "6:50"], ["3-28", "7:50"]],
    "spain/barcelona": [["12-10", "5:20"], ["6-21", "9:30"], ["2-8", "6:15"], ["3-8", "6:50"]],
  };
  for (const [city, list] of Object.entries(quotes)) {
    const [c, slug] = city.split("/"), country = getLocation(c);
    const html = text(guides[`${c}-${slug}`].body_html);
    for (const [date, clock] of list) {
      const [month, day] = date.split("-").map(Number), [h, m] = clock.split(":").map(Number);
      const actual = sunsetMinutes(CITY_COORDINATES[city], locationTimeZone(country, country.cities.find((x) => x.slug === slug)), 2027, month, day);
      assert.ok(Math.abs(actual - ((h + 12) * 60 + m)) <= 5, `${city} ${date} ${clock}: ${actual}`);
      assert.ok(html.includes(m ? `${clock}` : `${h} pm`), `${city} quotes ${clock}`);
    }
  }
});

test("text that staff have changed since is left alone, and only these cities are opened", async () => {
  const mine = await run([...REWRITTEN, ...OPENED].map((slug) => ({ slug: `locations-${slug}`, body: `<p>Staff copy ${slug}</p>`, noindex: true })));
  for (const slug of [...REWRITTEN, ...OPENED]) assert.deepEqual([mine[slug].body_html, mine[slug].seo_noindex], [`<p>Staff copy ${slug}</p>`, true]);
  const opened = [...sql.matchAll(/set seo_noindex = false[\s\S]*?where slug = 'locations-([a-z-]+)'/g)].map((m) => m[1]);
  assert.deepEqual(opened.sort(), [...OPENED, "australia-perth"].sort());
  assert.ok(LOCATIONS.length > 5 && locationPath(getLocation("austria"), getLocation("austria").cities[0]) === "/locations/austria/vienna");
});
