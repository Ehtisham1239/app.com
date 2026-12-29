import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { linkSources, verseUrl, hadithUrl } from "../src/lib/source-links.js";
import { guideReading } from "../src/lib/guide-reading.js";
import { LEARNING_GUIDES } from "../src/lib/learning-guides.js";
import { authorPath, blogPosting } from "../src/lib/blog-seo.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";
import { US_LOCAL_PAGES, US_STATES } from "../src/lib/us-states.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261226120000_search_fixes.sql");

test("a verse or hadith named in an article links to its source once; a lesson time never does", () => {
  const html = linkSources('<p><span lang="ar" dir="rtl">ٱلْفَلَقِ</span> (113:1) and again (113:1), al-Fatihah 1:5, Qur’an 73:4 and Surah Ar-Rahman 55:26–27. Sahih al-Bukhari 5027.</p>');
  assert.deepEqual([...html.matchAll(/<a href="([^"]+)" class="source-link"[^>]*>([^<]+)<\/a>/g)].map(([, href, words]) => [href, words]), [
    ["https://quran.com/113/1", "113:1"], ["https://quran.com/1/5", "1:5"], ["https://quran.com/73/4", "73:4"], ["https://quran.com/55/26-27", "55:26–27"], ["https://sunnah.com/bukhari:5027", "Sahih al-Bukhari 5027"],
  ]);
  assert.match(html, /rel="noopener noreferrer"/);
  for (const plain of ["<p>Lessons at 4:30 or (4:30 pm), and 7:30 on Monday.</p>", "<p>From 5:00 to (5:30 p.m.)</p>", "<p>(2:287) and (115:1) do not exist, and (0:4) neither.</p>", '<p><a href="/x">Qur’an 2:152</a></p>', "<h2>Al-Falaq (113:1)</h2>"]) assert.equal(linkSources(plain), plain);
  const linked = '<p>Sahih al-Bukhari 4937, <a href="https://sunnah.com/bukhari:4937">sunnah.com</a></p>';
  assert.equal(linkSources(linked), linked, "an editor's own link to the source is enough");
  assert.equal(verseUrl(114, 6), "https://quran.com/114/6"); assert.equal(verseUrl(114, 7), null); assert.equal(verseUrl(94, 6, 5), null);
  assert.equal(hadithUrl("Sunan Abi Dawud", "4001"), "https://sunnah.com/abudawud:4001"); assert.equal(hadithUrl("Riyad as-Salihin", "1"), null);
});

test("the ayah counts behind the links add up to the Hafs text", () => {
  const counts = read("src/lib/source-links.js").match(/const AYAHS = \[([\d,]+)\]/)[1].split(",").map(Number);
  assert.equal(counts.length, 114); assert.equal(counts.reduce((a, b) => a + b), 6236);
});

test("every learning guide leads on to published articles", () => {
  const dir = new URL("../supabase/migrations/", import.meta.url);
  const migrations = readdirSync(dir).map((file) => readFileSync(new URL(file, dir), "utf8")).join("\n");
  const CMS_ONLY = new Set(["noorani-qaida-home-practice-checklist", "family-quran-learning-weekly-routine", "makharij-explained-for-beginners", "common-tajweed-mistakes"]); // written in the panel, checked live
  for (const { topic } of LEARNING_GUIDES) {
    const links = guideReading(topic);
    assert.ok(links.length >= 4, topic);
    assert.equal(new Set(links.map((link) => link.href)).size, links.length, topic);
    for (const { href } of links) { const slug = href.replace("/blog/", ""); assert.ok(migrations.includes(`'${slug}'`) || CMS_ONLY.has(slug), `${topic}: ${href}`); }
  }
  // The articles Google had not indexed on 26 December 2026 that belong to a guide are reachable from one.
  const all = LEARNING_GUIDES.flatMap(({ topic }) => guideReading(topic).map((link) => link.href));
  for (const slug of ["what-age-start-online-quran-classes", "how-to-choose-an-online-tajweed-teacher-for-your-child", "online-quran-classes-for-teenagers-in-australia", "how-to-choose-an-online-quran-teacher-as-an-adult-learner", "online-quran-reading-lessons-for-adults-choosing-a-teacher", "how-adults-can-choose-the-right-online-tajweed-lessons", "female-quran-teachers-for-online-reading-and-tajweed-lessons", "online-quran-classes-for-reverts-finding-the-right-learning-support", "online-tafseer-classes-what-you-learn", "what-to-look-for-in-one-to-one-online-tajweed-lessons", "online-quran-recitation-classes-with-personalised-feedback"]) assert.ok(all.includes(`/blog/${slug}`), slug);
  assert.match(read("src/components/site/learning-guide-page.jsx"), /modified=\{page\.updated_at\}/);
});

test("a named writer has a page that lists the articles and claims nothing else", () => {
  assert.equal(authorPath("Qari Bilal"), "/authors/qari-bilal"); assert.equal(authorPath("OQC Editorial Team"), "/about"); assert.equal(authorPath(""), "/about");
  const { author } = blogPosting({ slug: "a", title: "A", author_name: "Qari Bilal" }, { siteUrl: "https://college.test", visual: { src: "/a.webp" }, html: "<p>a</p>", description: "a" });
  assert.equal(author.url, "https://college.test/authors/qari-bilal");
  const page = read("src/app/(site)/authors/[slug]/page.jsx");
  assert.match(page, /"@type": "ProfilePage"/);
  assert.doesNotMatch(page, /hasCredential|alumniOf|knowsAbout|aggregateRating/, "no credentials without the college's own facts");
  // A role appears only from the owner's own statement in src/lib/author-profiles.js (CEO, 26 Dec 2026).
  assert.match(page, /jobTitle: person\.profile\.jobTitle/);
  assert.match(read("src/lib/author-profiles.js"), /"qari-bilal": \{ fullName: "Qari Muhammad Bilal", jobTitle: "CEO of Online Quran College" \}/);
  assert.match(read("src/lib/author-profiles.js"), /CEO, in chat on 26 Dec 2026/);
  assert.match(read("src/app/sitemap.js"), /\/authors\//);
});

test("every sitemap entry of a fixed page carries a date", () => {
  const sitemap = read("src/app/sitemap.js");
  assert.match(sitemap, /lastModified: newest\(STATIC_PAGES_REVIEWED, shown\[path\]\)/);
  assert.match(sitemap, /trial-video`, lastModified/);
});

// All fifteen have a text of their own since 29 Dec 2026 (tests/place-guides.test.mjs), so none is left out.
test("the home page and the US page list every US city and state page once", () => {
  const paths = US_LOCAL_PAGES.map(([, path]) => path);
  assert.deepEqual([...paths].sort(), [...["new-york", "chicago", "houston", "dallas", "los-angeles"], ...US_STATES.map(({ slug }) => slug)].map((slug) => `/locations/united-states/${slug}`).sort());
  for (const file of ["src/components/site/location-page.jsx", "src/app/(site)/page.jsx"]) {
    assert.match(read(file), /US_LOCAL_PAGES\.map\(/, file);
    assert.ok(read(file).includes('"/usa-quran-classes"'), file);
  }
});

test("the reviews page shows the reviews, and the trial page shows three beside the form", () => {
  const reviews = read("src/app/(site)/reviews/page.jsx"), trial = read("src/app/(site)/free-trial/page.jsx");
  assert.match(reviews, /<Testimonials items=\{reviews\} \/>/); assert.match(trial, /<Testimonials items=\{fullReviews\(reviews\)\} swipe \/>/);
  for (const page of [reviews, trial]) assert.doesNotMatch(page, /"@type": "(?:Review|AggregateRating)"/, "no rating markup for reviews on our own site");
});

test("the text changes run once, only where the old words still stand", async () => {
  const before = (table, column, slug) => sql.match(new RegExp(`update public\\.${table} set ${column} = [\\s\\S]*?where slug = '${slug}' and ${column} = (?:'([^']+)'|\\$oqc\\$([\\s\\S]*?)\\$oqc\\$)`));
  const WRITER = "<p>Articles show the name of their writer, <strong>Qari Bilal</strong>, and are published by Online Quran College, which is responsible for them. We will name individual teachers as authors or reviewers only when their qualifications are verified and they have agreed to be named.</p>";
  const SOURCES = "<li>Quran references are given with the Surah and Ayah number, and hadith references with the collection and number, and are checked against those sources before publishing. Where scholars differ on a ruling, we say so.</li>";
  const run = async (edited) => {
    const db = new PGlite();
    await db.exec("create table public.pages (slug text primary key, title text, excerpt text, body_html text not null default ''); create table public.blog_posts (slug text primary key, seo_title text); create table public.courses (slug text primary key, seo_title text, seo_description text, description_html text not null default '');");
    for (const slug of ["locations-united-states", "locations-united-kingdom", "locations-united-arab-emirates"]) await db.query("insert into public.pages (slug, title) values ($1, $2)", [slug, edited ? "Ours" : before("pages", "title", slug)[1]]);
    for (const slug of ["about", "learning-quran-for-kids"]) await db.query("insert into public.pages (slug, excerpt) values ($1, $2)", [slug, edited ? "Ours" : before("pages", "excerpt", slug)[2]]);
    await db.query("insert into public.pages (slug, body_html) values ('editorial-standards', $1)", [edited ? "<p>Ours</p>" : `<p><em>Last updated: 25 December 2026</em></p>${WRITER}<ul>${SOURCES}</ul>`]);
    await db.query("insert into public.blog_posts values ('online-quran-lesson-setup-accessibility', $1)", [edited ? "Ours" : "Online Quran Lesson Setup: An Accessibility Guide | OQC"]);
    await db.query("insert into public.courses values ('hifz-quran', $1, 'old', $2)", [edited ? "Ours" : "Online Hifz Classes | Quran Memorisation and Revision", edited ? "<p>Ours</p>" : "<p>Intro</p><h3>Sabaq, Sabqi and Manzil</h3>"]);
    const all = async () => (await Promise.all(["pages", "blog_posts", "courses"].map(async (table) => (await db.query(`select * from public.${table} order by slug`)).rows))).flat();
    await db.exec(sql);
    const once = await all();
    await db.exec(sql);
    assert.deepEqual(await all(), once, "a second run changes nothing");
    return Object.fromEntries(once.map((row) => [row.slug, row]));
  };
  const rows = await run(false);
  assert.equal(rows["locations-united-states"].title, "Online Quran classes in the USA");
  assert.equal(rows["locations-united-kingdom"].title, "Online Quran classes in the UK");
  assert.match(rows.about.excerpt, /^Online Quran College is an online Quran school/);
  assert.match(rows["learning-quran-for-kids"].excerpt, /about 4½ to 5 years old/);
  const standards = rows["editorial-standards"].body_html;
  assert.match(standards, /<a href="\/authors\/qari-bilal">Qari Bilal<\/a>/); assert.match(standards, /link to Quran\.com or Sunnah\.com/); assert.match(standards, /26 December 2026/);
  const hifz = rows["hifz-quran"];
  assert.ok(hifz.seo_title.length <= 60 && hifz.seo_description.length <= 160);
  assert.equal((hifz.description_html.match(/An example week with four lessons/g) || []).length, 1);
  assert.equal((hifz.description_html.match(/<tr>/g) || []).length, 8, "seven days and a heading");
  for (const text of [rows.about.excerpt, rows["learning-quran-for-kids"].excerpt, hifz.description_html, standards]) assert.doesNotMatch(text, FORM_LETTER);
  const kept = await run(true);
  assert.ok(["locations-united-states", "about", "editorial-standards", "online-quran-lesson-setup-accessibility", "hifz-quran"].every((slug) => /Ours/.test(JSON.stringify(kept[slug]))));
  assert.doesNotMatch(kept["hifz-quran"].description_html, /example week/);
});
