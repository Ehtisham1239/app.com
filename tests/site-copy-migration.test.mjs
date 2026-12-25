import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const sql = readFileSync(new URL("../supabase/migrations/20261225190000_site_copy_and_pictures.sql", import.meta.url), "utf8");
const media = "https://x.supabase.co/storage/v1/object/public/media";
const OLD = {
  "site.identity": { name: "Online Quran College", tagline: "Unlock the wisdom of the Quran with our online Quran college. Explore, learn, and grow with us.", legal_name: "Online Quran College Ltd" },
  "site.hero": { title: "Learn the Quran online with live one-to-one classes", badges: ["a", "b", "c", "d"], eyebrow: "Live 1-on-1 online Quran classes", subtitle: "Personal Quran lessons for children and adults, including Noorani Qaida, Tajweed, Hifz and Arabic. Explore the right course and discuss teacher availability and class times with our admissions team.", primary_label: "Register for free" },
  "site.steps": [{ title: "Book a free trial", text: "Our admissions team reviews your request and contacts you to discuss teacher availability and suitable trial times." }],
  "site.benefits": [{ icon: "badge-percent", title: "Clear monthly packages", text: "Compare published monthly packages by lesson frequency and duration before enrolling." }],
  "site.stats": [{ label: "Live classes", value: "1-on-1" }, { label: "Class slots", value: "AM & PM" }],
  "site.head_code": { head_code: "<!-- Temporary live design fixes (17 Nov 2026): x -->\n<script data-oqc-hotfix=\"brand-and-design\">1</script>" },
};
const STAFF = { "site.identity": { tagline: "Our own line" }, "site.hero": { subtitle: "Our own intro", eyebrow: "Kept" }, "site.steps": [{ title: "Ours", text: "Ours" }], "site.benefits": [{ title: "Ours", text: "Ours" }], "site.stats": [{ label: "Learners", value: "A counted number" }], "site.head_code": { head_code: "<meta name=\"google-site-verification\" content=\"x\">" } };

async function run(settings, { photo, cover }) {
  const db = new PGlite();
  await db.exec(`create table public.settings (key text primary key, value jsonb not null, updated_at timestamptz not null default now());
    create table public.courses (slug text primary key, cover_url text, cover_alt text not null default '');
    create table public.teachers (slug text primary key, photo_url text);
    create table public.pages (slug text primary key, body_html text not null default '');
    create table public.blog_posts (slug text primary key, body_html text not null default '');`);
  for (const [key, value] of Object.entries(settings)) await db.query("insert into public.settings (key, value) values ($1, $2)", [key, JSON.stringify(value)]);
  for (const slug of ["noorani-qaida", "quran-nazara", "hifz-quran", "arabic-language"]) await db.query("insert into public.courses values ($1, $2, 'Old description')", [slug, cover]);
  await db.query("insert into public.teachers values ('aisha', $1), ('saba-urooj', $1)", [photo]);
  await db.query("insert into public.pages values ('editorial-standards', $1), ('privacy-policy', $2)", [
    "<p><em>Last updated: 3 November 2026</em></p><li>Illustrations on the website are AI-generated scenes of online learning. They do not show documented students, teachers or premises.</li><p>One appears only when the reviewer has given permission, shows their first name only, and keeps their words unedited. We never offer incentives.</p>",
    "<p><em>Last updated: 16 November 2026</em></p><p>Text</p>",
  ]);
  await db.query("insert into public.blog_posts values ('quran-translation-tafseer-beginners', $1)", ['<figure><img src="/images/learning/translation-study-r2-800.webp" alt="Adult learner comparing study books and notes during an online Quran translation lesson" loading="lazy"><figcaption>Kept</figcaption></figure>']);
  const state = async () => ({
    article: (await db.query("select body_html from public.blog_posts")).rows[0].body_html,
    settings: Object.fromEntries((await db.query("select key, value from public.settings order by key")).rows.map((r) => [r.key, r.value])),
    courses: Object.fromEntries((await db.query("select * from public.courses order by slug")).rows.map((r) => [r.slug, r])),
    teachers: Object.fromEntries((await db.query("select * from public.teachers order by slug")).rows.map((r) => [r.slug, r.photo_url])),
    pages: Object.fromEntries((await db.query("select * from public.pages order by slug")).rows.map((r) => [r.slug, r.body_html])),
  });
  await db.exec(sql);
  const once = await state();
  await db.exec(sql);
  assert.deepEqual(await state(), once, "a second run changes nothing");
  return once;
}

test("the home page texts, pictures and policies change once", async () => {
  const { settings, courses, teachers, pages, article } = await run(OLD, { photo: `${media}/regenerated/2026-10/blog-adult-beginner-r2-1200.webp`, cover: `${media}/uploads/2026/10/exec-1-a.png` });
  assert.equal(settings["site.identity"].tagline, "Live one-to-one Quran lessons for children and adults, wherever you live.");
  assert.equal(settings["site.identity"].legal_name, "Online Quran College Ltd");
  const hero = settings["site.hero"];
  assert.ok(hero.subtitle.length <= 150, "a longer intro is replaced by the standard line");
  assert.deepEqual(hero.badges, ["3-day free trial on eligible plans", "No card needed on eligible plans"]);
  assert.equal("eyebrow" in hero, false);
  assert.equal(hero.title, OLD["site.hero"].title);
  assert.equal(settings["site.steps"].length, 3);
  assert.match(settings["site.steps"][1].text, /except the Weekend plan starts with 3 days/);
  assert.equal(settings["site.benefits"].length, 6);
  assert.ok([...settings["site.steps"], ...settings["site.benefits"]].every((item) => item.title && item.text && !item.icon));
  assert.deepEqual(settings["site.stats"], []);
  assert.deepEqual(settings["site.head_code"], { head_code: "" });
  for (const slug of ["noorani-qaida", "quran-nazara", "hifz-quran"]) assert.deepEqual(courses[slug], { slug, cover_url: null, cover_alt: "" });
  assert.ok(courses["arabic-language"].cover_url);
  assert.equal(teachers.aisha, null);
  assert.ok(teachers["saba-urooj"], "real portraits stay");
  assert.doesNotMatch(pages["editorial-standards"], /AI-generated|3 November/);
  assert.match(pages["editorial-standards"], /lesson plates drawn for this website/);
  assert.match(pages["editorial-standards"], /keeps their words unedited\. Topics they tapped/);
  assert.match(pages["privacy-policy"], /Last updated: 25 December 2026/);
  const picture = article.match(/<img src="([^"]+)" alt="([^"]+)" width="800" height="533" loading="lazy"><figcaption>Kept/);
  assert.ok(existsSync(new URL(`../public${picture[1]}`, import.meta.url)), picture[1]);
  assert.equal(picture[2], JSON.parse(readFileSync(new URL("../src/lib/image-manifest.json", import.meta.url), "utf8")).find((image) => image.name === "plate-tafseer-notebook").alt);
});

test("anything staff have changed since stays as they left it", async () => {
  const photo = `${media}/uploads/2026/12/aisha.jpg`, cover = `${media}/uploads/2026/12/our-lesson.jpg`;
  const { settings, courses, teachers } = await run(STAFF, { photo, cover });
  assert.deepEqual(settings, STAFF);
  assert.equal(courses["noorani-qaida"].cover_url, cover);
  assert.equal(teachers.aisha, photo);
});
