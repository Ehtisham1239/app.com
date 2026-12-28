// 28 Dec 2026 (owner, written request in chat: as strong as possible for the most traffic, and live). Articles and country pages that speak
// of Ramadan lead to the Ramadan pages, and "how long does it take to read the Quran" has a page of its own.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";
import { ARTICLE_CATEGORIES } from "../src/lib/constants.js";
import { cleanHtml } from "../src/lib/sanitize.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261228220000_ramadan_and_reading_time.sql");
const manifest = JSON.parse(read("src/lib/image-manifest.json"));
const migrations = readdirSync(new URL("../supabase/migrations/", import.meta.url)).map((file) => read(`supabase/migrations/${file}`)).join("\n");
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const [ARTICLES, PAGES] = sql.split("do $m$").slice(1).map((block) => [...block.matchAll(/\('([a-z0-9-]+)',\s*\$l\$([\s\S]*?)\$l\$,\s*\$l\$([\s\S]*?)\$l\$\)/g)].map(([, slug, old, next]) => ({ slug, old, next })));
const SLUG = "how-long-does-it-take-to-read-the-quran";
const bodies = (edits) => { const out = {}; for (const { slug, old } of edits) out[slug] = `${out[slug] ?? ""}${old}\n`; return out; };

async function run({ ours = false } = {}) {
  const db = new PGlite();
  await db.exec(`create table public.blog_posts (slug text unique not null, locale text not null default 'en', title text not null default '', excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text, tags text[] not null default '{}', author_name text, reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text, published_at timestamptz);
create table public.pages (slug text unique not null, locale text not null default 'en', body_html text not null default '');`);
  for (const [table, edits] of [["blog_posts", ARTICLES], ["pages", PAGES]]) for (const [slug, body] of Object.entries(bodies(edits))) await db.query(`insert into public.${table} (slug, body_html) values ($1, $2)`, [slug, ours ? "Written by the owner" : body]);
  if (ours) await db.query("insert into public.blog_posts (slug, body_html, status) values ($1, 'Ours', 'published')", [SLUG]);
  await db.exec(sql); const all = async () => JSON.stringify([(await db.query("select slug, body_html, status, title from public.blog_posts order by slug")).rows, (await db.query("select * from public.pages order by slug")).rows]);
  const once = await all(); await db.exec(sql); assert.equal(await all(), once, "a second run changes nothing");
  const rows = async (t) => Object.fromEntries((await db.query(`select * from public.${t}`)).rows.map((r) => [r.slug, r])); return { posts: await rows("blog_posts"), pages: await rows("pages") };
}

test("what speaks of Ramadan leads to the Ramadan pages of its country", async () => {
  const { posts, pages } = await run();
  assert.equal(ARTICLES.length, 18); assert.equal(PAGES.length, 24);
  for (const { slug, next } of [...ARTICLES, ...PAGES]) { assert.ok((posts[slug] ?? pages[slug]).body_html.includes(next), slug); assert.doesNotMatch(text(next), FORM_LETTER, slug); }
  for (const { slug } of PAGES.filter((e) => e.slug.startsWith("locations-"))) {
    const html = pages[slug].body_html, want = slug.includes("united-states") ? "/ramadan-2027/united-states" : slug.includes("australia") ? "/ramadan-2027/australia" : "/ramadan-2027";
    assert.ok(html.includes(`href="${want}"`), `${slug} leads to ${want}`);
  }
  // Eid on the Australian pages: 10 March is more likely by the rule of the Fatwa Council, so none names 9 March alone.
  for (const slug of ["locations-australia", "locations-australia-perth", "locations-australia-adelaide"]) { assert.match(text(pages[slug].body_html), /10 March/, slug); assert.doesNotMatch(text(pages[slug].body_html), /around (?:Tuesday )?9 March/, slug); }
});

test("texts that somebody has changed since stay as they are", async () => {
  const { posts, pages } = await run({ ours: true });
  for (const { slug } of ARTICLES) assert.equal(posts[slug].body_html, "Written by the owner"); for (const { slug } of PAGES) assert.equal(pages[slug].body_html, "Written by the owner");
  assert.equal(posts[SLUG].body_html, "Ours");
});

test("the reading-time article answers first and its sums are right", async () => {
  const x = (await run()).posts[SLUG], html = x.body_html, cover = manifest.find((image) => image.url === x.cover_url);
  assert.equal(x.status, "published"); assert.ok(cover && existsSync(new URL(`../public${cover.url}`, import.meta.url))); assert.equal(x.cover_alt, cover.alt); assert.ok(ARTICLE_CATEGORIES.includes(x.category));
  assert.match(html, /^<p><strong>About 20 hours, if you read aloud at two minutes a page\.<\/strong>/); assert.ok(text(html).split(" ").length <= 1000); assert.doesNotMatch(text(html), FORM_LETTER);
  assert.ok(x.seo_title.length <= 60 && x.seo_description.length >= 110 && x.seo_description.length <= 160); assert.ok(articleQuestionAnswers(cleanHtml(html)).length >= 5);
  for (const [minutes, hours] of [[1, 10], [2, 20], [3, 30], [5, 50]]) { assert.equal(Math.round((604 * minutes) / 60), hours); assert.match(html, new RegExp(`<tr><td>${minutes} minutes? a page, [^<]+</td><td>${hours} hours</td>`)); }
  const times = Math.floor(77428 / 333); assert.equal(times, 232); assert.ok(html.includes(`Multiply your minutes by ${times}.`));
  for (const [minutes, hours] of [...html.matchAll(/<tr><td>(\d+) minutes<\/td><td>([\d½]+) hours<\/td>/g)].map((m) => [Number(m[1]), Number(m[2].replace("½", ".5"))])) assert.ok(Math.abs((minutes * times) / 60 - hours) <= 0.26, `${minutes} minutes`);
  for (const [share, days] of [[15, 81], [30, 41], [60, 21]]) assert.equal(Math.ceil((604 * 2) / share), days);
  assert.match(html, /href="https:\/\/sunnah\.com\/abudawud:1394"/); assert.match(html, /every plan except the Weekend plan/); assert.match(read("src/lib/article-resources.js"), new RegExp(`"${SLUG}": "`));
  for (const [, slug] of html.matchAll(/href="\/blog\/([a-z0-9-]+)"/g)) assert.ok(migrations.includes(`'${slug}'`), slug);
});
