// The tests, quizzes and calculators inside the guides (29 Dec 2026). A learner must never be told something wrong: the rule engine in
// tajweed.js, which was checked against every ayah, is asked the same questions, and the phrases, pages and sums are the guides' own.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { ARTICLE_PRACTICE } from "../src/lib/practice/index.js";
import { LETTER_TESTS, TEST_LETTERS, letterAnswer } from "../src/lib/practice/letters.js";
import { MADD_PHRASES, MEEM_PHRASES, PHRASES, QUIZZES, RULES, SIGNS, SIGN_MEANINGS } from "../src/lib/practice/quiz.js";
import { rulesOf } from "../src/lib/ayah-rules.js";
import { SURAHS, pagePlace, surahPlace } from "../src/lib/practice/juz-finder.js";
import { duration, readingTime } from "../src/lib/practice/reading-time.js";
import { GOALS, PACES, hifzTime, juzWords, revisionADay, span } from "../src/lib/practice/hifz-time.js";
import { START_RESULTS, START_STEPS } from "../src/lib/practice/start-check.js";
import { JUZ_STARTS } from "../src/lib/juz.js";
import { noonRule, tajweed } from "../src/lib/tajweed.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const folder = new URL("../supabase/migrations/", import.meta.url), files = readdirSync(folder).sort();
const guides = files.map((file) => read(`supabase/migrations/${file}`)).join("\n");
const TITLES = read("supabase/migrations/20261229090000_titles_for_the_tests.sql"), MORE = read("supabase/migrations/20261229110000_where_to_start_and_hifz_time.sql");
const titleRows = (sql) => [...sql.matchAll(/\('([a-z-]+)', '([^']+)', '([^']+)',\s*'([^']+)'\)/g)].map(([, slug, before, title, description]) => ({ slug, before, title, description }));
const GROUPS = { ikhfa: 15, izhar: 6, idgham: 6, qalqalah: 5, heavy: 7, sun: 14 };

test("every tool belongs to a published guide and has a place, a heading and a link of its own", () => {
  assert.equal(Object.keys(ARTICLE_PRACTICE).length, 15);
  const wrapper = read("src/components/site/article-practice.jsx"), practicePage = read("src/app/(site)/quran-study/page.jsx");
  for (const [slug, { tool, set, id, title, invite, before }] of Object.entries(ARTICLE_PRACTICE)) {
    assert.ok(guides.includes(`'${slug}'`), slug); assert.ok(Number.isInteger(before) && before >= 0 && before <= 6, slug);
    assert.match(wrapper, new RegExp(`${tool}: dynamic\\(\\(\\) => import\\(`)); assert.ok({ letters: LETTER_TESTS, quiz: QUIZZES }[tool]?.[set] || ["juz", "time", "hifz", "start"].includes(tool), slug);
    for (const words of [title, invite]) assert.doesNotMatch(words, FORM_LETTER, slug);
    if (slug !== "iqlab-letter-and-examples") assert.ok(practicePage.includes(`"/blog/${slug}#${id}"`), `${slug} on the practice page`);
  }
  const page = read("src/app/(site)/blog/[slug]/page.jsx");
  assert.match(page, /headings\.toSpliced\(practice\.before, 0, \{ id: practice\.id, title: practice\.title \}\)/); assert.match(page, /href=\{`#\$\{practice\.id\}`\}/);
  // The code of a tool is loaded by its guide only, and the letters use the font that the verse of the page has loaded already.
  for (const file of ["letter-test", "quiz", "juz-finder", "reading-time", "hifz-time", "start-check"]) { const source = read(`src/components/site/practice/${file}.jsx`); assert.match(source, /aria-live="polite"/, file); assert.doesNotMatch(source, /className="[^"]*\barabic\b/, file); }
});

test("each letter test asks for the letters of its rule and gives the right reason", () => {
  assert.equal(TEST_LETTERS.length, 28);
  for (const [set, size] of Object.entries(GROUPS)) {
    const { letters } = LETTER_TESTS[set]; assert.equal([...letters].length, size, set); assert.equal(new Set(letters).size, size, set);
    for (const letter of letters) assert.ok(TEST_LETTERS.some((entry) => entry.letter === letter), `${letter} can be tapped`);
    for (const { letter } of TEST_LETTERS) { const { right, why } = letterAnswer(set, letter); assert.equal(right, letters.includes(letter)); assert.ok(why && !/undefined/.test(why), `${set} ${letter}`); }
  }
  // Every letter after a noon belongs to exactly one of the four rules, and the engine agrees.
  const RULE = { izhar: ["clear"], idgham: ["nasal", "merged"], ikhfa: ["nasal"] };
  for (const { letter } of TEST_LETTERS) {
    const groups = ["izhar", "idgham", "ikhfa"].filter((set) => LETTER_TESTS[set].letters.includes(letter));
    if (letter === "ب") assert.deepEqual(groups, []); else { assert.equal(groups.length, 1, letter); assert.ok(RULE[groups[0]].includes(noonRule(letter)), letter); assert.match(letterAnswer(groups[0], letter).why, new RegExp(`^${groups[0]}:`, "i")); }
  }
  assert.match(letterAnswer("ikhfa", "ع").why, /^Izhar/); assert.equal(letterAnswer("qalqalah", "م").why, "It does not echo."); assert.match(letterAnswer("heavy", "ر").why, /The vowel decides/);
  for (const letter of LETTER_TESTS.qalqalah.letters) assert.ok(tajweed(letter, "echo").some((part) => part.rule === "echo"), letter);
  for (const letter of LETTER_TESTS.heavy.letters) assert.ok(tajweed(letter, "heavy").some((part) => part.rule === "heavy"), letter);
});

test("the quiz phrases are the guides' own, and the rule engine gives the same answer", () => {
  assert.deepEqual(Object.keys(PHRASES).sort(), RULES.map(({ key }) => key).sort());
  for (const [rule, phrases] of Object.entries(PHRASES)) {
    assert.equal(new Set(phrases.map(([text]) => text)).size, phrases.length); assert.ok(phrases.length >= 12, rule);
    for (const [text, verse, letter] of phrases) {
      assert.ok(guides.includes(`${text}</span> (${verse})`) || guides.includes(`${text} (${verse})`) || (rule === "iqlab" && guides.includes(text)), `${text} ${verse} as in the guide`);
      const { hits } = tajweed(text, "noon"); assert.equal(hits.length, 1, `${text} asks one thing`); assert.equal(hits[0].next.letter, letter, text);
      const plain = "أإؤئ".includes(letter) ? "ء" : letter, expected = letter === "ب" ? "iqlab" : ["izhar", "idgham", "ikhfa"].find((set) => LETTER_TESTS[set].letters.includes(plain));
      assert.equal(expected, rule, text); assert.equal(hits[0].rule, noonRule(letter), text);
    }
  }
});

// 30 Dec 2026: the guides to the meem and to madd have a quiz as well.
test("the quizzes on the meem and on madd ask what their guides teach, and the rule engine agrees", () => {
  const guide = read("supabase/migrations/20261230090000_madd_meem_ghunnah_guides.sql"), stands = (text, verse) => assert.ok(guide.includes(`${text}</span> (${verse})`), `${text} ${verse} as in the guide`);
  for (const [rule, phrases] of Object.entries(MEEM_PHRASES)) {
    assert.ok(phrases.length >= 6, rule);
    for (const [text, verse, letter] of phrases) {
      stands(text, verse); const { hits } = tajweed(text, "meem"); assert.equal(hits.length, 1, `${text} asks one thing`); assert.equal(hits[0].next.letter, letter, text);
      assert.equal(rule, letter === "ب" ? "ikhfa" : letter === "م" ? "idgham" : "izhar", text); assert.equal(hits[0].rule, rule === "izhar" ? "clear" : "nasal", text);
    }
  }
  for (const [rule, phrases] of Object.entries(MADD_PHRASES)) {
    assert.ok(phrases.length >= 4, rule);
    for (const [text, verse] of phrases) {
      stands(text, verse); const kinds = rulesOf(text).map((entry) => entry.rule).filter((name) => /^madd-(muttasil|munfasil|lazim)$/.test(name));
      assert.deepEqual(kinds, rule === "natural" ? [] : [`madd-${rule}`], text);
      assert.ok(tajweed(text, "madd").some((part) => part.rule === "stretch"), text);
    }
  }
  for (const [set, answers] of [["meem", 3], ["madd", 4]]) for (const seed of [1, 2, 99]) {
    const round = QUIZZES[set].round(seed); assert.equal(round.length, 10); assert.equal(new Set(round.map(({ show }) => show)).size, 10, set); assert.equal(new Set(round.map(({ answer }) => answer)).size, answers);
    for (const { answer, options, why, href } of round) { assert.equal(options.length, answers); assert.ok(options.some(({ key }) => key === answer)); assert.ok(why && !/undefined/.test(why)); assert.ok(guide.includes(`'${href.slice(6)}'`)); }
  }
  assert.deepEqual(QUIZZES.madd.round(1), QUIZZES.madd.round(1)); assert.notDeepEqual(QUIZZES.madd.round(2), QUIZZES.madd.round(1));
});

test("a round has ten questions from all four rules, starts the same for everybody and changes afterwards", () => {
  const first = QUIZZES.noon.round(1); assert.equal(first.length, 10); assert.deepEqual(QUIZZES.noon.round(1), first);
  assert.notDeepEqual(QUIZZES.noon.round(2).map(({ show }) => show), first.map(({ show }) => show));
  for (const seed of [1, 2, 3, 99, 4711]) {
    const round = QUIZZES.noon.round(seed); assert.equal(new Set(round.map(({ show }) => show)).size, 10); assert.equal(new Set(round.map(({ answer }) => answer)).size, 4);
    for (const { answer, options, why, href } of round) { assert.ok(options.some(({ key }) => key === answer)); assert.match(why, new RegExp(`^The next letter is \\S+\\. ${answer}:`, "i")); assert.ok(guides.includes(`'${href.slice(6)}'`), href); }
    const signs = QUIZZES.signs.round(seed); assert.equal(signs.length, 8);
    for (const { answer, options } of signs) { assert.equal(options.length, 4); assert.equal(new Set(options.map(({ key }) => key)).size, 4); assert.ok(options.some(({ key }) => key === answer)); }
    assert.equal(new Set(signs.filter(({ verse }) => verse).map(({ answer }) => answer)).size, 4, "four different signs from the page");
  }
});

test("a stop sign in the quiz means what the guide says", () => {
  const BY_MARK = { "\u06d8": "stop", "\u06d7": "rather", "\u06da": "either", "\u06d6": "onward", "\u06db": "one" };
  assert.equal(new Set(SIGNS.filter(([, verse]) => !verse).map(([, , meaning]) => meaning)).size, Object.keys(SIGN_MEANINGS).length);
  for (const [show, verse, meaning] of SIGNS) if (verse) { assert.equal(BY_MARK[show.at(-1)], meaning, show); assert.ok(guides.includes(show), `${show} as in the guide`); }
  const guide = read("supabase/migrations/20261225090000_tajweed_reading_guides.sql");
  const table = Object.fromEntries([...guide.matchAll(/<tr><td>(?:<span lang="ar" dir="rtl">)?([^<]+)(?:<\/span>)?<\/td><td><strong>([^<]+)<\/strong>/g)].map(([, sign, says]) => [sign, says]));
  assert.deepEqual(table, { "م": "Stop.", "قلى": "Better to stop", "ج": "Your choice.", "صلى": "Better to continue", "∴ ∴": "Stop at one, not both.", "لا": "Do not stop here", "س": "A tiny pause without breathing" });
  const SAYS = { stop: /^Stop\.$/, rather: /^Better to stop$/, either: /^Your choice\.$/, onward: /^Better to continue$/, one: /^Stop at one, not both\.$/, never: /^Do not stop here$/, pause: /^A tiny pause without breathing$/ };
  for (const [sign, verse, meaning] of SIGNS) if (!verse) assert.match(table[sign], SAYS[meaning], sign);
});

test("the juz finder agrees with the table of the thirty juz", () => {
  assert.equal(SURAHS.length, 114); assert.equal(new Set(SURAHS.map(([name]) => name)).size, 114);
  SURAHS.forEach(([name, page, juz, last = juz], i) => {
    const before = SURAHS[i - 1]; if (before) { assert.ok(page >= before[1], name); assert.ok(juz >= before[2] && juz <= (before[3] ?? before[2]) + 1, name); }
    const at = pagePlace(page).juz; assert.ok(at === juz || (at === juz + 1 && [62, 121, 201, 502].includes(page)), `${name}: page ${page} is in juz ${at}`); assert.ok(last >= juz && last <= 30, name);
  });
  // A juz that starts inside a surah: that surah spans it. One that starts with a surah: the surah starts there, on that page.
  JUZ_STARTS.forEach(([name, verse, page], i) => { const [s, v] = verse.split(":").map(Number), [surah, first, juz, last = juz] = SURAHS[s - 1]; assert.equal(surah, name); if (v === 1) assert.deepEqual([first, juz], [page, i + 1], name); else assert.ok(juz <= i + 1 && last >= i + 1, `${name} in juz ${i + 1}`); });
  assert.deepEqual(pagePlace(255), { juz: 13, text: "It runs from page 242 to page 261. After page 255 there are 6 pages left." }); assert.deepEqual(pagePlace(62), { juz: 4, text: "It begins on page 62, with Al Imran 3:93, and runs to page 81. The lines above that ayah still belong to juz 3." });
  assert.equal(pagePlace(260).text, "It runs from page 242 to page 261. After page 260 there is one page left."); assert.deepEqual(pagePlace(604), { juz: 30, text: "It runs from page 582 to page 604. Page 604 is its last page." });
  for (const page of [0, 605, 2.5, NaN]) assert.equal(pagePlace(page), null); assert.equal(surahPlace(115), null);
  assert.deepEqual(surahPlace(18), { juz: 15, text: "Al-Kahf begins on page 293 and ends in juz 16." }); assert.deepEqual(surahPlace(67), { juz: 29, text: "Al-Mulk begins on page 562." });
});

test("the calculator gives the numbers of the article's own tables", () => {
  const article = read("supabase/migrations/20261228220000_ramadan_and_reading_time.sql");
  const speeds = [...article.matchAll(/<tr><td>(\d+) minutes? a page, [^<]+<\/td><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)], mulk = [...article.matchAll(/<tr><td>(\d+) minutes<\/td><td>([\d½]+ hours)<\/td><td>([^<]+)<\/td><\/tr>/g)];
  assert.deepEqual([speeds.length, mulk.length], [5, 6]);
  for (const [rows, measure] of [[speeds, "page"], [mulk, "mulk"]]) for (const [, minutes, whole, juz] of rows) { const time = readingTime(Number(minutes), measure, 20); assert.deepEqual([duration(time.whole), duration(time.juz)], [whole, juz], `${minutes} ${measure}`); }
  for (const [daily, at2, at5] of [[15, 81, 202], [30, 41, 101], [60, 21, 51]]) { assert.deepEqual([readingTime(2, "page", daily).days, readingTime(5, "page", daily).days], [at2, at5]); assert.ok(article.includes(`<td>${at2} days</td><td>${at5} days</td>`)); }
  assert.equal(readingTime(0, "page", 20), null); assert.equal(readingTime(2, "page", 0).days, null); assert.equal(duration(readingTime(2, "page", 20).inAMonth), "41 minutes"); assert.equal(duration(61), "1 hour 1 minute");
});

test("the search title of each guide promises the tool, and a title changed by staff stays", async () => {
  const rows = [...titleRows(TITLES), ...titleRows(MORE)];
  // The guides to the meem and to madd were written with their quiz (30 Dec 2026); their titles are checked with the guides.
  assert.deepEqual(rows.map(({ slug }) => slug).sort(), Object.keys(ARTICLE_PRACTICE).filter((slug) => !["madd-rules", "meem-sakinah-rules"].includes(slug)).sort());
  for (const { slug, before, title, description } of rows) {
    assert.ok(guides.includes(`'${before}'`), `${slug}: the title before`); assert.match(title, /Test|Quiz|Finder|Calculator|Check/, slug); assert.ok(title.length <= 60, title); assert.ok(description.length >= 110 && description.length <= 160, slug); assert.doesNotMatch(description, FORM_LETTER);
  }
  const db = new PGlite();
  await db.exec("create table public.blog_posts (slug text unique, locale text default 'en', seo_title text, seo_description text); create table public.courses (slug text primary key, description_html text);");
  const links = [...MORE.matchAll(/\('(hifz-quran|noorani-qaida)', '([^']+)',\s*'([^']+)'\)/g)]; assert.equal(links.length, 2);
  for (const [, slug, before] of links) { assert.ok(guides.includes(before), `${slug}: the link before`); await db.query("insert into public.courses values ($1, $2)", [slug, `<p>Before. ${before} After.</p>`]); }
  for (const { slug, before } of rows) await db.query("insert into public.blog_posts (slug, seo_title, seo_description) values ($1, $2, 'old')", [slug, slug === "quran-stop-signs" ? "Written by staff" : before]);
  for (const sql of [TITLES, MORE, TITLES, MORE]) await db.exec(sql);
  for (const [, slug, , after] of links) { assert.equal((await db.query("select description_html as text from public.courses where slug = $1", [slug])).rows[0].text, `<p>Before. ${after} After.</p>`); const [, path, id] = after.match(/href="\/blog\/([a-z-]+)#([a-z-]+)"/); assert.equal(ARTICLE_PRACTICE[path].id, id); }
  for (const row of (await db.query("select * from public.blog_posts")).rows) { const want = rows.find(({ slug }) => slug === row.slug); assert.deepEqual([row.seo_title, row.seo_description], row.slug === "quran-stop-signs" ? ["Written by staff", "old"] : [want.title, want.description]); }
});

test("the Hifz calculator starts from the article's table and then takes the weeks off into account", () => {
  const article = read("supabase/migrations/20261225234500_older_articles.sql"), row = (label) => article.match(new RegExp(`<tr><td>${label}</td><td>About (\\d+) weeks</td><td>About ([^<]+)</td></tr>`));
  const months = (text) => { const years = Number(text.match(/^(\d+)/)[1]); return years * 12 + (/half/.test(text) ? 6 : Number(text.match(/and (\d+) months/)?.[1] || 0)); };
  for (const { label, lines } of PACES) { const [, juz, whole] = row(label), time = hifzTime({ lines, days: 5 }); assert.equal(Math.round(time.juzInWeeks), Number(juz), label); assert.ok(Math.abs((time.weeks / 52) * 12 - months(whole)) <= 2, `${label}: ${span(time.weeks)} and ${whole}`); }
  assert.equal(span(hifzTime({ lines: 5, days: 5 }).weeks), "7 years"); assert.equal(span(hifzTime({ lines: 5, days: 5, weeksOff: 8 }).weeks), "8 years and 3 months"); assert.equal(span(hifzTime({ lines: 5, days: 5, juz: 1 }).weeks), "12 weeks");
  assert.deepEqual([span(1), span(26), span(27), span(52), span(104), span(121)], ["1 week", "26 weeks", "6 months", "12 months", "2 years", "2 years and 4 months"]);
  assert.deepEqual([juzWords(3.5), juzWords(1), juzWords(0.5), juzWords(0)], ["3½ juz", "1 juz", "½ juz", "less than half a juz"]); assert.equal(revisionADay(3.5), 10);
  assert.equal(hifzTime({ lines: 5, days: 0 }), null); assert.equal(hifzTime({ lines: 5, days: 5, weeksOff: 52 }), null); assert.equal(hifzTime({ lines: 15, days: 7, juz: 1 }).knownAfterAYear, 1); assert.ok(GOALS.every(({ juz }) => juz >= 1 && juz <= 30));
});

test("the starting check uses the article's samples and leads to courses and guides that exist", () => {
  const article = read("supabase/migrations/20261225230000_article_rewrites.sql"), letters = (text) => text.replace(/<[^>]+>/g, "").replace(/[,\s]+/g, " ").trim();
  const samples = [...article.matchAll(/<tr><td>([123])<\/td><td>(.*?)<\/td><td>Qaida, [^<]+<\/td><\/tr>/g)].map(([, , text]) => letters(text));
  assert.deepEqual(START_STEPS.slice(0, 3).map(({ show }) => show), samples);
  // Copied from the Quran text by a script on 29 Dec 2026 and compared with a second source.
  assert.deepEqual(START_STEPS.slice(3).map(({ show, verse }) => [show, verse]), [["\u0648\u064e\u0646\u064e\u0645\u064e\u0627\u0631\u0650\u0642\u064f \u0645\u064e\u0635\u0652\u0641\u064f\u0648\u0641\u064e\u0629\u064c", "88:15"], ["\u0645\u0650\u0646 \u0634\u064e\u0631\u0651\u0650 \u0645\u064e\u0627 \u062e\u064e\u0644\u064e\u0642\u064e", "113:2"]]);
  assert.equal(noonRule("ش"), "nasal"); assert.ok(LETTER_TESTS.ikhfa.letters.includes("ش") && LETTER_TESTS.qalqalah.letters.includes("ق"));
  assert.deepEqual([...START_STEPS.map(({ stuck }) => stuck), "done"].sort(), Object.keys(START_RESULTS).sort());
  for (const [key, { title, text, courses, more }] of Object.entries(START_RESULTS)) {
    for (const words of [title, text]) assert.doesNotMatch(words, FORM_LETTER, key);
    for (const [slug] of courses) assert.ok(["noorani-qaida", "quran-nazara", "hifz-quran", "quran-translation"].includes(slug), slug);
    const [, slug, id] = more[1].match(/^\/blog\/([a-z-]+)(?:#([a-z-]+))?$/); assert.ok(guides.includes(`'${slug}'`), slug); if (id) assert.equal(ARTICLE_PRACTICE[slug].id, id);
  }
  // The trial form understands the short name of a course, and the page hands it over.
  assert.match(read("src/components/site/quick-trial-form.jsx"), /c\.id === course \|\| \(c\.slug && c\.slug === course\)/); assert.match(read("src/app/(site)/free-trial/page.jsx"), /courses=\{courses\.map\(\(\{ id, slug, title \}\)/);
  assert.match(read("src/app/(site)/courses/page.jsx"), /<section id="check-your-level"[\s\S]*?<PracticeBox tool="start"/); for (const page of ["page.jsx", "learn/page.jsx"]) assert.ok(read(`src/app/(site)/${page}`).includes('href="/courses#check-your-level"'), page);
});

