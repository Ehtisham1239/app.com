import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { articleQuestionAnswers } from "../src/lib/article-answers.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sql = read("supabase/migrations/20261222070000_semrush_internal_links.sql");
const pairs = [...sql.matchAll(/\('([a-z0-9-]+)', '([a-z0-9-]+)', \d+\)/g)].map(([, source, target]) => [source, target]);

test("related guides are linked once, only to published articles, and stay out of FAQ answers", async () => {
  const db = new PGlite();
  await db.exec("create table public.blog_posts (id uuid default gen_random_uuid(), slug text, locale text default 'en', title text, status text default 'published', body_html text)");
  const faq = '<p>Intro <a href="/pricing/">fees</a></p><h2>Questions</h2><h3>Are lessons live?</h3><p>Yes, live.</p>';
  for (const slug of new Set(pairs.flat())) await db.query("insert into public.blog_posts (slug, title, body_html, status) values ($1, $2, $3, $4)", [slug, `${slug} & more`, faq, slug === "online-quran-lessons-uae-families" ? "draft" : "published"]);
  await db.exec(sql);
  const first = (await db.query("select slug, body_html from public.blog_posts order by slug")).rows;
  await db.exec(sql);
  assert.deepEqual((await db.query("select slug, body_html from public.blog_posts order by slug")).rows, first);
  const body = Object.fromEntries(first.map((row) => [row.slug, row.body_html]));
  for (const [source, target] of pairs) {
    assert.notEqual(source, target);
    assert.equal(body[source].split(`/blog/${target}"`).length - 1, target === "online-quran-lessons-uae-families" ? 0 : 1, `${source} -> ${target}`);
  }
  for (const html of Object.values(body)) {
    assert.doesNotMatch(html, /\/pricing\/"/);
    assert.doesNotMatch(JSON.stringify(articleQuestionAnswers(html)), /Read next|& more/);
  }
});

test("trial links carry a time zone only with a chosen lesson date", () => {
  assert.doesNotMatch(read("src/components/site/location-schedule.jsx"), /query\.set\("lesson_timezone"/);
  assert.match(read("src/components/site/location-schedule.jsx"), /result \? \{ lesson_date: date, lesson_time: time, lesson_timezone: place\.timezone \}/);
  assert.doesNotMatch(read("src/app/(site)/locations/australia/states/[state]/page.jsx"), /lesson_timezone/);
});
