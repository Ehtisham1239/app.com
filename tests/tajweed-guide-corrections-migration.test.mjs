import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { tajweed } from "../src/lib/tajweed.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const guides = read("supabase/migrations/20261225090000_tajweed_reading_guides.sql");
const sql = read("supabase/migrations/20261225180000_tajweed_guide_corrections.sql");
const manifest = JSON.parse(read("src/lib/image-manifest.json"));

async function run({ staff = false } = {}) {
  const db = new PGlite();
  await db.exec(`create table public.blog_posts (id uuid default gen_random_uuid(), slug text unique not null, locale text not null default 'en', title text not null default '', excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text, tags text[] not null default '{}', author_name text, reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text, published_at timestamptz);
    create table public.pages (slug text unique not null, title text, excerpt text, body_html text not null default '');`);
  await db.exec(guides);
  const add = (slug, body, cover) => db.query("insert into public.blog_posts (slug, body_html, cover_url, cover_alt, status) values ($1, $2, $3, 'old', 'published')", [slug, body, cover]);
  await add("tajweed-rules-for-beginners", "<p>a Tanween (ً ٍ ٌ) is pronounced</p><p>as in مِنْ قَبْلِ and أَنتُمْ.</p>", "https://x.supabase.co/media/guide-tajweed-r2-1200.webp");
  await add("common-tajweed-mistakes", "<p>Listen for the full sound only on these letters, and practise the word pairs.</p>", "/images/learning/blog-feedback-practice-r2-1200.webp");
  await add("ramadan-quran-plan-for-families", "<p>x</p>", staff ? "/media/uploads/our-own-photo.webp" : "/images/learning/noorani-qaida-child-r2-1200.webp");
  if (staff) await db.exec("update public.blog_posts set body_html = '<p>Staff copy</p>'");
  await db.exec(sql);
  const once = (await db.query("select slug, body_html, cover_url, cover_alt from public.blog_posts order by slug")).rows;
  await db.exec(sql);
  const post = Object.fromEntries((await db.query("select slug, body_html, cover_url, cover_alt from public.blog_posts order by slug")).rows.map((row) => [row.slug, row]));
  return { once, post };
}
const cells = (html) => [...html.matchAll(/<tr>(.*?)<\/tr>/gs)].map((row) => [...row[1].matchAll(/<td>(.*?)<\/td>/gs)].map((cell) => cell[1].replace(/<[^>]+>/g, "").trim())).filter((row) => row.length);
const number = (value) => Number(value.replace(/,/g, ""));

test("each correction lands once and a second run changes nothing", async () => {
  const { once, post } = await run();
  assert.deepEqual(once, Object.values(post));
  const edits = [...sql.matchAll(/\('([a-z-]+)',\s*\$l\$(.*?)\$l\$,\s*\$l\$(.*?)\$l\$\)/gs)];
  assert.equal(edits.length, 17);
  for (const [, slug, before, after] of edits) {
    assert.equal(post[slug].body_html.split(after).length, 2, `${slug}: ${after.slice(0, 60)}`);
    if (!after.includes(before)) assert.ok(!post[slug].body_html.includes(before), `${slug}: ${before.slice(0, 60)}`);
  }
});

test("the counts agree with each other after the corrections", async () => {
  const { post } = await run();
  const ikhfa = cells(post["ikhfa-letters"].body_html).filter((row) => row.length === 4);
  assert.equal(ikhfa.reduce((sum, row) => sum + number(row[3]), 0), 5301);
  assert.match(post["ikhfa-letters"].body_html, /That is 5,301 places/);
  const rules = cells(post["noon-sakinah-and-tanween-rules"].body_html).filter((row) => row.length === 3 && /%$/.test(row[2]));
  assert.deepEqual(rules.map((row) => number(row[1])), [5301, 3933, 3134, 1035, 562]);
  const total = rules.reduce((sum, row) => sum + number(row[1]), 0);
  for (const row of rules) assert.equal(Math.round(number(row[1]) / total * 100), parseInt(row[2], 10), row[0]);
  const ends = post["qalqalah-letters"].body_html.match(/ending \((\d+) ayahs\), followed by ba \((\d+)\), qaf \((\d+)\), ṭa \((\d+)\) and jim \((\d+)\)/).slice(1).map(Number);
  assert.equal(ends.reduce((sum, n) => sum + n, 0), 421);
  assert.match(post["qalqalah-letters"].body_html, /On stopping, 421 of them/);
});

test("the corrected examples show the rule they stand for", async () => {
  const { post } = await run();
  assert.equal(tajweed("مِن قَبْلِ", "noon")[1].rule, "nasal");
  assert.match(post["tajweed-rules-for-beginners"].body_html, /as in مِن قَبْلِ and/);
  const tilt = post["heavy-letters-in-arabic"].body_html.match(/<span lang="ar" dir="rtl">([^<]*)<\/span> \(11:41\)/)[1];
  assert.equal(tajweed(tilt, "heavy").find((part) => part.text.includes("ر")).rule, "light");
});

test("the new covers exist and carry the description of the picture; an editor's own cover stays", async () => {
  const covers = [...sql.matchAll(/\('([a-z-]+)', '([a-z0-9-]+\.webp)',\s*'([^']+)',\s*\$l\$(.*?)\$l\$\)/gs)];
  assert.equal(covers.length, 12);
  for (const [, slug, , url, alt] of covers) {
    // A chart that was redrawn later keeps its old address as an alias (makharij, 28 Dec 2026).
    const cover = manifest.find((image) => image.url === url || image.previous_urls?.includes(url));
    assert.ok(cover && (cover.url !== url || cover.alt === alt), slug);
    assert.ok(existsSync(new URL(`../public${url}`, import.meta.url)), url);
  }
  assert.equal((await run()).post["tajweed-rules-for-beginners"].cover_url, "/images/plates/chart-five-rules-v1-1200.webp");
  const { post } = await run({ staff: true });
  assert.equal(post["ramadan-quran-plan-for-families"].cover_url, "/media/uploads/our-own-photo.webp");
  for (const { body_html: body } of Object.values(post)) assert.equal(body, "<p>Staff copy</p>");
});
