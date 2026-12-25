import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { cleanHtml } from "../src/lib/sanitize.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261225160000_article_internal_links.sql");
const edits = [...sql.matchAll(/\('([a-z0-9-]+)',\s+\$l\$([\s\S]*?)\$l\$,\s+\$l\$([\s\S]*?)\$l\$\)/g)].map(([, slug, before, after]) => ({ slug, before, after }));
const links = (html) => [...html.matchAll(/<a href="([^"]+)">([^<]+)<\/a>/g)].map(([, href, label]) => ({ href, label }));

test("every edit adds a described link to another page and keeps the sentence", () => {
  assert.equal(edits.length, 47);
  for (const { slug, before, after } of edits) {
    if (before.startsWith("href=")) { assert.equal(after, 'href="/pricing"'); continue; }
    const added = links(after);
    assert.ok(added.length, slug);
    for (const { href, label } of added) {
      assert.match(href, /^\/(?:blog\/[a-z0-9-]+|locations\/[a-z-]+\/[a-z-]+)$/, `${slug} ${href}`);
      assert.notEqual(href, `/blog/${slug}`, "an article never links to itself");
      assert.doesNotMatch(label, /^(?:this|here|click|read more|article)/i, `${slug}: ${label}`);
      assert.equal(label, label.trim());
    }
    assert.equal(cleanHtml(`<p>${after.replace(/^<strong>/, "").replace(/<\/?p>|<strong>/g, "")}</p>`).includes("target="), false, "links stay in the same tab");
  }
});

test("edits run once, only on matching published text", async () => {
  const db = new PGlite();
  await db.exec("create table public.blog_posts (slug text, locale text default 'en', status text default 'published', seo_title text, body_html text)");
  const bySlug = new Map();
  for (const edit of edits) bySlug.set(edit.slug, [...(bySlug.get(edit.slug) || []), edit]);
  for (const [slug, list] of bySlug) await db.query("insert into public.blog_posts (slug, body_html) values ($1, $2)", [slug, list.map((edit) => edit.before).join("\n")]);
  await db.query("insert into public.blog_posts (slug, body_html, status) values ('makharij-explained-for-beginners', $1, 'draft')", [bySlug.get("makharij-explained-for-beginners")[0].before]);
  await db.query("insert into public.blog_posts (slug, body_html, seo_title) values ('online-quran-pronunciation-lessons', '<p>Rewritten by staff.</p>', 'Online Quran Pronunciation Lessons: What Should Students Look For?')");
  await db.exec(sql);
  const once = (await db.query("select * from public.blog_posts order by slug, status")).rows;
  await db.exec(sql);
  assert.deepEqual((await db.query("select * from public.blog_posts order by slug, status")).rows, once);
  for (const { slug, after } of edits) assert.ok(once.find((row) => row.slug === slug && row.status === "published").body_html.includes(after), slug);
  assert.equal(once.find((row) => row.status === "draft").body_html, bySlug.get("makharij-explained-for-beginners")[0].before);
  const pronunciation = once.find((row) => row.slug === "online-quran-pronunciation-lessons");
  assert.equal(pronunciation.body_html, "<p>Rewritten by staff.</p>");
  assert.ok(pronunciation.seo_title.length <= 60);
});

// Ported from #516: a trial link needs the time zone only when a lesson date was chosen, because the form works it out from the city.
test("trial links carry a time zone only with a chosen lesson date", () => {
  const schedule = read("src/components/site/location-schedule.jsx");
  assert.doesNotMatch(schedule, /query\.set\("lesson_timezone"/);
  assert.match(schedule, /result \? \{ lesson_date: date, lesson_time: time, lesson_timezone: place\.timezone \}/);
  assert.doesNotMatch(read("src/app/(site)/locations/australia/states/[state]/page.jsx"), /lesson_timezone/);
});
