import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { AREAS, LETTERS, LETTER_FINDER, PLACES, letterFacts, secondPlace } from "../src/lib/makharij.js";
import { noonRule } from "../src/lib/tajweed.js";
import { articleNavigation } from "../src/lib/article-navigation.js";
import { PRACTICE_GUIDES } from "../src/lib/article-resources.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const chart = read("supabase/migrations/20261221090000_makharij_chart_section.sql");
const guides = read("supabase/migrations/20261228150000_quran_reading_guides.sql");
const fact = (letter, label) => letterFacts(letter).find((entry) => entry.label === label)?.text ?? "";

test("the finder has every letter once, at the place the article's chart gives it", () => {
  assert.equal(LETTERS.length, 29); // 28 letters and hamza
  assert.equal(new Set(LETTERS.map(({ letter }) => letter)).size, 29);
  assert.deepEqual(Object.keys(PLACES).map(Number), Array.from({ length: 17 }, (_, i) => i + 1));
  const rows = [...chart.matchAll(/<td>(\d+)\. ([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)].map(([, place, where, letters]) => ({ place: Number(place), where, letters: letters.match(/[\u0621-\u064a]/g) ?? [] }));
  assert.equal(rows.length, 17);
  for (const { place, letters } of rows.slice(1, 16)) assert.deepEqual(LETTERS.filter((entry) => entry.place === place).map(({ letter }) => letter).sort(), [...letters].sort(), `place ${place}`);
  // The long vowels: alif has no other place; waw and ya say where they go when they lengthen a sound.
  assert.deepEqual(rows[0].letters, ["ا", "و", "ي"]);
  assert.equal(LETTERS.find(({ letter }) => letter === "ا").place, 1);
  for (const letter of ["و", "ي"]) assert.equal(secondPlace(letter).place, 1);
  for (const letter of ["ن", "م"]) assert.equal(secondPlace(letter).place, 17);
  for (const { area, x, y, text } of Object.values(PLACES)) { assert.ok(AREAS[area] && text); assert.ok(x > 34 && x < 374 && y > 150 && y < 498, "inside the drawing"); }
});

test("what a letter does agrees with the rules that colour the guides", () => {
  const count = (label, pattern) => LETTERS.filter(({ letter }) => pattern.test(fact(letter, label))).length;
  assert.equal(count("Heavy or light", /^Heavy\. /), 7);
  assert.equal(count("With a sukoon", /qalqalah/), 5);
  assert.equal(count("After al-", /^Sun/), 14);
  assert.equal(count("After al-", /^Moon/), 14);
  const noon = "After a noon at rest or a tanween";
  for (const [pattern, total] of [[/^Izhar/, 6], [/^Idgham.*with a hum/, 4], [/^Idgham.*without a hum/, 2], [/^Iqlab/, 1], [/^Ikhfa/, 15]]) assert.equal(count(noon, pattern), total, String(pattern));
  for (const { letter } of LETTERS.filter((entry) => entry.letter !== "ا")) {
    const text = fact(letter, noon), rule = noonRule(letter);
    assert.equal(rule, /^Izhar/.test(text) ? "clear" : /without a hum/.test(text) ? "merged" : "nasal", letter);
  }
  assert.equal(letterFacts("ا").length, 1, "alif is a long vowel: no noon and no al- before it");
});

test("the words are the ones of the published guide, letter for letter, and hold the letter they stand for", () => {
  const listed = new Map([...guides.matchAll(/<tr><td><span lang="ar" dir="rtl">(.)<\/span> ([^<]+)<\/td><td><span lang="ar" dir="rtl">([^<]+)<\/span> \((\d+:\d+)\)<\/td><td>([^<]+)<\/td><\/tr>/gu)].map(([, letter, ...rest]) => [letter, rest]));
  assert.equal(listed.size, 28);
  for (const { letter, name, word, ref, said } of LETTERS) {
    if (letter === "ا") assert.deepEqual([word, ref], ["قَالَ", "12:4"]);
    else assert.deepEqual([name, word, ref, said], listed.get(letter), letter);
    assert.ok(word.includes(letter) || (letter === "ء" && word.includes("إ")), letter);
  }
  for (const { letter, near } of LETTERS) for (const other of near) assert.ok(other !== letter && LETTERS.some((entry) => entry.letter === other), `${letter} and ${other}`);
});

test("only the guide to makharij shows the finder, after its first answer, and every other article keeps its code out", () => {
  const page = read("src/app/(site)/blog/[slug]/page.jsx"), wrapper = read("src/components/site/article-letter-finder.jsx"), finder = read("src/components/site/letter-finder.jsx");
  assert.match(page, /post\.slug === LETTER_FINDER\.slug \? html\.search\(\/<h2\\b\/\) : -1/);
  assert.match(wrapper, /dynamic\(\(\) => import\("@\/components\/site\/letter-finder"\)/);
  assert.match(finder, /aria-pressed=\{entry\.letter === chosen\}/);
  assert.match(finder, /aria-live="polite"/);
  assert.match(finder, /<div className="prose-oqc"><h2 id=\{LETTER_FINDER\.id\}>/);
  assert.equal(PRACTICE_GUIDES.letters.href, `/blog/${LETTER_FINDER.slug}#${LETTER_FINDER.id}`);
  const articles = guides + read("supabase/migrations/20261225090000_tajweed_reading_guides.sql");
  const links = new Set(LETTERS.flatMap(({ letter }) => letterFacts(letter).map(({ href }) => href)));
  assert.equal(links.size, 7);
  for (const href of links) assert.ok(articles.includes(`'${href.slice(6)}'`), href);
});

test("the makharij guide keeps every sentence, in a better order, and a later edit by staff stays", async () => {
  const sql = read("supabase/migrations/20261228200000_makharij_sections.sql"), old = "9cdce01a3eddf443f91034ec58fc0480";
  assert.ok(sql.includes(old), "guarded by the digest of the text it changes");
  const heading = (title, text) => `<h2>${title}</h2>\n<p>${text}</p>\n`;
  const intro = "<p><strong>Makharij</strong> are places. A teacher checks where each of your letters comes from, starting with one pair of similar sounds that beginners often confuse.</p>\n";
  const exercise = heading('What to do when <span lang="ar" dir="rtl">س</span> and <span lang="ar" dir="rtl">ص</span> sound alike', "Start with one pair.");
  const areas = heading("The five main areas", "The whistling letters sad, sin and zay. Lips: ba and mim.") + heading("Letters beginners often confuse", "Noon and mim.");
  const practice = heading("How to practise makharij", "Go slowly.");
  const body = intro + exercise + areas + practice;
  const db = new PGlite();
  await db.exec("create table public.blog_posts (id serial primary key, slug text, body_html text, excerpt text, seo_description text); create table public.pages (slug text primary key, body_html text)");
  const mistakes = "<p>Noon and mim with shadda carry a nasal sound. They say mim baʿdi.</p>";
  await db.query("insert into public.blog_posts (slug, body_html) values ('makharij-explained-for-beginners', $1), ('common-tajweed-mistakes', $2)", [body, mistakes]);
  const pairs = '<p>A teacher should check your pronunciation; see <a href="/blog/makharij-explained-for-beginners">Makharij explained</a>.</p><td>ص / س (sad / sin)</td><td>sad is heavy (tafkhim), sin is light</td>';
  await db.query("insert into public.pages (slug, body_html) values ('free-quran-learning-resources', $1)", [pairs]);
  const before = (column) => sql.match(new RegExp(`and ${column} = '((?:[^']|'')+)'`))[1].replaceAll("''", "'");
  const described = async () => (await db.query("select excerpt, seo_description from public.blog_posts where slug = 'makharij-explained-for-beginners'")).rows[0];
  await db.query("update public.blog_posts set excerpt = 'Ours', seo_description = $1 where slug = 'makharij-explained-for-beginners'", [before("seo_description")]);
  const text = async (slug) => (await db.query("select body_html from public.blog_posts where slug = $1", [slug])).rows[0].body_html;
  await db.exec(sql);
  assert.equal(await text("makharij-explained-for-beginners"), body, "another text than the one of 28 December is left alone");
  assert.equal(await text("common-tajweed-mistakes"), mistakes.replace("Noon and mim", "Noon and meem"));
  const first = await described();
  assert.equal(first.excerpt, "Ours", "an excerpt that staff wrote stays");
  assert.ok(first.seo_description.length >= 120 && first.seo_description.length <= 159 && /Tap any Arabic letter/.test(first.seo_description));
  await db.query("update public.blog_posts set excerpt = $1 where slug = 'makharij-explained-for-beginners'", [before("excerpt")]);
  const { rows: [{ digest }] } = await db.query("select md5($1::text) as digest", [body]);
  await db.exec(sql.replace(old, digest));
  assert.match((await described()).excerpt, /^Where each Arabic letter is formed: tap a letter/);
  const sheet = (await db.query("select body_html from public.pages")).rows[0].body_html;
  assert.equal(sheet.match(/#find-a-letter"/g).length, 1, "linked once, also after two runs");
  assert.match(sheet, /\(ṣad \/ sin\)<\/td><td>ṣad is heavy/);
  const after = await text("makharij-explained-for-beginners");
  assert.deepEqual(articleNavigation(after).headings.map(({ title }) => title), ["The five main areas", "Letters beginners often confuse", "What to do when س and ص sound alike", "How to practise makharij"]);
  assert.match(after, /checks where each of your letters comes from\.<\/p>/);
  assert.match(after, /letters ṣad, sin and zay\. Lips: ba and meem\./);
  assert.ok(articleNavigation(after).headings.some(({ id }) => PRACTICE_GUIDES.pronunciation.href.endsWith(`#${id}`)), "the home page's link still finds the exercise");
  await db.exec(sql.replace(old, digest));
  assert.equal(await text("makharij-explained-for-beginners"), after, "a second run changes nothing");
});
