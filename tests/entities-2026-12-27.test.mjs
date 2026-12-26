// Semantic markup, 27 Dec 2026: subjects and places as entities search engines and AI answers can tie to one meaning.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { TOPICS, topicThing, courseTopics, categoryTopics, collegeKnowsAbout } from "../src/lib/topic-entities.js";
import { courseSchema } from "../src/lib/course-schema.js";
import { blogPosting } from "../src/lib/blog-seo.js";
import { locationServiceSchema } from "../src/lib/seo.js";
import { ARTICLE_CATEGORIES } from "../src/lib/constants.js";

const site = "https://www.onlinequrancollege.com";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("every encyclopedia link is an English Wikipedia article, and Noorani Qaida has none", () => {
  for (const topic of Object.values(TOPICS)) if (topic.sameAs) assert.match(topic.sameAs, /^https:\/\/en\.wikipedia\.org\/wiki\/[A-Za-z_()%0-9']+$/);
  assert.equal(TOPICS.noorani.sameAs, undefined);
  assert.deepEqual(topicThing("tajweed"), { "@type": "Thing", name: "Tajweed", alternateName: "Tajwid", sameAs: "https://en.wikipedia.org/wiki/Tajwid" });
  assert.equal(topicThing("unknown"), null);
});

test("courses and the Tajweed page say which subjects they teach", () => {
  assert.deepEqual(courseSchema({ slug: "hifz-quran", title: "Hifz", summary: "Memorise the Quran.", category: "quran" }, site).about.map((t) => t.name), ["Hifz", "Quran"]);
  assert.deepEqual(courseSchema({ slug: "tajweed", title: "Online Tajweed classes", summary: "Recite with a teacher.", category: "quran" }, site).about.map((t) => t.name), ["Tajweed", "Quran"]);
  assert.equal("about" in courseSchema({ slug: "maths-tuition", title: "Maths", summary: "Maths.", category: "academic" }, site), false, "academic tuition gets no Quran subject");
  assert.deepEqual(courseTopics("quran-translation").map((t) => t.name), ["Quran translation", "Tafsir", "Quran"]);
});

test("articles name their subject only when the category is a teaching subject", () => {
  for (const category of ARTICLE_CATEGORIES) assert.ok(Array.isArray(categoryTopics(category)), category);
  const post = (category) => blogPosting({ slug: "a", title: "A", category }, { siteUrl: site, visual: { src: "/a.webp" }, html: "<p>a</p>", description: "a" });
  assert.deepEqual(post("Tajweed").about.map((t) => t.name), ["Tajweed", "Quran"]);
  assert.equal("about" in post("Parents & children"), false);
});

test("the college's subjects are entities, with one plain-text area", () => {
  const known = collegeKnowsAbout();
  assert.ok(known.filter((k) => typeof k === "object").every((k) => k["@type"] === "Thing"));
  assert.ok(known.includes("Islamic studies for children"));
  assert.match(read("src/app/(site)/layout.jsx"), /const KNOWS_ABOUT = collegeKnowsAbout\(\);/);
});

test("a city page names the city's coordinates; a country or state does not", () => {
  const perth = locationServiceSchema({ country: { name: "Australia", slug: "australia" }, city: { name: "Perth", slug: "perth" }, placeName: "Perth, Australia", url: `${site}/locations/australia/perth`, siteUrl: site });
  assert.equal(perth.areaServed.geo["@type"], "GeoCoordinates");
  assert.ok(perth.areaServed.geo.latitude < -31 && perth.areaServed.geo.latitude > -32.5, "Perth, Western Australia");
  const country = locationServiceSchema({ country: { name: "Australia", slug: "australia" }, placeName: "Australia", url: `${site}/locations/australia`, siteUrl: site });
  assert.equal("geo" in country.areaServed, false);
  const state = locationServiceSchema({ country: { name: "United States", slug: "united-states" }, city: { name: "Maryland", slug: "maryland", state: true }, placeName: "Maryland", url: `${site}/x`, siteUrl: site });
  assert.equal("geo" in state.areaServed, false);
});

test("the plan table has a caption and the clock numerals are marked as Arabic", () => {
  assert.match(read("src/components/site/fee-compare.jsx"), /<caption className="sr-only">Compare every plan<\/caption>/);
  assert.match(read("src/components/site/place-clock.jsx"), /aria-hidden="true" focusable="false" lang="ar">/);
});

test("the Ramadan pages are marked in US or Australian English", () => {
  assert.match(read("src/app/(site)/ramadan-2027/[country]/page.jsx"), /<div lang=\{market\.locale\}>/);
});
