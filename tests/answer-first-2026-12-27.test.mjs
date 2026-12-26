// Owner, 27 Dec 2026: "Freeze ka bjy live kro". The answer-first changes planned for 26 Jan went live:
// key facts under the title of hubs and Quran course pages, and the Qaida → reading → Hifz path.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { courseFacts, lessonFact, QURAN_PATH, TRIAL_FACT } from "../src/lib/key-facts.js";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const PLANS = [
  { billing_period: "monthly", classes_per_week: 2, duration_min: 30 },
  { billing_period: "monthly", classes_per_week: 4, duration_min: 30 },
  { billing_period: "one_off", classes_per_week: 9, duration_min: 90 },
];

test("lesson fact comes from the published monthly plans only", () => {
  assert.equal(lessonFact(PLANS), "Live and one-to-one, 30 minutes each, 2 to 4 times a week");
  assert.equal(lessonFact([]), "Live and one-to-one");
});

test("the trial fact keeps the Weekend exclusion", () => {
  assert.match(TRIAL_FACT, /^3 days free, no card needed \(not on the Weekend plan\)$/);
});

test("course facts and the Quran path follow the order /learn gives", () => {
  assert.deepEqual(QURAN_PATH, ["noorani-qaida", "quran-nazara", "hifz-quran"]);
  const facts = Object.fromEntries(courseFacts({ slug: "hifz-quran", age_group: "Children & adults who can read the Quran", level: "Intermediate" }, PLANS));
  assert.equal(facts["Start here if"], "You can read the Quran and want to memorise it");
  // Age group and level are already in the course sidebar, so they are not repeated at the top.
  assert.deepEqual(Object.keys(facts), ["Start here if", "Lessons", "Free trial"]);
  assert.deepEqual(courseFacts({ slug: "arabic-language" }, PLANS).map(([k]) => k), ["Lessons", "Free trial"]);
});

test("location and course pages show the facts once; academic subjects do not", () => {
  const location = read("src/components/site/location-page.jsx");
  assert.match(location, /\["Lessons", `\$\{lessonFact\(plans\)\}, online`\],\n\s+\["Free trial", TRIAL_FACT\],/);
  assert.doesNotMatch(location, /<KeyFacts/);
  const course = read("src/app/(site)/courses/[slug]/page.jsx");
  assert.match(course, /\{!academic && <KeyFacts facts=\{courseFacts\(course, plans\)\}/);
  assert.match(course, /\{!academic && <QuranPath current=\{course\.slug\} courses=\{courses\} \/>\}/);
  assert.match(read("src/components/site/key-facts.jsx"), /<dl className=/);
});

test("the free-trial title carries the main search phrase and the freeze is recorded as lifted", () => {
  assert.match(read("src/app/(site)/free-trial/page.jsx"), /seo_title: "Online Quran Classes Free Trial – 3 Days, One-to-One"/);
  assert.match(read("AGENTS.md"), /Content freeze ended early \(27 Dec 2026/);
});
