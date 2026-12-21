import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { stripHtml } from "../src/lib/format.js";

const sql = readFileSync(new URL("../supabase/migrations/20261221120000_female_teacher_and_quranic_arabic_guides.sql", import.meta.url), "utf8");
const ARTICLES = {
  "female-quran-teacher-online-for-women-and-girls": "female quran teacher online",
  "learn-quranic-arabic-online-beginners-guide": "learn quranic arabic online",
};
const ROUTES = ["/free-trial", "/courses/noorani-qaida", "/courses/quran-nazara", "/courses/arabic-language"];
const BLOG = ["prepare-child-first-online-quran-trial", "female-quran-teacher-online-usa", "online-quran-classes-for-girls-with-female-teachers-in-australia", "quran-translation-and-arabic-difference", "quranic-arabic-roadmap-first-year", "arabic-for-quran-readers"];

async function run() {
  const db = new PGlite();
  await db.exec(`create schema if not exists public; create table public.blog_posts (id uuid default gen_random_uuid(), slug text not null, locale text not null default 'en', title text not null, excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text not null default 'Learning', tags text[] not null default '{}', author_name text not null default 'OQC Editorial Team', reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text not null default '', published_at timestamptz)`);
  await db.exec(sql);
  return db;
}
const rows = async (db) => (await db.query("select * from public.blog_posts order by slug")).rows;

test("publishes two articles once, idempotently, under the organisation name", async () => {
  const db = await run();
  await db.exec(sql);
  const all = await rows(db);
  assert.equal(all.length, 2);
  for (const x of all) {
    assert.equal(ARTICLES[x.slug] !== undefined, true, x.slug);
    assert.equal(x.status, "published");
    assert.equal(x.locale, "en");
    assert.equal(x.author_name, "Online Quran College");
    assert.equal(x.seo_focus_keyword, ARTICLES[x.slug]);
    assert.ok(x.seo_title.length <= 60 && x.seo_title !== x.title, x.slug);
    assert.ok(x.seo_description.length >= 100 && x.seo_description.length <= 160, `${x.slug} ${x.seo_description.length}`);
    assert.ok(x.body_html.startsWith("<p><strong>Short answer:</strong>"));
    assert.ok(x.cover_url.startsWith("/images/learning/") && x.cover_alt.length > 20);
  }
});

test("articles link only to real routes, one trial link, state the 3-day trial, make no claims", async () => {
  for (const x of await rows(await run())) {
    const words = stripHtml(x.body_html).split(/\s+/).length;
    assert.ok(words > 350 && words < 1200, `${x.slug} ${words} words`);
    assert.equal((x.body_html.match(/href="\/free-trial"/g) || []).length, 1, x.slug);
    assert.match(x.body_html, /3-day free trial on an eligible plan/);
    for (const [, href] of x.body_html.matchAll(/href="([^"]+)"/g)) {
      assert.ok(ROUTES.includes(href) || (href.startsWith("/blog/") && BLOG.includes(href.slice(6))), `${x.slug}: ${href}`);
    }
    assert.ok(!/<!--|<script|<img|style=/i.test(x.body_html));
    assert.ok(!/\b(guarantee|guaranteed|100%|best in|certified|ijazah|fatwa|faster than they expect|local office|branch|[£$€]\s?\d)/i.test(x.body_html), x.slug);
  }
});
