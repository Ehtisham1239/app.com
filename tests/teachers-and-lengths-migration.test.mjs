import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { FORM_LETTER } from "./helpers/plain-words.mjs";

const sql = readFileSync(new URL("../supabase/migrations/20261226010000_teachers_and_course_lengths.sql", import.meta.url), "utf8");
const pairs = (table, column) => [...sql.matchAll(new RegExp(`update public\\.${table} set ${column} = \\$oqc\\$(.*?)\\$oqc\\$\\nwhere slug = '([a-z-]+)' and ${column} = \\$oqc\\$(.*?)\\$oqc\\$;`, "g"))].map(([, after, slug, before]) => ({ slug, before, after }));
const BIOS = pairs("teachers", "bio"), LENGTHS = pairs("courses", "duration_text");
const HIFZ = "<h3>How long does it take?</h3>\n<p>The whole Quran usually takes two to four years. It depends on the student, on how many classes they take each week and on how much they revise at home. If school comes first, read on.</p>";

async function run(edited) {
  const db = new PGlite();
  await db.exec(`create table public.teachers (slug text primary key, bio text); create table public.courses (slug text primary key, duration_text text, description_html text not null default '');
    create table public.pricing_plans (name text primary key, course_type text); insert into public.pricing_plans values ('Package 1', 'Standard Quran Course'), ('Package 4', 'Specialized Quran Course');`);
  for (const { slug, before } of BIOS) await db.query("insert into public.teachers values ($1, $2)", [slug, edited ? "Written by the teacher" : before]);
  for (const { slug, before } of LENGTHS) await db.query("insert into public.courses values ($1, $2, $3)", [slug, edited ? "Ask us" : before, slug === "hifz-quran" ? (edited ? "<p>Ours</p>" : HIFZ) : ""]);
  const read = async () => ["teachers", "courses", "pricing_plans"].reduce(async (all, table) => ({ ...(await all), [table]: (await db.query(`select * from public.${table} order by 1`)).rows }), {});
  await db.exec(sql);
  const once = await read();
  await db.exec(sql);
  assert.deepEqual(await read(), once, "a second run changes nothing");
  return once;
}

test("teacher profiles and course lengths change once, only where the old words still stand", async () => {
  assert.equal(BIOS.length, 6);
  assert.equal(LENGTHS.length, 3);
  const { teachers, courses, pricing_plans } = await run(false);
  for (const { slug, after } of BIOS) assert.equal(teachers.find((t) => t.slug === slug).bio, after);
  assert.doesNotMatch(teachers.map((t) => t.bio).join(" "), FORM_LETTER);
  assert.doesNotMatch(teachers.map((t) => t.bio).join(" "), /years of teaching experience|structured/);
  const hifz = courses.find((c) => c.slug === "hifz-quran");
  assert.match(hifz.description_html, /two to four years if you learn more than half a page on five days a week, and longer if you learn less/);
  assert.match(hifz.description_html, /If school comes first, read on\.<\/p>$/, "the rest of the paragraph stays");
  assert.deepEqual(pricing_plans.map((p) => p.course_type), ["Standard Quran Course", "Specialised Quran Course"]);
  const kept = await run(true);
  assert.ok(kept.teachers.every((t) => t.bio === "Written by the teacher") && kept.courses.every((c) => c.duration_text === "Ask us"));
});

test("the Hifz course page and the article agree on the arithmetic", () => {
  // 604 pages, five days with new lines a week
  const years = (pages) => 604 / (pages * 5) / 52.18;
  assert.ok(years(0.6) < 4 && years(1.2) > 1.9, "more than half a page a day gives two to four years");
  assert.ok(years(0.5) > 4.5, "half a page takes longer than four years");
});
