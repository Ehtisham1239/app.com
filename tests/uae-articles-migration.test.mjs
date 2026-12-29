import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";
import { CITY_COORDINATES } from "../src/lib/city-coordinates.js";
import { JUZ_STARTS, MUSHAF_PAGES } from "../src/lib/juz.js";
import { sunsetMinutes } from "../src/lib/sunset.js";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261229200000_two_uae_articles.sql");
const field = (block, name) => block.match(new RegExp(`(?<![a-z_])${name} = \\$oqc\\$([\\s\\S]*?)\\$oqc\\$`))[1];
const ARTICLES = sql.split(/(?=update public\.blog_posts set title)/).slice(1).map((block) => ({
  slug: block.match(/where slug = '([a-z0-9-]+)'/)[1], md5: block.match(/md5\(body_html\) = '([0-9a-f]{32})'/)[1], block,
  ...Object.fromEntries(["title", "excerpt", "seo_title", "seo_description", "body_html"].map((name) => [name, field(block, name)])),
}));
const [hifz, families] = ["online-hifz-classes-uae-routine", "online-quran-lessons-uae-families"].map((slug) => ARTICLES.find((article) => article.slug === slug));
const md5 = (text) => createHash("md5").update(text).digest("hex");
const text = (html) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");

test("an article changes only while its text is the one that was read, and the UAE page names both", async () => {
  const db = new PGlite();
  await db.exec("create table public.blog_posts (slug text primary key, title text, excerpt text, seo_title text, seo_description text, reading_minutes int, body_html text); create table public.pages (slug text primary key, body_html text)");
  for (const { slug } of ARTICLES) await db.query("insert into public.blog_posts (slug, title, body_html) values ($1, 'Old title', '<p>Read.</p>')", [slug]);
  const hub = '<li><a href="/blog/online-quran-lessons-uae-families">Online Quran lessons for families in the UAE</a>: a planning guide</li><li><a href="/blog/online-hifz-classes-uae-routine">Online Hifz classes in the UAE</a>: building a memorisation routine</li>';
  await db.query("insert into public.pages values ('locations-united-arab-emirates', $1), ('locations-canada', $1)", [hub]);
  await db.exec(sql);
  for (const article of ARTICLES) assert.notEqual(article.md5, md5(article.body_html), "the checksum is that of the old text");
  assert.ok((await db.query("select title from public.blog_posts")).rows.every((row) => row.title === "Old title"), "an article somebody has edited since is left alone");
  for (const article of ARTICLES) await db.exec(article.block.split("\n-- The UAE page")[0].replace(article.md5, md5("<p>Read.</p>")));
  for (const row of (await db.query("select * from public.blog_posts")).rows) {
    const article = ARTICLES.find(({ slug }) => slug === row.slug);
    assert.deepEqual([row.title, row.excerpt, row.seo_title, row.seo_description, row.body_html, row.reading_minutes], [article.title, article.excerpt, article.seo_title, article.seo_description, article.body_html, 4]);
  }
  const pages = Object.fromEntries((await db.query("select * from public.pages")).rows.map((row) => [row.slug, row.body_html]));
  assert.match(pages["locations-united-arab-emirates"], /what happens in July<\/li>.*Juz Amma between Eid and the summer<\/li>/);
  assert.equal(pages["locations-canada"], hub);
});

test("both are plain, fit in search results and lead to pages that exist", () => {
  const known = new Set([...read("src/lib/article-resources.js").matchAll(/^ {2}"([a-z0-9-]+)": "/gm)].map((m) => m[1]));
  for (const { slug, title, excerpt, seo_title, seo_description, body_html } of ARTICLES) {
    assert.ok(title.length <= 75 && excerpt.length <= 170 && seo_title.length <= 60 && seo_description.length >= 120 && seo_description.length <= 155, slug);
    assert.doesNotMatch(text(`${title} ${excerpt} ${seo_description} ${body_html}`), FORM_LETTER, slug);
    assert.doesNotMatch(body_html, /licen[cs]|\boffice\b|guarantee|AED\s?\d/i, slug);
    assert.match(body_html, /We teach online only|we teach online only/, slug);
    for (const [, path] of body_html.matchAll(/href="([^"]+)"/g)) {
      if (path.startsWith("/blog/")) assert.ok(known.has(path.slice(6)), path);
      else if (path.startsWith("https:")) assert.match(path, /^https:\/\/(?:www\.)?moe\.gov\.ae\//, "school dates link to the Ministry of Education");
      else assert.match(path, /^\/(?:courses\/[a-z-]+|pricing|free-trial|ramadan-2027|locations\/united-arab-emirates)(?:\?[a-zA-Z=+&;]+)?$/, path);
    }
    assert.ok(articleQuestionAnswers(body_html).length >= 4, `${slug}: the questions are found`);
  }
});

test("the numbers in the Hifz plan add up", () => {
  const [name, , page] = JUZ_STARTS.at(-1);
  assert.deepEqual([name, MUSHAF_PAGES - page + 1], ["An-Naba", 23], "Juz Amma has 23 pages");
  const weeks = (Date.UTC(2027, 6, 5) - Date.UTC(2027, 2, 15)) / 604800000;
  assert.equal(weeks - 2, 14, "sixteen school weeks from 15 March to 2 July, less spring break and Eid al-Adha");
  assert.ok(14 * 25 >= 23 * 15 && (14 * 15) / 15 === 14, "five lines a day fill 23 pages, three lines fourteen");
  assert.match(text(hifz.body_html), /210 lines, or 14 pages .* 350 lines, or 23 pages/);
  const days = Array.from({ length: 365 }, (_, i) => new Date(Date.UTC(2027, 0, 1 + i)));
  for (const city of Object.keys(CITY_COORDINATES).filter((key) => key.startsWith("united-arab-emirates/"))) {
    const sunsets = days.map((day) => sunsetMinutes(CITY_COORDINATES[city], "Asia/Dubai", 2027, day.getUTCMonth() + 1, day.getUTCDate()));
    assert.ok(Math.min(...sunsets) >= 17 * 60 + 5, `${city}: a lesson from 4:30 to 5 pm ends before Maghrib`);
    assert.ok(Math.max(...sunsets) <= 19 * 60 + 25, `${city}: a lesson at 7:30 pm begins after Maghrib`);
  }
});

test("the summer times are those of the time zones in July", () => {
  const clock = (zone, hour, minute = 0) => new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", minute: "2-digit" }).format(Date.UTC(2027, 6, 14, hour - 4, minute)).toLowerCase().replace(/\s/g, " ").replace(":00", "");
  for (const [zone, row] of [["Africa/Cairo", "Cairo, Amman, Beirut"], ["Asia/Amman", "Cairo, Amman, Beirut"], ["Asia/Beirut", "Cairo, Amman, Beirut"], ["Asia/Karachi", "Karachi, Lahore, Islamabad"], ["Asia/Kolkata", "Delhi, Hyderabad, Kochi"], ["Asia/Dhaka", "Dhaka"], ["Asia/Manila", "Manila"], ["Europe/London", "London"], ["America/Toronto", "Toronto"]])
    assert.ok(families.body_html.includes(`<td>${row}</td><td>${clock(zone, 17)}</td>`), `${row}: ${clock(zone, 17)}`);
  assert.deepEqual(["Asia/Karachi", "Asia/Kolkata", "Africa/Cairo", "Europe/London"].map((zone) => clock(zone, 16, 30)), ["5:30 pm", "6 pm", "3:30 pm", "1:30 pm"]);
  assert.match(hifz.body_html, /half past five in Karachi, six o’clock in Kerala, half past three in Cairo and half past one in London/);
});
