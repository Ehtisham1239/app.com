import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyzeSeo } from "../src/lib/seo.js";
import { asPublished } from "../src/lib/admin/published-record.js";

// 31 Dec 2026: the checklist read the empty text box of 51 place pages as "0 words" while each page showed its own
// guide of 300-460 words; an assistant working through the list replaced every one with a ~200-word general text.

test("a place page with an empty text box is checked as the guide it shows", () => {
  const row = { slug: "locations-germany-munich", title: "Munich", body_html: "", seo_focus_keyword: "online quran classes in munich" };
  const shown = asPublished(row);
  assert.equal(shown.place_guide, true);
  const audit = analyzeSeo(shown);
  assert.ok(audit.words >= 250, `the guide has ${audit.words} words`);
  assert.equal(audit.checks.find((c) => c.id === "content").pass, true);
  assert.equal(audit.checks.find((c) => c.id === "headings").pass, true);
  assert.equal(analyzeSeo(row).checks.find((c) => c.id === "content").pass, false, "the raw row is what the checklist used to read");
});

test("a place page with its own text, and any other page, is checked as written", () => {
  const own = { slug: "locations-germany-munich", body_html: "<p>Our own text.</p>" };
  assert.equal(asPublished(own), own);
  const about = { slug: "about", body_html: "" };
  assert.equal(asPublished(about), about);
  const empty = {};
  assert.equal(asPublished(empty), empty);
});

test("the focus check asks for the words of the phrase, not the exact phrase", () => {
  const base = { seo_title: "Quran & Arabic Classes in Vienna · Online Quran College", body_html: "<h2>Lessons</h2><p>Live online lessons for families in Vienna.</p>" };
  const pass = analyzeSeo({ ...base, seo_focus_keyword: "online quran classes in vienna" }).checks.find((c) => c.id === "focus");
  assert.equal(pass.pass, true, "every word is present, though not as one phrase");
  const fail = analyzeSeo({ ...base, seo_focus_keyword: "online quran classes in graz" }).checks.find((c) => c.id === "focus");
  assert.equal(fail.pass, false);
  assert.match(fail.advice, /Do not add a sentence just to satisfy this check/);
});

test("the admin screens read pages through asPublished", () => {
  const seoPage = readFileSync(new URL("../src/app/admin/(panel)/seo/page.jsx", import.meta.url), "utf8");
  assert.match(seoPage, /analyzeSeo\(asPublished\(row\)\)/);
  const preview = readFileSync(new URL("../src/components/admin/seo-preview.jsx", import.meta.url), "utf8");
  assert.match(preview, /const shown = asPublished\(record\);/);
  assert.match(preview, /text typed here replaces the guide/);
});
