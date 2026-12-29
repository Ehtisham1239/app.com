import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { cleanHtml } from "../src/lib/sanitize.js";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";
import { articleResources } from "../src/lib/article-resources.js";
import { linkSources } from "../src/lib/source-links.js";
import { colourTajweed } from "../src/lib/tajweed-html.js";
import { tajweed } from "../src/lib/tajweed.js";
import { ARTICLE_CATEGORIES } from "../src/lib/constants.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261228150000_quran_reading_guides.sql");
const manifest = JSON.parse(read("src/lib/image-manifest.json"));
const NEW = ["arabic-harakat", "hafiz-meaning", "how-many-surahs-in-the-quran", "idgham-letters", "ijazah-and-hafs-an-asim", "iqlab-letter-and-examples", "izhar-letters", "juz-amma-surahs", "noorani-qaida-lessons", "sajdah-in-the-quran", "sun-and-moon-letters", "tanween-in-arabic"];
const ROUTES = ["/free-trial", "/pricing", "/teachers", "/courses", "/courses/tajweed", "/courses/noorani-qaida", "/courses/quran-nazara", "/courses/hifz-quran", "/courses/quran-translation"];
const SOURCES = ["https://dergipark.org.tr/en/pub/hid/issue/66270/939361", "https://ejournal.uinmadura.ac.id/index.php/nuansa/article/view/6188"];
// The edits of older articles: [slug, words that stand there now, words afterwards]
const EDITS = [...sql.slice(sql.indexOf("do $m$")).matchAll(/\('([a-z0-9-]+)',\s*\$l\$([\s\S]*?)\$l\$,\s*\$l\$([\s\S]*?)\$l\$\)/g)].map(([, slug, old, next]) => [slug, old, next]);
const OLD = Object.fromEntries([...new Set(EDITS.map(([slug]) => slug))].map((slug) => [slug, EDITS.filter(([s]) => s === slug).map(([, old]) => old).join("\n")]));
const migrations = readdirSync(new URL("../supabase/migrations/", import.meta.url)).map((file) => read(`supabase/migrations/${file}`)).join("\n");
const CMS_ONLY = new Set(["noorani-qaida-home-practice-checklist", "makharij-explained-for-beginners"]); // written in the panel, checked live

async function run(old = OLD) {
  const db = new PGlite();
  await db.exec("create table public.blog_posts (id uuid default gen_random_uuid(), slug text unique not null, locale text not null default 'en', title text not null default '', excerpt text not null default '', body_html text not null default '', cover_url text, cover_alt text not null default '', category text, tags text[] not null default '{}', author_name text, reading_minutes int, status text not null default 'draft', seo_title text, seo_description text, seo_focus_keyword text, published_at timestamptz);");
  for (const [slug, body] of Object.entries(old)) await db.query("insert into public.blog_posts (slug, body_html) values ($1, $2)", [slug, body]);
  await db.exec(sql);
  const all = async () => (await db.query("select * from public.blog_posts order by slug")).rows;
  const once = await all();
  await db.exec(sql);
  assert.deepEqual(await all(), once, "a second run changes nothing");
  return Object.fromEntries(once.map((row) => [row.slug, row]));
}
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const number = (value) => Number(value.replace(/,/g, ""));
/** The rows of the table that follows a heading, as text. */
const tableAfter = (html, heading) => [...html.slice(html.indexOf(heading)).match(/<tbody>([\s\S]*?)<\/tbody>/)[1].matchAll(/<tr>(.*?)<\/tr>/gs)].map(([, row]) => [...row.matchAll(/<td>(.*?)<\/td>/gs)].map(([, cell]) => text(cell)));

test("twelve guides are published, each with a chart, search texts and a subject", async () => {
  const rows = await run();
  assert.deepEqual(Object.keys(rows).filter((slug) => !(slug in OLD)), NEW);
  for (const x of NEW.map((slug) => rows[slug])) {
    assert.equal(x.status, "published"); assert.equal(x.author_name, "Online Quran College");
    assert.ok(ARTICLE_CATEGORIES.includes(x.category) && x.tags.length >= 1 && x.tags.length <= 3, x.slug);
    assert.ok(x.seo_title.length <= 60 && x.seo_description.length >= 100 && x.seo_description.length <= 160, x.slug);
    const cover = manifest.find((image) => image.url === x.cover_url);
    assert.ok(cover && existsSync(new URL(`../public${cover.url}`, import.meta.url)), x.cover_url);
    assert.equal(x.cover_alt, cover.alt, x.slug);
    assert.match(read("src/lib/article-resources.js"), new RegExp(`"${x.slug}": "`), `${x.slug} has a subject for the links beside it`);
    assert.equal(articleResources(x).links.length, 3, `${x.slug}: two links of its subject, and the glossary or practice at home`);
  }
});

test("each guide answers first, stays short, marks up its Arabic and leads on", async () => {
  const rows = await run();
  for (const { slug, body_html: html } of NEW.map((slug) => rows[slug])) {
    assert.match(html, /^<p><strong>/, slug);
    assert.ok(text(html).split(" ").length <= 1000, `${slug} is longer than 1,000 words`);
    assert.doesNotMatch(text(html), FORM_LETTER, slug);
    assert.doesNotMatch(html, /\[\[|\{\{|undefined|<h1|<img|<script|style=/, slug);
    const clean = cleanHtml(html);
    assert.doesNotMatch(clean.replace(/<span lang="ar" dir="rtl">[^<]*<\/span>/g, ""), /[\u0600-\u06FF]/, `${slug}: Arabic outside a language span`);
    assert.ok(articleQuestionAnswers(clean).length >= 4, `${slug} questions`);
    assert.equal((html.match(/href="\/free-trial"/g) || []).length, 1, slug);
    assert.match(html, /every plan except the Weekend plan|trial form<\/a>/, slug);
    assert.doesNotMatch(html, /\b(guarantee|100%|best in|certified|fatwa|local office|branch)\b|[£$€]\s?\d/i, slug);
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) assert.ok(ROUTES.includes(href) || SOURCES.includes(href) || migrations.includes(`'${href.replace("/blog/", "")}'`) || CMS_ONLY.has(href.replace("/blog/", "")), `${slug}: ${href}`);
    // Every verse named in brackets exists, so it becomes a link to its source.
    const named = new Set([...text(html).matchAll(/\((\d{1,3}:\d{1,3})\)/g)].map(([, ref]) => ref)), linked = linkSources(clean);
    for (const ref of named) assert.ok(linked.includes(`https://quran.com/${ref.replace(":", "/")}"`), `${slug}: ${ref}`);
  }
});

test("every new guide is reached from at least two other articles", async () => {
  const rows = Object.values(await run());
  for (const slug of NEW) assert.ok(rows.filter((row) => row.slug !== slug && row.body_html.includes(`href="/blog/${slug}"`)).length >= 2, slug);
});

test("the counts inside the guides agree with each other", async () => {
  const rows = await run(), html = (slug) => rows[slug].body_html, sum = (list) => list.reduce((a, b) => a + b, 0);
  const izhar = tableAfter(html("izhar-letters"), "The six letters in the Quran");
  assert.equal(izhar.length, 6); assert.equal(sum(izhar.map((row) => number(row[3]))), 3009); assert.match(html("izhar-letters"), /3,009 places/);
  const idgham = tableAfter(html("idgham-letters"), "All six letters with examples"), times = Object.fromEntries(idgham.map((row) => [row[0].split(" ")[1], number(row[3])]));
  assert.equal(times.waw + times.meem + times.ya + times.noon, 3933); assert.equal(times.lam + times.ra, 1035); assert.match(html("idgham-letters"), /4,968 places/);
  assert.equal(tableAfter(html("iqlab-letter-and-examples"), "All twelve places in Juz Amma").length, 12);
  // 3,134 stood in the guide to the noon rules; with the hamza of 6:26 the five rules come to 13,966.
  assert.match(html("noon-sakinah-and-tanween-rules"), /3,135/); assert.equal(3009 + 126, 3135); assert.equal(5301 + 3933 + 3135 + 1035 + 562, 13966);
  const amma = tableAfter(html("juz-amma-surahs"), "All 37 surahs of Juz Amma");
  assert.equal(amma.length, 37); assert.equal(sum(amma.map((row) => number(row[2]))), 564); assert.equal(sum(amma.map((row) => number(row[3]))), 2308);
  const ten = tableAfter(html("juz-amma-surahs"), "The ten to begin with"), byId = Object.fromEntries(amma.map((row) => [row[0].match(/\((\d+)\)/)[1], row[3]]));
  assert.equal(sum(ten.map((row) => number(row[1]))), 189); for (const row of ten) assert.equal(byId[row[0].match(/\((\d+)\)/)[1]], row[1], row[0]);
  const sajdah = tableAfter(html("sajdah-in-the-quran"), "All fifteen places");
  assert.equal(sajdah.length, 15); assert.equal(sajdah.filter((row) => row[3] === "All").length, 10);
  for (const [school, count] of [["Hanafi", 14], ["Shafiʿi", 14], ["Maliki", 11]]) assert.equal(sajdah.filter((row) => row[3] === "All" || (row[3].startsWith("All but") ? !row[3].includes(school) : row[3].includes(school))).length, count, school);
  for (const [heading, count] of [["The 14 sun letters", 14], ["The 14 moon letters", 14]]) assert.equal(tableAfter(html("sun-and-moon-letters"), heading).length, count);
  assert.equal(tableAfter(html("noorani-qaida-lessons"), "The 17 lessons in order").length, 17);
});

test("the coloured examples follow the rule each guide teaches", async () => {
  const rows = await run(), coloured = (slug) => colourTajweed(cleanHtml(rows[slug].body_html), slug);
  assert.match(coloured("izhar-letters"), /tajweed-key/); assert.doesNotMatch(coloured("izhar-letters").split("The six letters in the Quran")[1].split("</table>")[0], /tj-(?:nasal|merged)/);
  const iqlab = coloured("iqlab-letter-and-examples").split("All twelve places in Juz Amma")[1].split("</table>")[0];
  assert.equal((iqlab.match(/<tr><td>/g) || []).length, 12); assert.doesNotMatch(iqlab, /tj-(?:clear|merged)/);
  const idgham = coloured("idgham-letters").split("All six letters with examples")[1].split("</table>")[0];
  assert.ok(/tj-merged/.test(idgham) && /tj-nasal/.test(idgham) && !/tj-clear/.test(idgham));
  // 6:26, the only noon before a hamza inside one word: the hamza sits on a joining line.
  assert.equal(tajweed("وَيَنْـَٔوْنَ", "noon").map((part) => (part.rule ? `[${part.rule}]` : "") + part.text).join("|"), "وَيَ|[clear]نْـَٔ|وْنَ");
});

test("older articles gain a link only where their words still stand", async () => {
  const rows = await run();
  assert.equal(EDITS.length, 22);
  for (const [slug, , next] of EDITS) assert.ok(rows[slug].body_html.includes(next), `${slug}: ${next.slice(0, 60)}`);
  const mine = Object.fromEntries(Object.keys(OLD).map((slug) => [slug, `<p>Staff copy for ${slug}</p>`])), kept = await run(mine);
  for (const [slug, body] of Object.entries(mine)) assert.equal(kept[slug].body_html, body);
});

test("the makharij guide gets the chart with the drawing, and an editor's own picture stays", async () => {
  const chart = read("supabase/migrations/20261228160000_makharij_chart.sql"), v1 = "/images/plates/chart-makharij-v1-1200.webp";
  for (const [before, after] of [[v1, "/images/plates/chart-makharij-v2-1200.webp"], ["/media/uploads/ours.webp", "/media/uploads/ours.webp"]]) {
    const db = new PGlite();
    await db.exec("create table public.blog_posts (slug text, cover_url text, cover_alt text not null default 'Ours')");
    await db.query("insert into public.blog_posts values ('makharij-explained-for-beginners', $1)", [before]);
    await db.exec(chart);
    const [row] = (await db.query("select * from public.blog_posts")).rows, image = manifest.find((x) => x.url === row.cover_url);
    assert.equal(row.cover_url, after);
    if (image) { assert.equal(row.cover_alt, image.alt); assert.deepEqual(image.previous_urls, [v1]); } else assert.equal(row.cover_alt, "Ours");
  }
});

test("the new guides are reached from the courses, the learning guides, the blog and every footer", () => {
  const places = ["src/lib/course-reading.js", "src/lib/guide-reading.js", "src/components/site/blog-index.jsx"].map(read).join("\n");
  for (const slug of NEW) assert.ok(places.includes(`"/blog/${slug}"`), slug);
  for (const slug of ["noorani-qaida-lessons", "juz-amma-surahs"]) assert.ok(read("src/components/site/footer.jsx").includes(`"/blog/${slug}"`), slug);
});
