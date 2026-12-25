import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";
import { ARTICLE_CATEGORIES } from "../src/lib/constants.js";
import { LOCATIONS } from "../src/lib/locations.js";
import { cleanHtml } from "../src/lib/sanitize.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const file = (path) => new URL(`../${path}`, import.meta.url);
const sql = readFileSync(file("supabase/migrations/20261225230000_article_rewrites.sql"), "utf8");
const [rewrites, others] = sql.split("-- Single sentences in the other articles");
const field = (block, name) => block.match(new RegExp(`${name} = \\$oqc\\$([\\s\\S]*?)\\$oqc\\$`))?.[1];
const ARTICLES = rewrites.split(/(?=update public\.blog_posts set title)/).slice(1).map((block) => ({
  slug: block.match(/where slug = '([a-z0-9-]+)'/)[1], md5: block.match(/md5\(body_html\) = '([0-9a-f]{32})'/)[1], block,
  ...Object.fromEntries(["title", "excerpt", "seo_title", "seo_description", "category", "body_html"].map((name) => [name, field(block, name)])),
}));
const md5 = (text) => createHash("md5").update(text).digest("hex");
const plain = (html) => html.replace(/<\/(?:p|li|td|th|h2|h3|tr)>/g, ". ").replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const words = (html) => plain(html).split(" ").filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
const known = new Set([...readFileSync(file("src/lib/article-resources.js"), "utf8").matchAll(/^ {2}"([a-z0-9-]+)": "/gm)].map((m) => m[1]));

// Profiles that are public (checked on 25 Dec 2026).
const TEACHERS = new Set(["ustadha-maryam", "mirafzal-qasmi", "aisha", "ustadha-fatima", "ustadha-khadija", "ustadha-sarah", "ustadha-zainab"]);

const table = `create table public.blog_posts (slug text primary key, title text not null default 'Old title', excerpt text, seo_title text default 'Old search title', seo_description text, category text, reading_minutes int, tags text[] default '{}', body_html text not null, deleted_at timestamptz);
  create table public.teachers (slug text primary key, bio text, qualifications text);`;

test("each article changes only while its text is the one that was read", async () => {
  const db = new PGlite();
  await db.exec(table);
  const [first, second] = ARTICLES;
  for (const { slug } of [first, second]) await db.query("insert into public.blog_posts (slug, body_html) values ($1, '<p>The text that was read.</p>')", [slug]);
  await db.exec(sql);
  const untouched = (await db.query("select * from public.blog_posts order by slug")).rows;
  assert.ok(untouched.every((row) => row.title === "Old title" && row.body_html === "<p>The text that was read.</p>"), "an article somebody has edited since is left alone");
  await db.exec(first.block.replace(first.md5, md5("<p>The text that was read.</p>")));
  const row = (await db.query("select * from public.blog_posts where slug = $1", [first.slug])).rows[0];
  assert.equal(row.body_html, first.body_html);
  assert.equal(row.title, first.title);
  assert.equal(row.category, first.category);
  assert.ok(row.reading_minutes >= 2 && row.reading_minutes <= 5);
});

test("the rewritten articles are short, different from each other and well formed", () => {
  assert.equal(ARTICLES.length, 55);
  assert.equal(new Set(ARTICLES.map((a) => a.slug)).size, 55);
  assert.equal(new Set(ARTICLES.map((a) => a.title)).size, 55);
  const seen = new Map();
  for (const { slug, title, excerpt, seo_title, seo_description, body_html } of ARTICLES) {
    const count = words(body_html);
    assert.ok(count >= 420 && count <= 850, `${slug}: ${count} words`);
    assert.ok(title.length <= 95 && excerpt.length <= 170, slug);
    assert.ok(!seo_title || seo_title.length <= 60, `${slug}: search title`);
    assert.ok(seo_description.length >= 100 && seo_description.length <= 160, `${slug}: ${seo_description.length} characters`);
    assert.equal(cleanHtml(body_html).replace(/<div class="article-table-scroll"[^>]*>|<\/div>| target="_blank" rel="noopener noreferrer"/g, ""), body_html, `${slug}: the sanitizer keeps every tag`);
    const text = plain(`${title}. ${excerpt} ${seo_description} ${body_html}`);
    assert.doesNotMatch(text, FORM_LETTER, slug);
    assert.doesNotMatch(text, /according to|manageable|AI-generated|100%|guaranteed/i, slug);
    for (const sentence of text.split(/(?<=[.!?:])\s+/)) {
      if (words(sentence) < 11) continue;
      assert.ok(!seen.has(sentence) || seen.get(sentence) === slug, `“${sentence}” is in ${slug} and in ${seen.get(sentence)}`);
      seen.set(sentence, slug);
    }
  }
});

test("links in the articles lead to pages that exist", () => {
  const places = new Set(["/locations", ...LOCATIONS.flatMap((c) => [`/locations/${c.slug}`, ...(c.cities || []).map((city) => `/locations/${c.slug}/${city.slug || city}`)])]);
  const incoming = new Map([...known].map((slug) => [slug, 0]));
  for (const { slug, body_html } of ARTICLES) {
    assert.ok(known.has(slug), slug);
    const hrefs = [...body_html.matchAll(/href="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
    const articles = new Set(hrefs.filter((h) => h.startsWith("/blog/")).map((h) => h.slice(6)));
    assert.ok(articles.size >= 1 && !articles.has(slug), `${slug}: links to other articles`);
    for (const target of articles) { assert.ok(known.has(target), `${slug} -> ${target}`); incoming.set(target, incoming.get(target) + 1); }
    for (const href of hrefs.filter((h) => !h.startsWith("/blog/"))) {
      const path = href.split(/[?#]/)[0];
      if (path.startsWith("/locations")) assert.ok(places.has(path), `${slug} -> ${href}`);
      else if (path.startsWith("/teachers/")) assert.ok(TEACHERS.has(path.slice(10)), `${slug} -> ${href}`);
      else if (path.startsWith("/")) assert.match(path, /^\/(?:courses(?:\/[a-z-]+)?|teachers(?:\/[a-z-]+)?|learn\/[a-z-]+|pricing|free-trial|contact|free-quran-learning-resources)$/, `${slug} -> ${href}`);
      else assert.match(href, /^https:\/\/(?:www\.australia\.com|www\.nsw\.gov\.au|www\.dpac\.tas\.gov\.au|www2\.gov\.bc\.ca|www\.alberta\.ca|www\.gov\.mb\.ca|www\.gov\.nt\.ca|www\.saskatchewan\.ca|nrc\.canada\.ca|journals\.sagepub\.com)\//, `${slug} -> ${href}`);
    }
  }
  assert.deepEqual(ARTICLES.filter(({ slug }) => !incoming.get(slug)).map(({ slug }) => slug), [], "every rewritten article is linked from another one");
});

test("the questions people search for keep an answer", () => {
  const questions = (slug) => articleQuestionAnswers(ARTICLES.find((a) => a.slug === slug).body_html, 20).map((q) => q.question);
  assert.ok(questions("online-quran-learning-for-adults-who-cannot-read-arabic").includes("Are there online Quran classes for complete beginners who cannot read Arabic?"));
  assert.ok(questions("how-adults-can-improve-their-quran-reading-with-an-online-teacher").includes("Can adults improve their Quran recitation online?"));
  assert.ok(questions("quran-lessons-australia-time-zones").includes("When does daylight saving start and end in Australia in 2027?"));
  assert.ok(questions("online-quran-lessons-usa-time-zones").includes("What is the best time for online Quran classes in the USA?"));
  assert.ok(questions("what-age-start-online-quran-classes").includes("Is 5 a good age to start learning the Quran?"));
});

test("the other articles lose the eligible-plan sentences and keep the rest", async () => {
  const pairs = [...others.matchAll(/^ {4}\(\d+, (?:null|\$oqc\$([a-z0-9-]+)\$oqc\$), \$oqc\$([\s\S]*?)\$oqc\$, \$oqc\$([\s\S]*?)\$oqc\$\)/gm)].map(([, slug, before, after]) => ({ slug, before, after }));
  assert.ok(pairs.length > 100);
  for (const { slug, after } of pairs) assert.doesNotMatch(plain(after), FORM_LETTER, slug || "every article");
  const db = new PGlite();
  await db.exec(table);
  await db.query("insert into public.blog_posts (slug, body_html, category) values ('qalqalah-letters', $1, 'Tajweed'), ('native-arabic-speaking-quran-teacher', '<p>Kept.</p>', 'First steps')", ['<p>Kept. Ask for a <a href="/free-trial">free trial</a> on an eligible plan (three days on eligible plans; the Weekend plan is excluded).</p>']);
  await db.query("insert into public.teachers values ('mirafzal-qasmi', 'Molana Mirafzal Qasmisahib', 'Alim  +Bs Islamic Studies '), ('other', 'Kept', 'Kept')");
  await db.exec(sql);
  const posts = Object.fromEntries((await db.query("select * from public.blog_posts")).rows.map((r) => [r.slug, r]));
  assert.equal(posts["qalqalah-letters"].body_html, '<p>Kept. Ask for a <a href="/free-trial">free trial</a> (three days, on every plan except the Weekend plan).</p>');
  assert.equal(posts["native-arabic-speaking-quran-teacher"].body_html, "<p>Kept.</p>");
  assert.equal(posts["native-arabic-speaking-quran-teacher"].category, "Teachers");
  assert.deepEqual([posts["qalqalah-letters"].tags, posts["native-arabic-speaking-quran-teacher"].tags], [["Tajweed"], ["Teachers"]]);
  const teachers = (await db.query("select * from public.teachers order by slug")).rows;
  assert.match(teachers[0].bio, /Molana Mirafzal Qasmi teaches/);
  assert.equal(teachers[1].bio, "Kept");
  await db.exec(sql);
  assert.deepEqual(Object.fromEntries((await db.query("select * from public.blog_posts")).rows.map((r) => [r.slug, r])), posts, "a second run changes nothing");
  const categories = new Set([...ARTICLES.map((a) => a.category), ...[...others.matchAll(/^ {2}\('[a-z0-9-]+', '([^']+)'\)/gm)].map((m) => m[1])]);
  assert.deepEqual([...categories].sort(), ARTICLE_CATEGORIES, "the editor offers the same eight");
  assert.ok(existsSync(file("docs/subsystems/site-voice.md")));
});
