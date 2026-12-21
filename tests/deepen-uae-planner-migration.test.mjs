import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const sql = readFileSync(new URL("../supabase/migrations/20261221200000_deepen_uae_and_planner_posts.sql", import.meta.url), "utf8");
const POSTS = {
  "online-hifz-classes-uae-routine": ["<h2>Tracking progress</h2>", "Revision in a UAE school week"],
  "printable-weekly-quran-practice-planner": ["<h2>Keep it positive</h2>", "Reviewing the week with the teacher"],
  "online-quran-lessons-uae-families": ["<h2>A short checklist before the trial</h2>", "Questions to ask when comparing options"],
};
const BLOG = ["sabaq-sabqi-manzil-explained", "hifz-revision-with-school", "is-my-child-ready-for-hifz", "online-hifz-classes-how-it-works", "how-long-does-hifz-take-online", "parent-teacher-quran-progress-review", "how-to-keep-children-engaged-during-online-quran-lessons", "online-quran-classes-kids-uae-school-routine", "online-tajweed-classes-adults-uae", "online-hifz-classes-uae-routine"];

async function run(bodyFor) {
  const db = new PGlite();
  await db.exec("create schema if not exists public; create table public.blog_posts (slug text, locale text, body_html text)");
  for (const [slug, [marker]] of Object.entries(POSTS)) await db.query("insert into public.blog_posts values ($1,'en',$2)", [slug, bodyFor(marker)]);
  await db.exec(sql);
  await db.exec(sql);
  return (await db.query("select slug, body_html from public.blog_posts")).rows;
}

test("adds each section once and keeps the surrounding content", async () => {
  for (const r of await run((m) => `<p>a</p>${m}<p>z</p>`)) {
    const [marker, added] = POSTS[r.slug];
    assert.equal(r.body_html.split(added).length - 1, 1, r.slug);
    assert.equal(r.body_html.split(marker).length - 1, 1, r.slug);
    assert.ok(r.body_html.startsWith("<p>a</p>") && r.body_html.endsWith("<p>z</p>"));
  }
});

test("bodies without the marker are untouched", async () => {
  for (const r of await run(() => "<p>edited</p>")) assert.equal(r.body_html, "<p>edited</p>");
});

test("links only to real blog pages and makes no claims", async () => {
  for (const r of await run((m) => m)) {
    for (const [, href] of r.body_html.matchAll(/href="([^"]+)"/g)) assert.ok(href.startsWith("/blog/") && BLOG.includes(href.slice(6)), href);
    assert.ok(!/\b(guarantee|guaranteed|100%|best in|certified|local office|branch|[£$€]\s?\d)/i.test(r.body_html), r.slug);
  }
});
