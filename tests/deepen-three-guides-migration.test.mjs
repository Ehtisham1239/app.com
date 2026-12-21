import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { stripHtml } from "../src/lib/format.js";

const sql = readFileSync(new URL("../supabase/migrations/20261221180000_deepen_three_guides.sql", import.meta.url), "utf8");
const POSTS = {
  "learn-quranic-arabic-online-beginners-guide": ["<h2>Common questions</h2>", "A simple first month"],
  "importance-of-reciting-quran-with-tajweed": ["<h2>Turn a correction into a small practice task</h2>", "What Tajweed looks like in a real lesson"],
  "online-hifz-classes-how-it-works": ["<h2>Signs the plan is working</h2>", "An example week"],
};
const BLOG = ["noorani-qaida-or-quran-reading", "tajweed-rules-for-beginners", "makharij-explained-for-beginners", "common-tajweed-mistakes", "is-my-child-ready-for-hifz", "hifz-revision-with-school", "how-long-does-hifz-take-online"];

async function run(bodyFor) {
  const db = new PGlite();
  await db.exec("create schema if not exists public; create table public.blog_posts (slug text, locale text, body_html text)");
  for (const [slug, [marker]] of Object.entries(POSTS)) await db.query("insert into public.blog_posts values ($1,'en',$2)", [slug, bodyFor(slug, marker)]);
  await db.exec(sql);
  await db.exec(sql);
  return (await db.query("select slug, body_html from public.blog_posts")).rows;
}

test("adds the sections once, keeping the original content", async () => {
  for (const r of await run((s, m) => `<p>intro</p>${m}<p>tail</p>`)) {
    const [marker, added] = POSTS[r.slug];
    assert.equal(r.body_html.split(added).length - 1, 1, r.slug);
    assert.equal(r.body_html.split(marker).length - 1, 1, r.slug);
    assert.ok(r.body_html.startsWith("<p>intro</p>") && r.body_html.endsWith("<p>tail</p>"));
    assert.ok(stripHtml(r.body_html).split(/\s+/).length > 150);
  }
});

test("leaves bodies without the marker untouched", async () => {
  for (const r of await run(() => "<p>CMS edited</p>")) assert.equal(r.body_html, "<p>CMS edited</p>");
});

test("new text links only to real pages and makes no claims", async () => {
  for (const r of await run((s, m) => m)) {
    for (const [, href] of r.body_html.matchAll(/href="([^"]+)"/g)) assert.ok(href.startsWith("/blog/") && BLOG.includes(href.slice(6)), href);
    assert.ok(!/<!--|<script|<img|style=/i.test(r.body_html));
    assert.ok(!/\b(guarantee|guaranteed|100%|best in|certified|ijazah|fatwa|local office|branch|[£$€]\s?\d)/i.test(r.body_html), r.slug);
  }
});
