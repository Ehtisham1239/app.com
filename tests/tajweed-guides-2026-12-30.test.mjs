// The guides to madd, to the meem without a vowel and to ghunnah, and the links from older articles to them and to the surahs (30 Dec 2026).
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { articleResources, relatedArticles } from "../src/lib/article-resources.js";
import { AYAH_RULES, rulesOf } from "../src/lib/ayah-rules.js";
import { GLOSSARY } from "../src/lib/glossary.js";
import { ARTICLE_PRACTICE } from "../src/lib/practice/index.js";
import { SURAHS, surahPath } from "../src/lib/surahs/index.js";
import { colourTajweed } from "../src/lib/tajweed-html.js";
import { tajweed } from "../src/lib/tajweed.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const FILE = "20261230090000_madd_meem_ghunnah_guides.sql", sql = read(`supabase/migrations/${FILE}`), GUIDES = ["madd-rules", "meem-sakinah-rules", "ghunnah-letters-and-rules"];
const rowsOf = async (...before) => {
  const db = new PGlite();
  await db.exec(`create table public.blog_posts (slug text primary key, locale text default 'en', title text, excerpt text, body_html text, cover_url text, cover_alt text, category text, tags text[], author_name text, reading_minutes int, status text, seo_title text, seo_description text, seo_focus_keyword text, published_at timestamptz);
    create table public.pages (slug text primary key, locale text default 'en', body_html text);`);
  for (const [table, slug, body] of before) await db.query(`insert into public.${table} (slug, body_html) values ($1, $2)`, [slug, body]);
  await db.exec(sql); await db.exec(sql); // a second run changes nothing
  return Object.fromEntries((await db.query("select slug, title, excerpt, body_html, cover_url, cover_alt, category, seo_title, seo_description, reading_minutes from public.blog_posts union all select slug, null, null, body_html, null, null, null, null, null, null from public.pages")).rows.map((row) => [row.slug, row]));
};
const rows = await rowsOf(), arabic = (html) => [...html.matchAll(/<span lang="ar" dir="rtl">([^<]+)<\/span>(?: \((\d+:\d+)\))?/g)].map(([, text, verse]) => ({ text, verse }));

test("the three guides are complete: title, description, chart and links that lead somewhere", () => {
  const known = new Set([...sql.matchAll(/^select '([a-z-]+)', 'en'/gm)].map(([, slug]) => slug)), older = readdirSync(new URL("../supabase/migrations/", import.meta.url)).filter((f) => f < FILE).map((f) => read(`supabase/migrations/${f}`)).join("\n");
  for (const slug of GUIDES) {
    const row = rows[slug]; assert.ok(row, slug); assert.ok(row.title.length <= 65 && row.seo_title.length <= 60, slug); assert.ok(row.seo_description.length >= 120 && row.seo_description.length <= 160, `${slug} ${row.seo_description.length}`);
    assert.ok(existsSync(new URL(`../public${row.cover_url}`, import.meta.url)), row.cover_url); assert.ok(row.cover_alt.length > 30);
    assert.match(row.body_html, /^<p><strong>/, "the answer comes first"); assert.doesNotMatch(row.body_html, FORM_LETTER); assert.doesNotMatch(row.body_html, /—|\bundefined\b/);
    for (const [, href] of row.body_html.matchAll(/href="(\/[^"#]*)/g)) {
      if (href.startsWith("/blog/")) assert.ok(known.has(href.slice(6)) || older.includes(`'${href.slice(6)}'`), href);
      else if (href.startsWith("/surahs/")) assert.ok(SURAHS.some((surah) => surahPath(surah) === href), href);
      else assert.ok(["/courses/tajweed", "/courses/noorani-qaida", "/free-trial"].includes(href), href);
    }
    assert.match(row.body_html, /<a href="\/free-trial">Request a 3-day free trial<\/a>; the Weekend plan is excluded and no card is needed\./);
    assert.equal(articleResources({ slug }).links[0].href, "/courses/tajweed");
    if (ARTICLE_PRACTICE[slug]) { assert.match(row.seo_title, /Quiz/, slug); assert.ok((row.body_html.match(/<h2>/g) || []).length > ARTICLE_PRACTICE[slug].before, slug); }
  }
});

test("the guide to the meem has every letter once, with an example that shows it, and its counts add up", () => {
  const html = rows["meem-sakinah-rules"].body_html, table = [...html.matchAll(/<tr><td><span lang="ar" dir="rtl">(.)<\/span><\/td><td><span lang="ar" dir="rtl">([^<]+)<\/span> \(\d+:\d+\)<\/td><td>([\d,]+)<\/td><\/tr>/g)].map(([, letter, words, times]) => ({ letter, words, times: Number(times.replace(",", "")) }));
  assert.equal(table.length, 26); assert.equal(new Set(table.map(({ letter }) => letter)).size, 26); assert.ok(!table.some(({ letter }) => "بم".includes(letter)));
  for (const { letter, words } of table) { const [hit, more] = tajweed(words, "meem").hits; assert.equal(more, undefined, words); assert.equal(hit.rule, "clear", words); assert.equal("أإئؤ".includes(hit.next.letter) ? "ء" : hit.next.letter, letter, words); }
  assert.equal(table.reduce((sum, { times }) => sum + times, 0), 6154); assert.match(html, /hidden 496 times, joined 832 times and clear 6,154 times/);
  assert.deepEqual([...table].sort((a, b) => b.times - a.times).map(({ times }) => times), table.map(({ times }) => times), "the most frequent first");
  assert.equal(table.filter(({ letter }) => "وف".includes(letter)).reduce((sum, { times }) => sum + times, 0), 1714);
});

test("the kinds of madd in the table are what the rule engine finds in the examples", () => {
  const html = rows["madd-rules"].body_html, table = [...html.split("</table>")[0].matchAll(/<tr><td><strong>([^<]+)<\/strong>.*?<\/td><td>([^<]+)<\/td><td><span lang="ar" dir="rtl">([^<]+)<\/span>/g)].map(([, kind, counts, text]) => ({ kind, counts, text }));
  assert.deepEqual(table.map(({ kind, counts }) => [kind, counts]), [["Natural", "2"], ["Joined", "4 or 5"], ["Separate", "4 or 5"], ["Necessary", "6"], ["For a stop", "2, 4 or 6"], ["Soft", "2, 4 or 6"], ["Exchange", "2"], ["In place of tanween", "2"], ["Joining", "2"]]);
  const RULE = { Joined: "madd-muttasil", Separate: "madd-munfasil", Necessary: "madd-lazim", "For a stop": "madd-arid", Soft: "madd-leen" };
  // The guides write an ordinary sukoon; the reading at a stop is worked out from the sign that the Uthmani text uses.
  for (const { kind, text } of table) if (RULE[kind]) assert.ok(rulesOf(text.replaceAll("\u0652", "\u06e1")).some(({ rule }) => rule === RULE[kind]), `${kind}: ${text}`);
  // Red stands on the vowel that the row is about.
  const red = (text) => tajweed(text, "madd").filter((part) => part.rule).map((part) => part.text);
  assert.deepEqual(table.map(({ text }) => red(text).length), [1, 1, 1, 1, 1, 1, 1, 1, 1]);
  const of = (kind) => red(table.find((row) => row.kind === kind).text)[0];
  assert.equal(of("In place of tanween"), "ا"); assert.match(of("Joining"), /ۥ/); assert.match(of("Soft"), /^ي/); assert.match(of("For a stop"), /^ي/);
  assert.deepEqual(tajweed("ح ي ط ه ر", "madd").filter((part) => part.rule), [], "a list of letters stays black");
  const coloured = colourTajweed(html, "madd-rules"); assert.match(coloured, /class="tajweed-key"/); assert.match(coloured, /<span class="tj-stretch">/);
});

test("the six places of ghunnah add up, and the examples hum where the guide says so", () => {
  const html = rows["ghunnah-letters-and-rules"].body_html, first = html.split("</table>")[0], numbers = [...first.matchAll(/<td>([\d,]+)<\/td><\/tr>/g)].map(([, n]) => Number(n.replace(",", "")));
  assert.equal(numbers.length, 6); assert.equal(numbers.reduce((a, b) => a + b, 0), 16070); assert.match(html, /16,070 hums/);
  for (const { text, verse } of arabic(first)) if (verse) assert.ok(tajweed(text, "noon", "hum", "ghunnah").some((part) => part.rule === "nasal"), text);
  const none = html.match(/<h2>Where you do not hum<\/h2>([\s\S]*?)<h2>/)[1]; for (const { text, verse } of arabic(none)) if (verse) assert.ok(!tajweed(text, "noon", "hum", "ghunnah").some((part) => part.rule === "nasal"), text);
  const nas = SURAHS.find(({ slug }) => slug === "an-nas"); assert.ok(nas);
});

test("a hum is named once, also where a silent ya stands between the tanween and the next word", () => {
  const twice = rulesOf("هُدًى مِّن رَّبِّهِمْ").map(({ rule }) => rule); assert.deepEqual(twice, ["idgham-hum", "idgham"]);
});

test("the rule names on the surah pages, the glossary and the three neighbours lead to the guides", () => {
  assert.equal(AYAH_RULES["meem-ikhfa"].href, "/blog/meem-sakinah-rules"); assert.equal(AYAH_RULES["meem-idgham"].href, "/blog/meem-sakinah-rules"); assert.equal(AYAH_RULES.ghunnah.href, "/blog/ghunnah-letters-and-rules");
  for (const rule of ["madd-muttasil", "madd-munfasil", "madd-lazim", "madd-arid", "madd-leen"]) assert.equal(AYAH_RULES[rule].href, "/blog/madd-rules");
  for (const [id, slug] of [["madd", "madd-rules"], ["ghunnah", "ghunnah-letters-and-rules"], ["meem-sakinah", "meem-sakinah-rules"]]) assert.equal(GLOSSARY.find((entry) => entry.id === id).href, `/blog/${slug}`);
  const posts = GUIDES.map((slug) => ({ slug, category: "Tajweed", tags: ["Tajweed"] })); for (const post of posts) assert.deepEqual(relatedArticles(post, posts).map(({ slug }) => slug).sort(), GUIDES.filter((slug) => slug !== post.slug).sort());
});

test("older articles link to the surahs and the guides, and change only where their known words stand", async () => {
  const old = "<table><tbody>\n<tr><td>Al-Fil (105)</td><td>23</td><td>A story</td></tr>\n</tbody></table>\n<table><tbody>\n<tr><td>Al-Fil (105)</td><td>The Elephant</td><td>5</td><td>23</td></tr>\n<tr><td>An-Nas (114)</td><td>People</td><td>6</td><td>20</td></tr>\n</tbody></table>";
  const changed = await rowsOf(["blog_posts", "juz-amma-surahs", old], ["blog_posts", "iqlab-letter-and-examples", "<p>That rule is called ikhfa shafawi.</p>"], ["blog_posts", "izhar-letters", "<p>Rewritten by an editor.</p>"], ["pages", "editorial-standards", "<p><em>Last updated: 29 December 2026</em></p>"]);
  const amma = changed["juz-amma-surahs"].body_html;
  assert.match(amma, /<tr><td>Al-Fil \(105\)<\/td><td>23<\/td>/, "the first table keeps its plain names"); assert.match(amma, /<tr><td><a href="\/surahs\/al-fil">Al-Fil<\/a> \(105\)<\/td><td>The Elephant<\/td>/); assert.match(amma, /<a href="\/surahs\/an-nas">An-Nas<\/a> \(114\)/);
  assert.equal(changed["iqlab-letter-and-examples"].body_html, '<p>That rule is called <a href="/blog/meem-sakinah-rules">ikhfa shafawi</a>.</p>'); assert.equal(changed["izhar-letters"].body_html, "<p>Rewritten by an editor.</p>");
  assert.match(changed["editorial-standards"].body_html, /30 December 2026/);
  for (const [, href] of sql.matchAll(/href="(\/surahs\/[a-z0-9-]+)"/g)) assert.ok(href === "/surahs/last-10-surahs" || SURAHS.some((surah) => surahPath(surah) === href), href);
  for (const [, number, slug] of sql.matchAll(/\((\d+), '([a-z-]+)'\)/g)) assert.equal(SURAHS.find((surah) => surah.slug === slug)?.key, number, slug);
});
