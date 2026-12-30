import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import TEXT from "../src/lib/surahs/text.json" with { type: "json" };
import { AYAH_RULES, partsOf, rulesOf } from "../src/lib/ayah-rules.js";
import { LAST_TEN, LAST_TEN_PATH, SURAHS, SURAHS_PATH, ayahsOf, countRules, neighbours, wordCount, wordsIn } from "../src/lib/surahs/index.js";
import { PASSAGES, SURAH_NUMBERS } from "../src/lib/surahs/numbers.js";
import { surahCard, surahPicture } from "../src/lib/surahs/picture.js";
import { colourAyah } from "../src/lib/tajweed-html.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("there is one page for each text, and its title and description fit a search result", () => {
  assert.deepEqual(new Set(SURAHS.map(({ key }) => key)), new Set([...SURAH_NUMBERS.map(String), ...PASSAGES]));
  assert.deepEqual(new Set(Object.keys(TEXT)), new Set([...SURAH_NUMBERS.map(String), ...PASSAGES]));
  for (const list of [SURAHS.map(({ slug }) => slug), SURAHS.map(({ title }) => title), SURAHS.map(({ description }) => description)]) assert.equal(new Set(list).size, SURAHS.length);
  for (const { slug, title, description, popular } of SURAHS) {
    assert.ok(title.length <= 60, `${slug}: title of ${title.length} characters`);
    assert.ok(description.length >= 110 && description.length <= 160, `${slug}: description of ${description.length} characters`);
    assert.ok(title.startsWith(popular), slug);
  }
  assert.deepEqual(LAST_TEN.map(({ key }) => Number(key)), [105, 106, 107, 108, 109, 110, 111, 112, 113, 114]);
  for (const surah of SURAHS) assert.equal(neighbours(surah).length, 8, surah.slug);
});

test("the text is whole: the number of ayahs and the pages of the Madinah print", () => {
  const AYAHS = { 1: 7, 18: 110, 36: 83, 55: 78, 56: 96, 67: 30, 78: 40, 97: 5, 98: 8, 103: 3, 108: 3, 114: 6 };
  for (const [number, count] of Object.entries(AYAHS)) assert.equal(TEXT[number].length, count, number);
  assert.equal(Object.values(TEXT).flat().length, 971);
  for (const [key, ayahs] of Object.entries(TEXT)) for (const [i, { text, en, page, juz }] of ayahs.entries()) {
    assert.ok(text && en && page >= 1 && page <= 604 && juz >= 1 && juz <= 30, `${key} ayah ${i + 1}`);
    // The open tanween has signs of its own in Unicode. With the older signs the font drew an empty box (30 Dec 2026).
    assert.doesNotMatch(text, /[\u0656\u0657\u065e]/, `${key} ayah ${i + 1}`);
  }
  assert.equal(wordCount(SURAHS.find(({ key }) => key === "108")), 10);
});

test("a note points at words that exist, and no word of the Quran is typed by hand", () => {
  for (const surah of SURAHS) {
    const ayahs = ayahsOf(surah), texts = [surah.intro, surah.plain, ...surah.listen.flat(), ...surah.learn, ...surah.faqs.flat()];
    assert.ok(surah.listen.length >= 3 && surah.learn.length >= 2 && surah.faqs.length >= 2, surah.slug);
    for (const text of texts) {
      assert.doesNotMatch(text, /\{\{|\}\}/, surah.slug);
      for (const [token, ayah, from, to = from] of text.matchAll(/\[\[(\d+):(\d+)(?:-(\d+))?\]\]/g)) assert.ok(Number(from) <= Number(to) && Number(to) <= wordsIn(ayahs[ayah - 1]?.text ?? "").length, `${surah.slug} ${token}`);
      assert.doesNotMatch(text.replace(/\[\[[\d:-]+\]\]/g, ""), /\[\[|\]\]/, surah.slug);
    }
  }
  for (const file of readdirSync(new URL("../src/lib/surahs/notes", import.meta.url))) {
    // The name of a surah, a letter of the alphabet and the salutation may be written, a word with vowel signs may not.
    assert.doesNotMatch(read(`src/lib/surahs/notes/${file}`), /[\u064b-\u0652\u0670\u06d6-\u06ed]/, file);
  }
});

test("a hadith is named with its collection and number", () => {
  const named = /Sahih al-Bukhari \(?\d+|Sahih Muslim \d+|Jami at-Tirmidhi \(?\d+|Sunan an-Nasaʾi \d+/;
  const answers = SURAHS.flatMap(({ slug, faqs }) => faqs.map(([question, answer]) => [slug, question, answer]));
  const cited = answers.filter(([, question, answer]) => /hadith|Prophet ﷺ (?:said|called|read|also)|reports?\b|whoever/i.test(question + answer));
  assert.ok(answers.filter(([, , answer]) => named.test(answer)).length >= 17);
  // Two reports are named by collector and called weak or disputed; they have no number everybody uses.
  for (const [slug, question, answer] of cited) assert.ok(named.test(answer) || /al-Bayhaqi/i.test(answer), `${slug}: ${question}`);
});

test("colours, rule names and counts come from the same place", () => {
  for (const surah of SURAHS) {
    const ayahs = ayahsOf(surah), listed = ayahs.flatMap(({ text }) => partsOf(text).flatMap(rulesOf));
    const counted = [...countRules(ayahs).values()].reduce((sum, places) => sum + places.length, 0);
    assert.equal(counted, listed.length, surah.slug);
    const red = ayahs.flatMap(({ text }) => partsOf(text)).map((part) => (colourAyah(part).match(/class="tj-stretch"/g) || []).length).reduce((a, b) => a + b, 0);
    const long = listed.filter(({ rule }) => ["madd-muttasil", "madd-munfasil", "madd-lazim"].includes(rule)).length;
    assert.equal(red, long, `${surah.slug}: a red vowel without a rule, or the other way round`);
  }
  for (const { href } of Object.values(AYAH_RULES)) assert.match(href, /^\/blog\/[a-z-]+(?:#section-[a-z0-9-]+)?$/);
});

test("every page has its picture, and the short surahs have one to save", () => {
  for (const surah of SURAHS) {
    const picture = surahPicture(surah), card = surahCard(surah);
    for (const found of [picture, card].filter(Boolean)) { assert.ok(existsSync(new URL(`../public${found.src}`, import.meta.url)), found.src); assert.match(found.alt, /Arabic|transliteration/); }
    assert.ok(picture, surah.slug);
    assert.equal(Boolean(card), wordCount(surah) <= 56 && ayahsOf(surah).length <= 11, surah.slug);
  }
});

test("search engines, assistants and visitors can find the pages", () => {
  const sitemap = read("src/app/sitemap.js");
  assert.match(sitemap, /SURAHS\.map\(\(surah\) => \[surahPath\(surah\)/);
  assert.match(sitemap, /\.\.\.surahs,/);
  assert.match(read("src/app/llms.txt/route.js"), /Quran transliteration with meaning and Tajweed\]\(\$\{SURAHS_PATH\}\)/);
  assert.match(read("src/app/(site)/layout.jsx"), new RegExp(`href: "${SURAHS_PATH}"`));
  assert.match(read("src/app/(site)/learn/page.jsx"), new RegExp(`href="${SURAHS_PATH}"`));
  assert.equal(LAST_TEN_PATH, "/surahs/last-10-surahs");
  const page = read("src/app/(site)/surahs/[surah]/page.jsx");
  assert.match(page, /dynamicParams = false/);
  assert.match(page, /seo_noindex: false/);
});
