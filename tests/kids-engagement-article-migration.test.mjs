import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { stripHtml } from "../src/lib/format.js";

const sql = readFileSync(new URL("../supabase/migrations/20261217060000_kids_engagement_article_and_distinct_titles.sql", import.meta.url), "utf8");
const SLUG = "how-to-keep-children-engaged-during-online-quran-lessons";
const EXISTING = ["how-to-choose-online-quran-class-timings-for-your-children", "prepare-child-first-online-quran-trial", "printable-weekly-quran-practice-planner", "how-can-parents-monitor-their-child-s-online-quran-learning-progress", "online-quran-lessons-for-siblings-individual-or-shared-classes"];
const RETITLED = {
  "online-quran-teacher-qualifications-child-safety-checks": ["Online Quran Teacher: Qualifications and Child Safety Checks", "Online Quran Teacher: Qualifications and Child Safety Checks", "Online Quran Teacher Qualifications: Safety Checklist"],
  "online-quran-classes-kids-uae-school-routine": ["Online Quran classes for kids in the UAE: a school-week plan", "Online Quran Classes for Kids in the UAE: A School-Week Plan", "Kids' Online Quran Classes in the UAE: Weekly Plan"],
  "printable-weekly-quran-practice-planner": ["Free printable weekly Quran practice planner for parents", "Free Printable Weekly Quran Practice Planner for Parents", "Quran Practice Planner: Free Weekly Printable"],
};

async function run({ edited = false } = {}) {
  const db = new PGlite();
  await db.exec(`create schema if not exists public; create table public.blog_posts (id uuid default gen_random_uuid(), slug text not null, locale text not null default 'en', title text not null, excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text not null default 'Learning', tags text[] not null default '{}', author_name text not null default 'OQC Editorial Team', reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text not null default '', published_at timestamptz)`);
  for (const [slug, [title, seo]] of Object.entries(RETITLED)) await db.query("insert into public.blog_posts (slug, title, seo_title, status) values ($1, $2, $3, 'published')", [slug, title, edited ? "Edited in the CMS" : seo]);
  await db.exec(sql);
  return db;
}
const one = async (db, slug) => (await db.query("select * from public.blog_posts where slug = $1", [slug])).rows;

test("publishes the kids engagement article once, under the organisation name", async () => {
  const db = await run();
  await db.exec(sql);
  const rows = await one(db, SLUG);
  assert.equal(rows.length, 1);
  const [x] = rows;
  assert.equal(x.status, "published");
  assert.equal(x.locale, "en");
  assert.equal(x.author_name, "Online Quran College");
  assert.equal(x.seo_focus_keyword, "online quran classes for kids");
  assert.ok(x.seo_title.length <= 60 && x.seo_title !== x.title);
  assert.ok(x.seo_description.length >= 100 && x.seo_description.length <= 160);
  assert.ok(x.body_html.startsWith("<p><strong>Short answer:</strong>"));
});

test("article links only to real routes, one trial link, states the 3-day trial, makes no claims", async () => {
  const [x] = await one(await run(), SLUG);
  const words = stripHtml(x.body_html).split(/\s+/).length;
  assert.ok(words > 400 && words < 1000, `${words} words`);
  assert.equal((x.body_html.match(/href="\/free-trial"/g) || []).length, 1);
  assert.match(x.body_html, /3-day free trial on an eligible plan/);
  for (const [, href] of x.body_html.matchAll(/href="([^"]+)"/g)) {
    if (["/free-trial", "/courses/noorani-qaida", "/learn/quran-for-kids"].includes(href)) continue;
    assert.ok(href.startsWith("/blog/") && EXISTING.includes(href.slice(6)), href);
  }
  assert.ok(!/<!--|<script|<img|style=/i.test(x.body_html));
  assert.ok(!/\b(guarantee|guaranteed|100%|best in|certified|ijazah|fatwa|[£$€]\s?\d)/i.test(x.body_html));
});

test("search titles of three articles no longer repeat their H1", async () => {
  const db = await run();
  for (const [slug, [title, , next]] of Object.entries(RETITLED)) {
    const [x] = await one(db, slug);
    assert.equal(x.seo_title, next);
    assert.notEqual(x.seo_title.toLowerCase(), title.toLowerCase());
    assert.ok(x.seo_title.length <= 60, slug);
  }
});

test("a title already changed in the CMS is kept", async () => {
  const db = await run({ edited: true });
  for (const slug of Object.keys(RETITLED)) assert.equal((await one(db, slug))[0].seo_title, "Edited in the CMS");
});
