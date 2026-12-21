import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const sql = readFileSync(new URL("../supabase/migrations/20261221090000_makharij_chart_section.sql", import.meta.url), "utf8");
const SLUG = "makharij-explained-for-beginners";
const ANCHOR = "<h2>Letters beginners often confuse</h2>";

async function run(body) {
  const db = new PGlite();
  await db.exec(`create schema if not exists public; create table public.blog_posts (slug text not null, locale text not null default 'en', body_html text not null default '')`);
  await db.query("insert into public.blog_posts (slug, body_html) values ($1, $2)", [SLUG, body]);
  await db.exec(sql);
  await db.exec(sql);
  return (await db.query("select body_html from public.blog_posts where slug = $1", [SLUG])).rows[0].body_html;
}

test("adds the 17-point chart once, before the confusing-letters section", async () => {
  const out = await run(`<p>intro</p>${ANCHOR}<p>rest</p>`);
  assert.equal(out.split("Makharij chart: all 17 points").length - 1, 1);
  assert.ok(out.indexOf("Makharij chart") < out.indexOf(ANCHOR));
  assert.match(out, /<p>intro<\/p>/);
  assert.match(out, /<p>rest<\/p>/);
});

test("chart numbers 17 points and covers all 29 letters groups", async () => {
  const out = await run(ANCHOR);
  const nums = [...out.matchAll(/<td>(\d+)\. /g)].map((m) => Number(m[1]));
  assert.deepEqual(nums.filter((n) => n >= 2), Array.from({ length: 16 }, (_, i) => i + 2));
  assert.match(out, /<td>1\. The empty space/);
  for (const letters of ["ء ه", "ع ح", "غ خ", "ق", "ك", "ج ش ي", "ض", "ل", "ن", "ر", "ط د ت", "ظ ذ ث", "ص س ز", "ف", "ب م و"]) assert.ok(out.includes(`<td>${letters}</td>`), letters);
  assert.ok(!/<script|style=|<img/i.test(out));
});

test("leaves an edited article without the anchor untouched", async () => {
  assert.equal(await run("<p>edited in the CMS</p>"), "<p>edited in the CMS</p>");
});
