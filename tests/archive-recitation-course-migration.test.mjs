import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const sql = readFileSync(new URL("../supabase/migrations/20261221160000_archive_duplicate_recitation_course.sql", import.meta.url), "utf8");

async function run(rows) {
  const db = new PGlite();
  await db.exec("create schema if not exists public; create table public.courses (slug text not null, status text not null)");
  for (const r of rows) await db.query("insert into public.courses values ($1, $2)", r);
  await db.exec(sql);
  await db.exec(sql);
  return Object.fromEntries((await db.query("select slug, status from public.courses")).rows.map((r) => [r.slug, r.status]));
}

test("archives only the duplicate recitation course", async () => {
  const out = await run([["quran-recitation", "published"], ["quran-nazara", "published"]]);
  assert.equal(out["quran-recitation"], "archived");
  assert.equal(out["quran-nazara"], "published");
});

test("leaves a draft recitation course as it is", async () => {
  assert.equal((await run([["quran-recitation", "draft"]]))["quran-recitation"], "draft");
});
