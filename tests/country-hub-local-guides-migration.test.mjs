import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { cleanHtml } from "../src/lib/sanitize.js";
import { MARKET_GUIDES, familySources } from "../src/lib/market-guides.js";

const sql = readFileSync(new URL("../supabase/migrations/20261225100000_country_hub_local_guides.sql", import.meta.url), "utf8");
const page = readFileSync(new URL("../src/components/site/location-page.jsx", import.meta.url), "utf8");
const MARK = { "locations-united-states": "US learners", "locations-united-kingdom": "UK learners", "locations-canada": "Canadian learners", "locations-australia": "Australian learners" };
const words = (html) => html.replace(/<[^>]+>/g, " ").toLowerCase().match(/[a-z0-9’']+/g);

async function run(bodies) {
  const db = new PGlite();
  await db.exec(`create table public.pages (slug text unique not null, locale text, title text, excerpt text, template text, body_html text not null default '', show_in_footer boolean, sort_order int, status text, seo_title text, seo_description text, seo_focus_keyword text, seo_noindex boolean default false, canonical_url text, published_at timestamptz);
    create table public.teachers (slug text, languages text[]); insert into public.teachers values ('mirafzal-qasmi', array['Urdu English Arabic']);`);
  for (const [slug, body] of Object.entries(bodies)) await db.query("insert into public.pages (slug, seo_title, body_html) values ($1, 'kept', $2)", [slug, body]);
  await db.exec(sql);
  await db.exec(sql);
  return { db, rows: Object.fromEntries((await db.query("select * from public.pages")).rows.map((row) => [row.slug, row])) };
}
const old = Object.fromEntries(Object.entries(MARK).map(([slug, who]) => [slug, `<h2>More quick answers for ${who}</h2>`]));

test("the five country hubs get one short local guide each, the UAE for the first time", async () => {
  const { db, rows } = await run(old);
  assert.equal(Object.keys(rows).length, 5);
  assert.equal(rows["locations-united-arab-emirates"].status, "published");
  assert.equal(rows["locations-united-arab-emirates"].seo_noindex, false);
  for (const slug of Object.keys(MARK)) assert.equal(rows[slug].seo_title, "kept", "titles are not touched");
  const phrases = {};
  for (const [slug, { body_html: html }] of Object.entries(rows)) {
    const list = words(html);
    assert.ok(list.length > 400 && list.length < 720, `${slug} ${list.length} words`);
    assert.match(html, /8 February|February 8/, `${slug} Ramadan 2027`);
    assert.doesNotMatch(html, /[£$€]\s?\d|guarantee|\boffice\b|<h1|style=/i, slug);
    assert.equal(cleanHtml(html).includes("<h2>"), true);
    phrases[slug] = new Set(list.slice(3).map((_, i) => list.slice(i, i + 4).join(" ")));
  }
  const slugs = Object.keys(phrases);
  for (const a of slugs) for (const b of slugs) if (a < b) {
    const shared = [...phrases[a]].filter((phrase) => phrases[b].has(phrase)).length / Math.min(phrases[a].size, phrases[b].size);
    assert.ok(shared < 0.15, `${a} and ${b} share ${(shared * 100).toFixed(0)}% of their phrases`);
  }
  assert.deepEqual((await db.query("select languages from public.teachers")).rows[0].languages, ["Urdu", "English", "Arabic"]);
});

test("a hub that staff have rewritten since is left alone", async () => {
  const mine = Object.fromEntries(Object.keys(MARK).map((slug) => [slug, `<p>Staff copy ${slug}</p>`]));
  const { rows } = await run(mine);
  for (const [slug, body] of Object.entries(mine)) assert.equal(rows[slug].body_html, body);
});

test("the migration leaves indexing to the CMS", () => {
  assert.doesNotMatch(sql, /update public\.pages set[^;]*seo_noindex/);
});

test("hub pages show the guide openly and list only sources a family can use", () => {
  assert.match(page, /cms\?\.body_html && \(hub\s*\? <section aria-label=/);
  assert.match(page, /familySources\(guide\)\.map/);
  for (const [slug, guide] of Object.entries(MARKET_GUIDES)) {
    const shown = familySources(guide);
    assert.ok(shown.length > 0, slug);
    assert.ok(shown.every((source) => !/spam|marketing|advertis|endorse|licens|COPPA|CASL|Economic Register|privacy|testimonials/i.test(source.name)), slug);
  }
});
