import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { cleanHtml } from "../src/lib/sanitize.js";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";

const sql = readFileSync(new URL("../supabase/migrations/20261225090000_tajweed_reading_guides.sql", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../src/lib/image-manifest.json", import.meta.url), "utf8"));
const NEW = ["heavy-letters-in-arabic", "how-many-juz-in-the-quran", "ikhfa-letters", "noon-sakinah-and-tanween-rules", "qalqalah-letters", "quran-stop-signs"];
const ROUTES = ["/free-trial", "/pricing", "/teachers", "/courses", "/courses/tajweed", "/courses/noorani-qaida", "/courses/quran-nazara", "/courses/hifz-quran", "/courses/quran-translation", "/free-quran-learning-resources"];
const OLD_POSTS = ["makharij-explained-for-beginners", "tajweed-rules-for-beginners", "tajweed-practice-with-feedback", "ramadan-quran-plan-for-families", "returning-to-quran-study-adults", "online-quran-recitation-classes-with-personalised-feedback"];
const OLD = {
  "tajweed-rules-for-beginners": "<h2>1. Noon Sakinah and Tanween</h2><p>a</p>\n<h2>2. Meem Sakinah</h2><p>b</p>\n<h2>4. Ghunnah</h2><p>c</p>\n<h2>How to practise</h2><p>d</p>",
  "makharij-explained-for-beginners": '<h2>How to practise makharij</h2><p>For the next step, see <a href="/blog/tajweed-rules-for-beginners">Tajweed rules for beginners</a>.</p>',
  "common-tajweed-mistakes": "<p>Listen for the full, rounded sound only on these letters.</p><p>The same nasal sound appears in rules such as idgham and ikhfa.</p><p>with too much, it sounds like an extra vowel.</p>",
  "how-long-does-hifz-take-online": "<p>x</p><h2>What changes the pace</h2><ul></ul>",
  "ramadan-quran-plan-for-families": "<h2>Step 3: Move online lessons, do not stop them</h2>",
  "best-online-tajweed-classes-in-australia": '<p>Explore <a href="/blog/x"><u>y</u></a> when published.</p>',
  "how-adults-can-choose-the-right-online-tajweed-lessons": '<p>Explore <a href="https://www.onlinequrancollege.com/blog/online-quran-learning-for-adults-returning-after-a-long-break"><u>y</u></a> when published.</p>',
  "online-quran-reading-lessons-for-children-with-qualified-teachers": '<p>explore <a href="/blog/tajweed-practice-with-feedback"><u>online Quran recitation classes with personalised feedback</u></a> once published.</p>',
};

async function run(old = OLD, page = "<h2>What a Tajweed learning discussion should cover</h2>") {
  const db = new PGlite();
  await db.exec(`create table public.blog_posts (id uuid default gen_random_uuid(), slug text unique not null, locale text not null default 'en', title text not null default '', excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text, tags text[] not null default '{}', author_name text, reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text, published_at timestamptz);
    create table public.pages (slug text unique not null, title text, excerpt text, body_html text not null default '');`);
  for (const [slug, body] of Object.entries(old)) await db.query("insert into public.blog_posts (slug, body_html) values ($1, $2)", [slug, body]);
  await db.query("insert into public.pages (slug, title, body_html) values ('learning-tajweed', 'Learning Quran with Tajweed', $1)", [page]);
  await db.exec(sql);
  const post = async (slug) => (await db.query("select * from public.blog_posts where slug = $1", [slug])).rows[0];
  return { db, post, added: (await db.query("select * from public.blog_posts where slug = any($1) order by slug", [NEW])).rows };
}
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
const cells = (html) => [...html.matchAll(/<tr>(.*?)<\/tr>/gs)].map((row) => [...row[1].matchAll(/<td>(.*?)<\/td>/gs)].map((cell) => text(cell[1]).trim())).filter((row) => row.length);

test("publishes six reading guides once, with a chart cover that exists", async () => {
  const { db, added } = await run();
  await db.exec(sql);
  assert.equal(Number((await db.query("select count(*) n from public.blog_posts")).rows[0].n), NEW.length + Object.keys(OLD).length);
  assert.deepEqual(added.map((x) => x.slug), NEW);
  for (const x of added) {
    assert.equal(x.status, "published");
    assert.equal(x.author_name, "Online Quran College");
    assert.ok(x.seo_title.length <= 60 && x.seo_title !== x.title, x.slug);
    assert.ok(x.seo_description.length >= 100 && x.seo_description.length <= 160, x.slug);
    // The first charts were redrawn in colour the same day (20261225180000); their addresses lead to the new ones.
    const cover = manifest.find((image) => image.previous_urls?.includes(x.cover_url));
    assert.ok(cover && existsSync(new URL(`../public${cover.url}`, import.meta.url)), x.cover_url);
  }
});

test("each guide answers first, keeps Arabic marked up and ends with questions and one trial link", async () => {
  for (const { slug, body_html: html } of (await run()).added) {
    const words = text(html).split(" ").length;
    assert.ok(words > 900 && words < 1500, `${slug} ${words} words`);
    assert.match(html, /^<p><strong>/, slug);
    assert.doesNotMatch(html, /\[\[|\]\]|\{\{|<h1|<img|<script|style=/, slug);
    const clean = cleanHtml(html);
    assert.doesNotMatch(clean.replace(/<span lang="ar" dir="rtl">[^<]*<\/span>/g, ""), /[\u0600-\u06FF]/, `${slug}: Arabic outside a language span`);
    assert.ok(articleQuestionAnswers(clean).length >= 5, `${slug} questions`);
    assert.equal((html.match(/href="\/free-trial"/g) || []).length, 1, slug);
    assert.match(html, /3-day free trial<\/a> on an eligible plan/, slug);
    assert.match(html, /Weekend plan is excluded/, slug);
    assert.doesNotMatch(html, /\b(guarantee|100%|best in|certified|fatwa|local office|branch)\b|[£$€]\s?\d/i, slug);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) assert.ok(ROUTES.includes(href) || [...NEW, ...OLD_POSTS].includes(href.replace("/blog/", "")), `${slug}: ${href}`);
  }
});

test("the counts inside the guides agree with each other", async () => {
  const { added } = await run();
  const body = (slug) => added.find((x) => x.slug === slug).body_html;
  const number = (value) => Number(value.replace(/,/g, ""));
  const ikhfa = cells(body("ikhfa-letters")).filter((row) => row.length === 4);
  assert.equal(ikhfa.length, 15);
  assert.equal(ikhfa.reduce((sum, row) => sum + number(row[3]), 0), 5300);
  const rules = cells(body("noon-sakinah-and-tanween-rules")).filter((row) => row.length === 3 && /%$/.test(row[2]));
  const total = rules.reduce((sum, row) => sum + number(row[1]), 0);
  assert.equal(rules.length, 5);
  assert.equal(number(rules[0][1]), 5300);
  for (const row of rules) assert.equal(Math.round(number(row[1]) / total * 100), parseInt(row[2], 10), row[0]);
  const juz = cells(body("how-many-juz-in-the-quran")).filter((row) => row.length === 4);
  assert.deepEqual(juz.map((row) => Number(row[0])), Array.from({ length: 30 }, (_, i) => i + 1));
  const pages = juz.map((row) => Number(row[3]));
  assert.ok(pages.every((page, i) => i === 0 || (page - pages[i - 1] >= 19 && page - pages[i - 1] <= 21)));
});

test("older articles gain links, the Ramadan plan gets its 2027 dates and editor notes disappear", async () => {
  const { db, post } = await run();
  await db.exec(sql);
  const rules = (await post("tajweed-rules-for-beginners")).body_html;
  for (const slug of ["noon-sakinah-and-tanween-rules", "ikhfa-letters", "qalqalah-letters", "heavy-letters-in-arabic", "quran-stop-signs"]) assert.equal(rules.split(`href="/blog/${slug}"`).length, 2, slug);
  assert.match((await post("makharij-explained-for-beginners")).body_html, /heavy-letters-in-arabic.*qalqalah-letters/s);
  assert.match((await post("common-tajweed-mistakes")).body_html, /ikhfa-letters/);
  const hifz = await post("how-long-does-hifz-take-online");
  assert.equal(hifz.body_html.split("How long does it take to memorise the Quran at your pace?").length, 2);
  const ramadan = await post("ramadan-quran-plan-for-families");
  assert.match(ramadan.seo_title, /^Ramadan 2027/);
  assert.match(ramadan.body_html, /expected on Monday 8 February 2027/);
  assert.ok(articleQuestionAnswers(cleanHtml(ramadan.body_html)).length >= 4);
  for (const slug of Object.keys(OLD)) assert.doesNotMatch((await post(slug)).body_html, /(when|once) published/, slug);
  assert.match((await post("how-adults-can-choose-the-right-online-tajweed-lessons")).body_html, /href="\/blog\/returning-to-quran-study-adults"/);
  assert.match((await db.query("select title from public.pages")).rows[0].title, /^Online Tajweed classes/);
});

test("text that staff have rewritten since is left alone", async () => {
  const mine = Object.fromEntries(Object.keys(OLD).map((slug) => [slug, `<p>Staff copy for ${slug}</p>`]));
  const { db, post } = await run(mine, "<p>Staff copy</p>");
  for (const [slug, body] of Object.entries(mine)) assert.equal((await post(slug)).body_html, body);
  assert.equal((await db.query("select title from public.pages")).rows[0].title, "Learning Quran with Tajweed");
});
