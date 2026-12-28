import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { trialNotes } from "../src/lib/trial-notes.js";
import { trialContact } from "../src/lib/server/highlevel-trial.js";
import { courseTeachers } from "../src/lib/teacher-courses.js";
import { fullReviews } from "../src/lib/review-topics.js";
import { FEED_HUB, articleFeed, latestChanges } from "../src/lib/blog-seo.js";
import { fetchSettled } from "../scripts/lib/settled-fetch.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const form = read("src/components/site/quick-trial-form.jsx"), css = read("src/app/globals.css");

test("the notes of a trial request keep the package on top, then the teacher asked for and the visitor's own words", () => {
  const notes = trialNotes({ plan: "Package 2", teacher: "Ustadha Maryam", words: "  My son learns too.\n", preferences: "Days: Sat", teacherChoice: "Female teacher" });
  assert.deepEqual(notes.split("\n"), ["Package of interest: Package 2", "Teacher asked for: Ustadha Maryam. Availability to be confirmed.", "My son learns too.", "Days: Sat", "Teacher preference: Female teacher. Availability to be confirmed."]);
  assert.ok(trialContact({ learner_name: "Test", country: "United States", notes }, "https://www.onlinequrancollege.com").properties.tags.includes("package: package 2"), "the CRM still finds the package");
  assert.equal(trialNotes({ words: "   ", teacherChoice: "" }), "");
  assert.equal(trialNotes(), "");
});

test("the trial form has the notes box that the teacher pages and guides speak of, and knows the teacher asked for", () => {
  assert.match(form, /<textarea id="q-notes"[^>]*maxLength=\{600\}/);
  assert.match(form, /teachers\.find\(\(t\) => t\.slug === params\.get\("teacher"\)\)/, "only a teacher on the site is named, never the text of an address");
  assert.match(form, /notes: trialNotes\(\{ plan: selectedPlan\?\.name, teacher: askedTeacher\?\.name, words: form\.notes/);
  assert.match(read("src/app/(site)/teachers/[slug]/page.jsx"), /const trialHref = `\/free-trial\?\$\{new URLSearchParams\(\{ teacher: t\.slug \}\)\}`/);
  assert.match(read("src/app/(site)/free-trial/page.jsx"), /teachers=\{teachers\.map\(\(\{ slug, display_name \}\) => \(\{ slug, name: display_name \}\)\)\}/, "the page sends the name and nothing else about a teacher");
});

test("on phones the chat launcher steps aside while a form is on the screen, and only there", () => {
  assert.match(form, /useQuietChat\(topRef\)/);
  assert.match(read("src/components/site/contact-form.jsx"), /useQuietChat\(formRef\)/);
  assert.match(css, /@media \(max-width: 639px\) \{\n {2}html\[data-form-on-screen\] #nf-bubble \{ visibility: hidden !important;/);
  assert.match(read("src/components/site/use-quiet-chat.js"), /observer\.disconnect\(\); root\.removeAttribute\("data-form-on-screen"\)/, "it comes back on the next page");
});

test("the floating buttons can be told apart: a star for reviews, the word WhatsApp on the other", () => {
  assert.match(read("src/components/site/reviews-button.jsx"), /<Star className="size-\[1\.1rem\] fill-current" \/>/);
  assert.match(read("src/components/site/whatsapp-float.jsx"), /<span>WhatsApp<\/span>/);
});

test("a course page names the teachers whose profile lists the course", () => {
  const teachers = [{ slug: "a", headline: "Tajweed Expert", specialties: ["Nazara"] }, { slug: "b", headline: "Hifz teacher", specialties: [] }, { slug: "c", headline: "", specialties: ["Hifz and Tajweed"] }];
  assert.deepEqual(courseTeachers("hifz-quran", teachers).map(({ slug }) => slug), ["b", "c"]);
  assert.deepEqual(courseTeachers("quran-nazara", teachers).map(({ slug }) => slug), ["a"]);
  assert.deepEqual(courseTeachers("mathematics", teachers), []);
  assert.deepEqual(courseTeachers("hifz-quran", undefined), []);
});

test("reviews in whole sentences stand first, and the order of the CMS decides the rest", () => {
  const long = "My daughter reads every day now and she looks forward to the lesson with her teacher.";
  const reviews = [{ id: 1, quote: "Our teacher, progress" }, { id: 2, quote: long }, { id: 3, quote: "Very good." }, { id: 4, quote: `Tajweed. ${long}` }, { id: 5, quote: null }];
  assert.deepEqual(fullReviews(reviews, 5).map(({ id }) => id), [2, 4, 3, 1, 5]);
  assert.deepEqual(fullReviews(reviews).map(({ id }) => id), [2, 4, 3]);
  assert.equal(fullReviews(reviews, 1)[0].quote, long, "the words are never changed");
  assert.deepEqual(fullReviews(undefined), []);
});

test("an article answers before it offers a course: the contents list opens it and the course panel follows it", () => {
  const page = read("src/app/(site)/blog/[slug]/page.jsx");
  const at = (text) => { const i = page.indexOf(text); assert.ok(i > 0, text); return i; };
  assert.ok(at('className="article-toc') < at('className="prose-oqc long-article-copy"') && at('className="prose-oqc long-article-copy"') < at('className="article-sidebar'));
});

test("the feed names its hub and lists what changed last, new or rewritten", () => {
  const posts = [
    { slug: "old", title: "Old", published_at: "2026-10-01T00:00:00Z", updated_at: "2026-10-01T00:00:00Z" },
    { slug: "rewritten", title: "Rewritten", published_at: "2026-09-01T00:00:00Z", updated_at: "2026-12-28T10:00:00Z" },
    { slug: "new", title: "New", published_at: "2026-12-20T00:00:00Z", updated_at: "2026-12-20T00:00:00Z" },
    { slug: "undated", title: "Undated" },
  ];
  assert.deepEqual(latestChanges(posts).map(({ slug }) => slug), ["rewritten", "new", "old", "undated"]);
  assert.equal(latestChanges(posts, 2).length, 2);
  const xml = articleFeed(latestChanges(posts), "https://www.onlinequrancollege.com");
  assert.ok(xml.includes(`<atom:link href="${FEED_HUB}" rel="hub"/>`) && xml.includes('<atom:link href="https://www.onlinequrancollege.com/blog/feed.xml" rel="self"'));
  assert.match(xml, /<lastBuildDate>Mon, 28 Dec 2026 10:00:00 GMT<\/lastBuildDate>/);
  assert.equal(xml.match(/<atom:updated>/g).length, 3, "no date is made up for an article without one");
});

test("the notice to the hub is a dry run unless asked, and the schedule sends it only after a change", () => {
  const script = read("scripts/websub.mjs"), workflow = read(".github/workflows/oqc-indexnow.yml");
  assert.match(script, /if \(submit\) \{\n {2}const response = await fetch\(FEED_HUB, \{ method: "POST"/);
  assert.match(script, /"hub\.mode": "publish", "hub\.url": FEED/);
  assert.match(workflow, /if \[ "\$EVENT_NAME" = "schedule" \]; then flags\+=\(--recent-days=2\); fi\n\s+node scripts\/websub\.mjs/);
  for (const cron of ["17 3 * * 1", "17 3 * * 0,2-6"]) assert.ok(workflow.includes(`- cron: "${cron}"`), cron);
});

test("the notices read the new copy of the sitemap and the feed, not the one that was kept from before a change", async () => {
  const answers = (...states) => { const calls = []; return { calls, fetcher: async (url) => { const state = states[calls.length]; calls.push(url); return new Response(state, { headers: { "x-nextjs-cache": state } }); } }; };
  const old = answers("STALE", "HIT"), kept = answers("HIT"), made = answers("MISS");
  assert.equal(await (await fetchSettled("https://x.test/feed", { ...old, wait: 1 })).text(), "HIT");
  assert.equal(old.calls.length, 2);
  assert.equal(await (await fetchSettled("https://x.test/feed", { ...kept, wait: 1 })).text(), "HIT");
  assert.equal(await (await fetchSettled("https://x.test/feed", { ...made, wait: 1 })).text(), "MISS");
  assert.deepEqual([kept.calls.length, made.calls.length], [1, 1], "a current copy is read once");
  assert.match(read("scripts/indexnow.mjs"), /fetchSettled\(config\.origin \+ "\/sitemap\.xml"\)/);
  assert.match(read("scripts/websub.mjs"), /fetchSettled\(FEED, \{ redirect: "manual" \}\)/);
});
