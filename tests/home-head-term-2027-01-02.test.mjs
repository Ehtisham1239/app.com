import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEARCH_INTENTS } from "../src/lib/search-intent.js";

// 2 Jan 2027, after the owner sent an on-page report of the home page. Search Console (28 days) showed the home page for
// "online quran classes" at position 19 and for "learn quran online" twice, at position 68. The home page takes the head term;
// the lesson heading gets an answer of its own, and the verse reference leads to the surah's own page.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the home page answers the search for online Quran classes in plain words", () => {
  assert.equal(SEARCH_INTENTS["/"].phrase, "online Quran classes");
  const hero = read("src/components/site/hero.jsx");
  assert.match(hero, /title: "Live one-to-one online Quran classes"/);
  const home = read("src/app/(site)/page.jsx");
  assert.match(home, /Our online Quran classes are for children from about 4½ and for adults of any age\./);
});

test("the 30-minute lesson heading is answered under the heading itself", () => {
  const home = read("src/app/(site)/page.jsx");
  const answer = home.match(/const LESSON_ANSWER = "([^"]+)"/)?.[1];
  assert.ok(answer, "LESSON_ANSWER is missing");
  assert.match(answer, /^Each lesson is a live video call of 30 minutes with one teacher and one learner\./);
  assert.ok(answer.split(/\s+/).length <= 50, "the answer stays short enough to quote");
  assert.match(home, /What happens in a 30-minute lesson<\/span>\} intro=\{LESSON_ANSWER\}/);
});

test("the hero verse reference opens the surah's page", () => {
  const hero = read("src/components/site/hero.jsx");
  assert.match(hero, /<Link href="\/surahs\/al-alaq#text" prefetch=\{false\}[^>]*>Qur’an 96:1<\/Link>/);
});
