import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { COURSE_QUESTIONS } from "../src/lib/course-support.js";
import { splitStateBody } from "../src/lib/us-states.js";
import { cleanHtml } from "../src/lib/sanitize.js";

const sql = readFileSync(new URL("../supabase/migrations/20261225210000_plain_copy.sql", import.meta.url), "utf8");
// The old sentence each change waits for, read from the migration itself.
const guards = (table, column) => [...sql.matchAll(new RegExp(`update public\\.${table} set[\\s\\S]*?where slug = '([a-z0-9-]+)' and position\\(\\$oqc\\$([\\s\\S]*?)\\$oqc\\$ in ${column}\\) > 0;`, "g"))].map((m) => [m[1], m[2]]);
const PAGES = guards("pages", "body_html"), COURSES = guards("courses", "description_html");
const FAQS = [...sql.matchAll(/^ {2}\(\$oqc\$(.*?)\$oqc\$, \$oqc\$(.*?)\$oqc\$, \$oqc\$(.*?)\$oqc\$, \$oqc\$(.*?)\$oqc\$\)/gm)].map(([, question, start, newQuestion, newAnswer]) => ({ question, start, newQuestion, newAnswer }));
const boiler = (place, currency) => `<h2>Quran learning from home in ${place}</h2><p>Tell our coordinator your city. We will help arrange a teacher and an online trial suitable for your family.</p><p>Request approved fees in ${currency} before enrolling.</p>`;

async function run({ edited = false } = {}) {
  const db = new PGlite();
  await db.exec(`create table public.settings (key text primary key, value jsonb not null);
    create table public.pricing_plans (name text primary key, features text[] not null);
    create table public.pages (slug text primary key, excerpt text not null default 'old', body_html text not null, seo_noindex boolean not null default false);
    create table public.courses (slug text primary key, summary text not null default 'old', description_html text not null default '', seo_description text);
    create table public.faqs (question text primary key, answer text not null);`);
  const set = (key, value) => db.query("insert into public.settings values ($1, $2)", [key, JSON.stringify(value)]);
  await set("site.hero", { title: edited ? "Our own headline" : "Learn the Quran online with live one-to-one classes", badges: edited ? ["Ours"] : ["3-day free trial on eligible plans", "No card needed on eligible plans"], subtitle: "Kept" });
  await set("site.identity", { name: "OQC", description: edited ? "Ours" : "Classes, with teacher preferences and flexible timings. Teacher availability is confirmed before enrolment." });
  await set("site.announcement", { text: edited ? "Ours" : "3-day free trial on eligible plans — Weekend plan excluded. No card needed for eligible plans.", link: "/free-trial" });
  await set("site.contact", { phone: "Kept", hours: edited ? "Ours" : "Send enquiries anytime; coordinators confirm response times and available class slots" });
  await set("site.forms", { consent_text: "Kept", contact_success: edited ? "Ours" : "Thank you — your message has reached our team. Our coordinator will review it and contact you using the details you provided." });
  await db.query("insert into public.pricing_plans values ('Package 1', $1), ('Weekend', '{Ideal for busy weekdays}')", ['{"2 classes a week","Teacher availability confirmed before enrolment","3-day free trial"}']);
  for (const [slug, guard] of PAGES) await db.query("insert into public.pages (slug, body_html) values ($1, $2)", [slug, edited ? "<p>Rewritten by staff</p>" : `<p>Before. ${guard} After.</p>`]);
  await db.query("insert into public.pages (slug, body_html, seo_noindex) values ('locations-germany', $1, true), ('locations-france-paris', $2, true), ('locations-united-kingdom-bradford', '<h2>Preparing for online Quran lessons in Bradford</h2><p>Ask for approved GBP fees.</p>', true), ('locations-norway', '<p>A guide our own team wrote for Oslo.</p>', true), ('locations-united-states-chicago', '<p>Open city guide</p>', false)", [boiler("Germany", "EUR"), boiler("Paris, France", "EUR")]);
  for (const [slug, guard] of COURSES) await db.query("insert into public.courses (slug, description_html) values ($1, $2)", [slug, edited ? "<p>Staff text</p>" : `<p>${guard}</p>`]);
  await db.query("insert into public.courses (slug, summary, seo_description) values ('english-tuition', 'Live one-to-one online english tuition with a qualified tutor.', 'Book one-to-one online english tuition.')");
  for (const { question, start } of FAQS) await db.query("insert into public.faqs values ($1, $2)", [question, edited ? "An answer staff changed" : `${start} and so on`]);
  const read = async () => ({
    settings: Object.fromEntries((await db.query("select * from public.settings")).rows.map((r) => [r.key, r.value])),
    plans: (await db.query("select * from public.pricing_plans order by name")).rows,
    pages: Object.fromEntries((await db.query("select * from public.pages")).rows.map((r) => [r.slug, r])),
    courses: Object.fromEntries((await db.query("select * from public.courses")).rows.map((r) => [r.slug, r])),
    faqs: Object.fromEntries((await db.query("select * from public.faqs")).rows.map((r) => [r.question, r.answer])),
  });
  await db.exec(sql);
  const once = await read();
  await db.exec(sql);
  assert.deepEqual(await read(), once, "a second run changes nothing");
  return once;
}

test("the plain texts replace the old ones once, and the pages all stay", async () => {
  assert.equal(PAGES.length, 8);
  assert.equal(COURSES.length, 6);
  assert.equal(FAQS.length, 26);
  const { settings, plans, pages, courses, faqs } = await run();
  assert.match(settings["site.hero"].title.toLowerCase(), /learn quran online/, "the home page keeps its main search phrase");
  assert.equal(settings["site.hero"].subtitle, "Kept");
  assert.deepEqual(settings["site.hero"].badges, ["3 days free on every plan except Weekend", "No card needed"]);
  assert.equal(settings["site.forms"].consent_text, "Kept");
  assert.deepEqual(settings["site.announcement"], { text: "Three days of free lessons on every plan except Weekend. No card needed.", link: "/free-trial" });
  assert.deepEqual(settings["site.contact"], { phone: "Kept", hours: "We agree the hour with you. Write to us at any time." });
  assert.deepEqual(plans[0].features, ["2 classes a week", "You can ask for a female teacher", "3-day free trial"]);
  for (const [slug] of PAGES) {
    const { excerpt, body_html } = pages[slug];
    assert.ok(excerpt.length > 60 && excerpt.length < 200, slug);
    assert.ok(body_html.length > 1500, slug);
    assert.equal(cleanHtml(body_html).match(/<h2/g).length, body_html.match(/<h2/g).length, `${slug} survives the sanitizer`);
  }
  assert.equal(Object.keys(pages).length, PAGES.length + 5, "no page is removed");
  for (const slug of ["locations-germany", "locations-france-paris", "locations-united-kingdom-bradford"]) assert.equal(pages[slug].body_html, "", slug);
  assert.match(pages["locations-norway"].body_html, /our own team/);
  assert.match(pages["locations-united-states-chicago"].body_html, /Open city guide/);
  for (const [slug] of COURSES) assert.ok(courses[slug].description_html.length > 600, slug);
  assert.match(courses["english-tuition"].summary, /online English tuition/);
  const asked = Object.entries(faqs).map(([question, answer]) => [question, answer]);
  for (const rows of Object.values(COURSE_QUESTIONS)) for (const row of rows) assert.ok(asked.some(([q, a]) => q === row[0] && a === row[1]), row[0]);
});

test("state pages keep their towns, their questions and dated school sources", () => {
  const body = (slug) => { const before = sql.slice(0, sql.indexOf(`$oqc$\nwhere slug = '${slug}'`)); return before.slice(before.lastIndexOf("body_html = $oqc$") + 17); };
  for (const [slug, towns] of [["locations-united-states-maryland", ["Baltimore", "Silver Spring", "Rockville", "Gaithersburg", "College Park"]], ["locations-united-states-massachusetts", ["Boston", "Worcester", "Springfield", "Cambridge", "Quincy"]]]) {
    const html = body(slug), { faq, sections } = splitStateBody(cleanHtml(html));
    for (const town of towns) assert.ok(html.includes(town), `${slug}: ${town}`);
    assert.equal(faq.faqs.length, 5, slug);
    assert.ok(sections.length >= 7, slug);
    assert.match(html, /checked on December 25, 2026/);
    assert.match(html, /no classroom/, "online only");
  }
});

test("texts staff have changed since are left alone", async () => {
  const { settings, pages, courses, faqs } = await run({ edited: true });
  assert.equal(settings["site.hero"].title, "Our own headline");
  assert.deepEqual(settings["site.hero"].badges, ["Ours"]);
  for (const key of ["site.identity", "site.announcement", "site.contact", "site.forms"]) assert.ok(Object.values(settings[key]).includes("Ours"), key);
  for (const [slug] of PAGES) assert.equal(pages[slug].body_html, "<p>Rewritten by staff</p>");
  for (const [slug] of COURSES) assert.equal(courses[slug].description_html, "<p>Staff text</p>");
  for (const { question } of FAQS) assert.equal(faqs[question], "An answer staff changed");
});
