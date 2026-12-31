// 29 Dec 2026 (owner, written request in chat: work through the open points of the site check and take the result live).
// Articles link a claim to its source, place pages draw the sunset of the whole year, teacher profiles show what their own courses teach.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { CITY_COORDINATES } from "../src/lib/city-coordinates.js";
import { cleanHtml } from "../src/lib/sanitize.js";
import { cityQuestions } from "../src/lib/city-questions.js";
import { LOCATIONS, locationTimeZone } from "../src/lib/locations.js";
import { citySunset, sunsetCurve, sunsetMinutes } from "../src/lib/sunset.js";
import { oneSpelling, quranExamples } from "../scripts/check-quran-quotes.mjs";
import { STATE_SUNSET, US_STATES } from "../src/lib/us-states.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261229170000_sources_where_the_claim_stands.sql");
const [ARTICLES, PAGES] = sql.split("do $m$").slice(1).map((block) => [...block.matchAll(/\('([a-z0-9-]+)', '(after|swap)', \$l\$([\s\S]*?)\$l\$, \$l\$([\s\S]*?)\$l\$\)/g)].map(([, slug, how, place, words]) => ({ slug, how, place, words, result: how === "after" ? place + words : words })));
const EDITS = [...ARTICLES, ...PAGES];
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const outside = (html) => [...html.matchAll(/<a href="(https?:[^"]+)"/g)].map(([, href]) => href.replaceAll("&amp;", "&"));

// A text that holds every place the edits look for, except a place that an earlier edit has just written.
function before(edits) {
  const rows = {}, written = {};
  for (const { slug, place, words } of edits) {
    if (![rows[slug] ?? "", written[slug] ?? ""].some((body) => body.includes(place))) rows[slug] = `${rows[slug] ?? ""}${place}\n`;
    written[slug] = `${written[slug] ?? ""}${words}\n`;
  }
  return rows;
}

async function run({ owner = false } = {}) {
  const db = new PGlite();
  await db.exec("create table public.blog_posts (slug text unique, locale text default 'en', body_html text); create table public.pages (slug text unique, locale text default 'en', body_html text);");
  for (const [table, edits] of [["blog_posts", ARTICLES], ["pages", PAGES]]) for (const [slug, body] of Object.entries(before(edits))) await db.query(`insert into public.${table} (slug, body_html) values ($1, $2)`, [slug, owner ? "Written by the owner" : body]);
  await db.exec(sql);
  const all = async () => [...(await db.query("select slug, body_html from public.blog_posts order by slug")).rows, ...(await db.query("select slug, body_html from public.pages order by slug")).rows];
  const once = await all();
  await db.exec(sql);
  assert.deepEqual(await all(), once, "a second run changes nothing");
  return Object.fromEntries(once.map(({ slug, body_html }) => [slug, body_html]));
}

test("the migration names a hundred articles, and every edit was read", () => {
  assert.equal(ARTICLES.length, 161); assert.equal(PAGES.length, 14);
  assert.equal(new Set(ARTICLES.map(({ slug }) => slug)).size, 104);
  for (const { slug, place, words } of EDITS) { assert.ok(place.length >= 12, `${slug}: ${place}`); assert.ok(words.trim(), slug); }
});

test("every edit lands once, and a text the owner has rewritten stays as it is", async () => {
  const rows = await run();
  for (const { slug, result } of EDITS) assert.ok(rows[slug].includes(result) || EDITS.some((later) => later.slug === slug && later.result !== result && result.includes(later.place)), `${slug}: ${result.slice(0, 90)}`);
  for (const [slug, body] of Object.entries(await run({ owner: true }))) assert.equal(body, "Written by the owner", slug);
});

test("a source is an official page, a study or the text itself, and the link says what it shows", () => {
  const HOSTS = /^(?:educationendowmentfoundation\.org\.uk|www\.ucl\.ac\.uk|www\.cdc\.gov|support\.zoom\.com|www\.bdadyslexia\.org\.uk|consumer\.ftc\.gov|www\.gov\.uk|aifs\.gov\.au|www\.esafety\.gov\.au|www\.nist\.gov|www\.govt\.nz|transport\.ec\.europa\.eu|www\.nsw\.gov\.au|www\.dpac\.tas\.gov\.au|www2\.gov\.bc\.ca|www\.alberta\.ca|www\.gov\.mb\.ca|www\.australia\.com|moneysmart\.gov\.au|(?:www\.)?moe\.gov\.ae|doi\.org|journals\.sagepub\.com|corpus\.quran\.com|quranenc\.com|github\.com)$/;
  const links = EDITS.flatMap(({ slug, words }) => outside(words).map((href) => ({ slug, href })));
  assert.ok(links.length >= 100, String(links.length));
  for (const { slug, href } of links) { assert.match(new URL(href).host, HOSTS, slug); assert.match(href, /^https:/, slug); }
  // GitHub only for the two classical poems on Tajweed.
  for (const { href } of links.filter(({ href }) => href.includes("github.com"))) assert.match(href, /^https:\/\/github\.com\/OpenITI\/\w+\/blob\/master\/data\/(?:0833IbnJazari|1208SulaymanJamzuriAffandi)\//);
  for (const { slug, words } of EDITS) for (const [, label] of words.matchAll(/<a href="[^"]+">([\s\S]*?)<\/a>/g)) assert.doesNotMatch(text(label), /^(?:here|this|link|source|click)$/i, slug);
});

test("the new words are plain, and the site shows their tables, links and Arabic", () => {
  for (const { slug, words } of EDITS) {
    assert.doesNotMatch(text(words), FORM_LETTER, slug);
    // One edit ends with the opening tag of the next heading, whose words already stand in the article. On its own that
    // heading is empty, and empty headings are dropped since 31 Dec 2026, so it gets a word here.
    const shown = cleanHtml(/<h[2-4]>\s*$/.test(words) ? `${words}x` : words);
    for (const tag of ["<table", "<th scope", "<a href", "<li", "<h2", "<h3", 'lang="ar"']) assert.equal(shown.split(tag).length, words.split(tag).length, `${slug}: ${tag}`);
    // Arabic outside a span would be read from the wrong side.
    const plain = words.replace(/<span lang="ar" dir="rtl">[\s\S]*?<\/span>/g, "");
    if (!EDITS.some((edit) => edit.slug === slug && edit.how === "swap" && edit.words === words)) assert.doesNotMatch(plain, /[\u0621-\u064a]{2,}/, slug);
  }
});

test("the check of the Quran examples finds a wrong verse and accepts the signs of another print", () => {
  const quran = [{ id: 1, verses: [{ id: 1, text: "بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ" }, { id: 2, text: "ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ" }] }];
  const [right, wrong] = quranExamples('<p><span lang="ar" dir="rtl">ٱلْحَمْدُ لِلَّهِ</span> (1:2) and <span lang="ar" dir="rtl">ٱلْحَمْدُ</span> (1:1)</p>', quran);
  assert.deepEqual([right.verse, right.found, wrong.verse, wrong.found], ["1:2", true, "1:1", false]);
  assert.deepEqual(quranExamples("<p>سكتة (1:1)</p>", quran), [], "the name of a sign is not a quotation");
  assert.equal(oneSpelling("خَوۡفِۭ"), oneSpelling("خَوْفٍ"));
  assert.notEqual(oneSpelling("خَوْفٍ"), oneSpelling("خَوْفٌ"));
  assert.match(sql, /a program compared the 318 examples from the Quran/);
});

test("the sunset line breaks where the clocks change and agrees with the table", () => {
  const breaks = (city, zone) => sunsetCurve(CITY_COORDINATES[city], zone, 2027).parts.slice(1).map(([[day]]) => new Date(Date.UTC(2027, 0, 1 + day)).toISOString().slice(5, 10));
  assert.deepEqual(breaks("united-kingdom/london", "Europe/London"), ["03-28", "10-31"]);
  assert.deepEqual(breaks("united-states/new-york", "America/New_York"), ["03-14", "11-07"]);
  assert.deepEqual(breaks("australia/sydney", "Australia/Sydney"), ["04-04", "10-03"]);
  assert.deepEqual(breaks("united-arab-emirates/dubai", "Asia/Dubai"), []);
  const { earliest, latest, months } = sunsetCurve(CITY_COORDINATES["united-kingdom/london"], "Europe/London", 2027);
  assert.equal(months.length, 12);
  assert.equal(Math.round(months[5] / 5) * 5, sunsetMinutes(CITY_COORDINATES["united-kingdom/london"], "Europe/London", 2027, 6, 15));
  assert.ok(earliest[1] < 960 && latest[1] > 1275);
  assert.equal(sunsetCurve([78.22, 15.65], "Arctic/Longyearbyen", 2027), null, "no line where the sun does not set for months");
});

test("a 4:30 pm lesson runs into Maghrib while the sun sets before 5 pm, and the season is named", () => {
  const season = (country, city, zone) => citySunset(country, city, zone, "en-GB", 2027).before5;
  assert.deepEqual(season("united-kingdom", "london", "Europe/London"), { from: "31 October", to: "6 February", short: ["31 Oct", "6 Feb"] });
  const { from, to } = season("australia", "sydney", "Australia/Sydney"); assert.deepEqual([from, to], ["20 May", "7 July"]);
  assert.equal(season("united-arab-emirates", "dubai", "Asia/Dubai"), null);
  assert.equal(season("australia", "brisbane", "Australia/Brisbane"), null, "about 5:00 pm at the earliest, and not before");
  const minutes = (month, day) => sunsetMinutes(CITY_COORDINATES["united-kingdom/london"], "Europe/London", 2027, month, day);
  assert.ok(minutes(2, 6) <= 1020 && minutes(2, 8) >= 1020 && minutes(10, 30) > 1020 && minutes(10, 31) < 1020);
});

test("a city page answers with the sunsets of that city, and the Ramadan question leaves after the month", () => {
  const before = new Date("2026-12-29T12:00:00Z"), after = new Date("2027-03-11T00:00:00Z");
  const said = new Set();
  for (const country of LOCATIONS) for (const city of country.cities) {
    const sunset = citySunset(country.slug, city.slug, locationTimeZone(country, city), "en-GB", 2027), [hour, iftar] = cityQuestions(city.name, sunset, before);
    assert.match(hour.question, new RegExp(`works in ${city.name}\\?$`));
    // 4:30 pm is offered for the whole year only where the lesson ends ten minutes before the earliest sunset.
    if (/4 pm or 4:30 pm, all year/.test(hour.answer)) assert.ok(sunset.earliest.minutes >= 1030, city.name);
    if (/^A half-hour lesson at 4 pm/.test(hour.answer)) assert.ok(sunset.earliest.minutes >= 1000, city.name);
    assert.ok(iftar.answer.includes(sunset.rows[1].sunset) && iftar.answer.includes(sunset.rows[2].sunset) && /mosque/.test(iftar.answer), city.name);
    assert.equal(cityQuestions(city.name, sunset, after).length, 1);
    said.add(hour.answer.replaceAll(city.name, "")); for (const { answer } of [hour, iftar]) assert.doesNotMatch(answer, FORM_LETTER);
  }
  assert.ok(said.size >= 60, `${said.size} different answers`);
  assert.deepEqual(cityQuestions("Nowhere", null), []);
  assert.match(read("src/components/site/location-page.jsx"), /const faqs = city \? \[\s+\.\.\.cityQuestions\(/);
});

test("every city, country, US state and Australian region shows the drawing with words beside it", () => {
  const chart = read("src/components/site/sunset-year.jsx");
  assert.match(chart, /role="img" aria-label=\{label\}/);
  assert.match(chart, /<figcaption/);
  assert.doesNotMatch(chart, /"use client"|useState|<img/, "drawn on the server, no script and no picture file");
  const facts = read("src/components/site/location-time-facts.jsx");
  assert.match(facts, /<SunsetYear name=\{clock\}/); assert.match(facts, /: <CountrySunsetFacts country=\{country\}/);
  assert.match(read("src/components/site/location-page.jsx"), /\{hub && <CountrySunset /);
  assert.deepEqual(Object.keys(STATE_SUNSET).sort(), US_STATES.map(({ slug }) => slug).sort());
  for (const { slug, timezone } of US_STATES) assert.ok(sunsetCurve(STATE_SUNSET[slug].coordinates, timezone, 2027), slug);
});

test("a teacher's profile shows the outline of that teacher's own courses", () => {
  const page = read("src/app/(site)/teachers/[slug]/page.jsx");
  assert.match(page, /getCourse\(course\.href\.split\("\/"\)\.pop\(\)\)/);
  assert.match(page, /c\.modules\.map\(\(m\) => <li key=\{m\.id\}><strong>\{m\.title\}\.<\/strong> \{m\.objectives\}<\/li>\)/);
  assert.match(page, /\{lessonFact\(plans\)\}/, "the length and the number of lessons come from the published plans");
});

test("the trial video page answers what families ask before the form, with the facts of the trial", () => {
  const page = read("src/app/(site)/trial-video/page.jsx");
  const answers = [...page.matchAll(/\{ question: "([^"]+\?)", answer: "([^"]+)" \}/g)];
  assert.equal(answers.length, 4);
  for (const [, , answer] of answers) { assert.ok(answer.split(" ").length <= 45, answer); assert.doesNotMatch(answer, FORM_LETTER); }
  assert.match(answers[0][2], /3 days/); assert.match(page, /href="\/reviews"/); assert.match(page, /href="\/teachers"/);
  // One page holds the player and its structured data; the others only lead to it.
  const link = read("src/components/site/trial-video-link.jsx");
  assert.match(link, /href="\/trial-video"/); assert.doesNotMatch(link, /VideoObject|<video/);
  for (const path of ["at-a-glance", "faq"]) assert.match(read(`src/app/(site)/${path}/page.jsx`), /<TrialVideoLink /);
});
