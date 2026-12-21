import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const sql = readFileSync(new URL("../supabase/migrations/20261221140000_shorten_two_blog_titles.sql", import.meta.url), "utf8");
const A = ["online-quran-classes-for-reverts-finding-the-right-learning-support", "Online Quran Classes for Reverts: Finding the Right Learning Support in Australia"];
const B = ["online-quran-learning-for-adults-who-cannot-read-arabic", "Online Quran Learning for Adults Who Cannot Read Arabic: Beginner Guide"];

async function run(titles) {
  const db = new PGlite();
  await db.exec("create schema if not exists public; create table public.blog_posts (slug text not null, seo_title text)");
  for (const [slug, t] of titles) await db.query("insert into public.blog_posts values ($1, $2)", [slug, t]);
  await db.exec(sql);
  await db.exec(sql);
  return Object.fromEntries((await db.query("select slug, seo_title from public.blog_posts")).rows.map((r) => [r.slug, r.seo_title]));
}

test("shortens both search titles to 60 characters or fewer", async () => {
  const out = await run([A, B]);
  for (const [slug, t] of Object.entries(out)) assert.ok(t.length <= 60 && t.length > 20, `${slug}: ${t.length}`);
});

test("keeps a title that was edited in the CMS", async () => {
  const out = await run([[A[0], "Edited in the CMS"], B]);
  assert.equal(out[A[0]], "Edited in the CMS");
});
