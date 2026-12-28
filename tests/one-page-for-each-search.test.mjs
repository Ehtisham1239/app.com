// 28 Dec 2026 (owner, written request in chat: fix what holds the site back, internal links included). Google showed articles about
// single countries for "online Quran classes for adults"; the page for adults did not carry those words. One main page for each search:
// the learning guides carry the words as their heading, and the articles lead back to them.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";
import { ARTICLE_CATEGORIES } from "../src/lib/constants.js";
import { courseHeading } from "../src/lib/course-heading.js";
import { guideFacts, lowestFee } from "../src/lib/key-facts.js";
import { LEARNING_GUIDES } from "../src/lib/learning-guides.js";
import { linkSources } from "../src/lib/source-links.js";
import { cleanHtml } from "../src/lib/sanitize.js";
import { SEARCH_INTENTS } from "../src/lib/search-intent.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261228190000_one_page_for_each_search.sql");
const manifest = JSON.parse(read("src/lib/image-manifest.json"));
const migrations = readdirSync(new URL("../supabase/migrations/", import.meta.url)).map((file) => read(`supabase/migrations/${file}`)).join("\n");
const CMS_ONLY = new Set(["online-quran-classes-uk-school-schedule"]); // published in the panel
const NEW = ["most-common-words-in-the-quran", "quran-classes-near-me"];
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const words = (html) => text(html).split(" ").length;

const blocks = sql.split("do $m$").slice(1).map((block) => [...block.matchAll(/\('([a-z0-9-]+)',\s*\$l\$([\s\S]*?)\$l\$,\s*\$l\$([\s\S]*?)\$l\$\)/g)].map(([, slug, old, next]) => ({ slug, old, next })));
const [PAGE_EDITS, ARTICLE_EDITS] = blocks;
const TITLES = Object.fromEntries([...sql.matchAll(/update public\.pages set title = '((?:[^']|'')+)'[\s\S]*?where slug = '([a-z-]+)' and locale = 'en' and title = '((?:[^']|'')+)'/g)].map(([, title, slug, was]) => [slug, { title, was }]));

const together = (edits) => { const out = {}; for (const { slug, old } of edits) if (!edits.some((e) => e.slug === slug && e.old !== old && e.old.includes(old)) && !(out[slug] ?? "").includes(old)) out[slug] = `${out[slug] ?? ""}${old}\n`; return out; };

async function run({ edited = false } = {}) {
  const db = new PGlite();
  await db.exec(`create table public.blog_posts (id uuid default gen_random_uuid(), slug text unique not null, locale text not null default 'en', title text not null default '', excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text, tags text[] not null default '{}', author_name text, reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text, published_at timestamptz);
create table public.pages (slug text unique not null, locale text not null default 'en', title text not null default '', excerpt text not null default '', body_html text not null default '', seo_title text, seo_description text);
create table public.courses (slug text unique not null, seo_title text, seo_description text, description_html text not null default '');`);
  for (const [slug, body] of Object.entries(together(ARTICLE_EDITS))) await db.query("insert into public.blog_posts (slug, body_html, seo_title) values ($1, $2, $3)", [slug, edited ? "Written by the owner" : body, slug === "how-many-surahs-in-the-quran" ? "How Many Surahs in the Quran? Verses, Longest, Shortest" : null]);
  const pages = together(PAGE_EDITS); for (const slug of Object.keys(TITLES)) pages[slug] ??= "";
  for (const [slug, body] of Object.entries(pages)) await db.query("insert into public.pages (slug, title, body_html) values ($1, $2, $3)", [slug, edited ? "Ours" : TITLES[slug]?.was ?? slug, edited ? "Ours" : body]);
  await db.query("insert into public.courses (slug, seo_title, description_html) values ('quran-nazara', $1, $2)", [edited ? "Ours" : "Online Quran Reading with Tajweed | Nazara Classes", "<h3>Do I need to finish Noorani Qaida before starting Nazara?</h3>"]);
  await db.exec(sql);
  const all = async () => ({ posts: (await db.query("select slug, title, excerpt, body_html, cover_url, cover_alt, category, tags, status, seo_title, seo_description from public.blog_posts order by slug")).rows, pages: (await db.query("select * from public.pages order by slug")).rows, courses: (await db.query("select * from public.courses")).rows });
  const once = await all(); await db.exec(sql); assert.deepEqual(await all(), once, "a second run changes nothing");
  return { posts: Object.fromEntries(once.posts.map((r) => [r.slug, r])), pages: Object.fromEntries(once.pages.map((r) => [r.slug, r])), course: once.courses[0] };
}

test("each learning guide carries the words people search for, in the CMS and in the links to it", async () => {
  const { pages } = await run();
  const main = { "/learn/quran-for-adults": /^Online Quran classes for adults$/, "/learn/quran-for-kids": /^Online Quran classes for kids$/, "/learn/quran-for-reverts": /^Quran classes for reverts and new Muslims$/, "/learn/female-quran-teacher": /^Online Quran classes with a female teacher$/ };
  for (const guide of LEARNING_GUIDES) {
    if (main[guide.path]) assert.match(guide.title, main[guide.path]);
    if (TITLES[guide.slug]) assert.equal(pages[guide.slug].title, guide.title, `${guide.slug}: the CMS and the link say the same`);
    // The box under the heading says something new instead of the heading once more.
    assert.notEqual(SEARCH_INTENTS[guide.path].heading.toLowerCase(), guide.title.toLowerCase(), guide.path);
  }
  const { seo_title, seo_description, excerpt } = pages["learning-quran-for-adults"];
  assert.match(seo_title, /^Online Quran Classes for Adults/); assert.ok(seo_title.length <= 54); assert.match(seo_description, /online Quran classes for adults/); assert.ok(seo_description.length <= 160); assert.doesNotMatch(excerpt, FORM_LETTER);
  assert.match(read("src/lib/article-resources.js"), /"Online Quran classes for adults: where you begin", "\/learn\/quran-for-adults"/);
  assert.match(read("src/lib/article-resources.js"), /"Online Quran classes for kids: a guide for parents", "\/learn\/quran-for-kids"/);
});

test("the articles for adults and for children lead to their main page", async () => {
  const { posts } = await run();
  const to = (path) => ARTICLE_EDITS.filter(({ slug, next }) => next.includes(`href="${path}"`) && posts[slug].body_html.includes(next)).map(({ slug }) => slug);
  assert.ok(to("/learn/quran-for-adults").length >= 14, String(to("/learn/quran-for-adults").length));
  assert.ok(to("/learn/quran-for-kids").length >= 10, String(to("/learn/quran-for-kids").length));
  assert.ok(to("/blog/quran-classes-near-me").length >= 4); assert.ok(to("/blog/most-common-words-in-the-quran").length >= 4);
  // The links are not one phrase copied fifty times.
  const said = ARTICLE_EDITS.flatMap(({ next }) => [...next.matchAll(/href="\/learn\/quran-for-(?:adults|kids)">([^<]+)</g)].map(([, label]) => label.toLowerCase()));
  assert.ok(new Set(said).size >= 10, String(new Set(said).size));
  for (const { slug, old, next } of ARTICLE_EDITS) { assert.doesNotMatch(text(next), FORM_LETTER, slug); assert.ok(!posts[slug].body_html.includes(old) || next.includes(old), slug); }
});

test("a text the owner has rewritten stays as it is", async () => {
  const { posts, pages, course } = await run({ edited: true });
  for (const { slug } of ARTICLE_EDITS) assert.equal(posts[slug].body_html, "Written by the owner");
  for (const row of Object.values(pages)) { assert.equal(row.title, "Ours"); assert.equal(row.body_html, "Ours"); }
  assert.equal(course.seo_title, "Ours");
});

test("two articles are added with a picture, search texts and answers", async () => {
  const { posts } = await run();
  assert.deepEqual(Object.keys(posts).filter((slug) => posts[slug].status === "published").sort(), NEW);
  for (const x of NEW.map((slug) => posts[slug])) {
    const html = x.body_html, cover = manifest.find((image) => image.url === x.cover_url);
    assert.ok(cover && existsSync(new URL(`../public${cover.url}`, import.meta.url)), x.cover_url); assert.equal(x.cover_alt, cover.alt);
    assert.ok(ARTICLE_CATEGORIES.includes(x.category) && x.tags.length <= 3); assert.ok(x.seo_title.length <= 60 && x.seo_description.length >= 100 && x.seo_description.length <= 160, x.slug);
    assert.match(html, /^<p><strong>/); assert.ok(words(html) <= 1000, `${x.slug}: ${words(html)}`); assert.doesNotMatch(text(html), FORM_LETTER);
    assert.doesNotMatch(html, /\[\[|\{\{|undefined|<h1|<img|<script|style=/); assert.ok(articleQuestionAnswers(cleanHtml(html)).length >= 4, x.slug);
    assert.doesNotMatch(html, /\b(guarantee|100%|best in|certified|fatwa|local office)\b|[£$€]\s?\d/i); assert.match(html, /every plan except the Weekend plan/);
    assert.match(read("src/lib/article-resources.js"), new RegExp(`"${x.slug}": "`));
    for (const [, slug] of html.matchAll(/href="\/blog\/([a-z0-9-]+)"/g)) assert.ok(migrations.includes(`'${slug}'`) || CMS_ONLY.has(slug), `${x.slug}: ${slug}`);
  }
  assert.match(posts["quran-classes-near-me"].body_html, /We teach online only and have no class near anybody/, "a college without rooms says so first");
  assert.match(posts["quran-classes-near-me"].body_html, /We have no branches in any country/);
});

test("the vocabulary list adds up and its Arabic is marked and sourced", async () => {
  const html = (await run()).posts["most-common-words-in-the-quran"].body_html, clean = cleanHtml(html);
  const rows = [...html.matchAll(/<tr><td><span lang="ar" dir="rtl">([^<]+)<\/span> \((\d+:\d+)\)<\/td><td><strong>([^<]+)<\/strong>, ([^<]+)<\/td><td>([\d,]+)<\/td><\/tr>/g)].map(([, arabic, ref, name, meaning, n]) => ({ arabic, ref, name, meaning, n: Number(n.replace(/,/g, "")) }));
  assert.equal(rows.length, 40); assert.equal(new Set(rows.map((r) => r.name)).size, 40);
  // Counted by dictionary form in the Quranic Arabic Corpus; with its 3,277 pronouns the forty make a third of 77,429 words.
  assert.equal(rows.reduce((sum, r) => sum + r.n, 0), 23217); assert.ok(Math.abs((23217 + 3277) / 77429 - 1 / 3) < 0.01);
  const count = Object.fromEntries(rows.map((r) => [r.name, r.n])); assert.deepEqual([count.min, count.Allah, count.qala, count.kana, count.rabb, count.kitab], [3226, 2699, 1618, 1358, 975, 260]);
  for (const list of [rows.slice(0, 20), rows.slice(20, 32), rows.slice(32)]) assert.deepEqual(list.map((r) => r.n), list.map((r) => r.n).sort((a, b) => b - a), "each table begins with the most frequent word");
  assert.doesNotMatch(clean.replace(/<span lang="ar" dir="rtl">[^<]*<\/span>/g, ""), /[\u0600-\u06FF]/, "Arabic outside a language span");
  const linked = linkSources(clean); for (const { ref } of rows) assert.ok(linked.includes(`https://quran.com/${ref.replace(":", "/")}"`), ref);
  assert.match(html, /corpus\.quran\.com\/lemmas\.jsp/);
});

test("every page leads to the main page for each kind of learner", () => {
  const footer = read("src/components/site/footer.jsx");
  for (const path of ["/learn/quran-for-kids", "/learn/quran-for-adults", "/learn/quran-for-reverts", "/learn/female-quran-teacher"]) assert.ok(footer.includes(`href: "${path}"`), path);
  assert.match(footer, /<FooterColumn title="Who we teach" items=\{LEARNERS\} \/>/);
  const home = read("src/app/(site)/page.jsx"); assert.match(home, />Online Quran classes for adults<\/Link>/); assert.match(home, />Online Quran classes for kids<\/Link>/);
});

test("the reading course answers to the name of its old address", async () => {
  const { course } = await run();
  assert.match(courseHeading({ slug: "quran-nazara", title: "Quran Reading with Tajweed (Nazara)" }), /recitation/); assert.match(course.seo_title, /Recitation Course/); assert.ok(course.seo_title.length <= 60);
  assert.equal(course.description_html.split("Is this a Quran recitation course?").length, 2);
  assert.match(read("next.config.mjs"), /quran-recitation/);
});

test("the guides show who they are for, the lessons, the lowest published fee and the trial", () => {
  const plans = [{ billing_period: "monthly", classes_per_week: 3, duration_min: 30, prices: [{ currency: "USD", amount_minor: 4000 }] }, { billing_period: "monthly", classes_per_week: 2, duration_min: 30, prices: [{ currency: "USD", amount_minor: 3000 }] }, { billing_period: "one_off", classes_per_week: 1, duration_min: 30, prices: [{ currency: "USD", amount_minor: 100 }] }];
  assert.equal(lowestFee(plans), "From US$30 a month for 2 lessons a week"); assert.equal(lowestFee([]), null); assert.equal(lowestFee([{ billing_period: "monthly", classes_per_week: 2, prices: [{ currency: "GBP", amount_minor: 2000 }] }]), null, "no fee is made up from another currency");
  assert.deepEqual(guideFacts("quran-for-adults", plans).map(([term]) => term), ["Made for", "Lessons", "Fees", "Free trial"]);
  assert.deepEqual(guideFacts("quran-for-kids", []).map(([term]) => term), ["Made for", "Lessons", "Free trial"]);
  // Tajweed and Islamic studies are taught on other plans, so the lowest fee is not theirs to quote.
  assert.deepEqual(guideFacts("tajweed", plans), []); assert.deepEqual(guideFacts("islamic-studies-for-kids", plans), []);
  assert.match(read("src/components/site/learning-guide-page.jsx"), /<KeyFacts facts=\{guideFacts\(guide\.topic, plans\)\}/);
});
