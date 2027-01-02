// Structured data strengthened on 26 Dec 2026 (on-page audit for Google and AI search). Technical only: no visible
// words changed during the content freeze.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pageVideo, videoSchema, videoSitemapEntry } from "../src/lib/page-video.js";
import { TRIAL_GUIDE_VIDEO } from "../src/lib/trial-guide-video.js";
import { courseSchema } from "../src/lib/course-schema.js";
import { locationServiceSchema } from "../src/lib/seo.js";

const site = "https://www.onlinequrancollege.com";
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the trial guide video states its measured length in the markup and the video sitemap", () => {
  const video = pageVideo(TRIAL_GUIDE_VIDEO, site);
  assert.equal(video.duration, "PT15S");
  assert.equal(videoSchema(video).duration, "PT15S");
  assert.equal(videoSitemapEntry(video).duration, 15);
  const odd = pageVideo({ ...TRIAL_GUIDE_VIDEO, duration: "15 seconds" }, site);
  assert.equal("duration" in odd, false, "an unreadable length is left out, never guessed");
  assert.equal("duration" in videoSchema(odd), false);
});

test("courses name their teaching language", () => {
  const course = courseSchema({ slug: "noorani-qaida", title: "Noorani Qaida", summary: "Learn the Arabic letters.", category: "quran" }, site);
  assert.equal(course.inLanguage, "en");
});

test("location services carry the page's own opening sentence and a stable @id", () => {
  const url = `${site}/locations/australia`;
  const service = locationServiceSchema({ country: { name: "Australia" }, placeName: "Australia", url, siteUrl: site, description: "<p>Live one-to-one lessons.</p>" });
  assert.equal(service["@id"], `${url}#service`);
  assert.equal(service.description, "Live one-to-one lessons.");
  assert.equal("description" in locationServiceSchema({ country: { name: "Australia" }, placeName: "Australia", url, siteUrl: site }), false);
  assert.match(read("src/components/site/location-page.jsx"), /siteUrl: SITE_URL, description: intro \}/);
  assert.match(read("src/components/site/location-page.jsx"), /mainEntity=\{`\$\{SITE_URL\}\$\{locationPath\(country, city\)\}#service`\}/);
  assert.match(read("src/components/site/us-state-page.jsx"), /const intro = cms\?\.excerpt \|\| cms\?\.place_intro \|\| state\.intro;[\s\S]*description: intro \}/);
});

test("each page node points at what the page is about", () => {
  const chrome = read("src/components/site/chrome.jsx");
  // language joined on 2 Jan 2027: market pages name their own English (src/lib/market-language.js).
  assert.match(chrome, /function heroPageSchema\(\{ path, title, intro, datePublished, dateModified, pageType = "WebPage", mainEntity, language = "en-GB" \}\)/);
  assert.equal((chrome.match(/safeJsonLd\(heroPageSchema\(/g) || []).length, 2, "both hero layouts use it");
  assert.match(read("src/app/(site)/teachers/[slug]/page.jsx"), /pageType="ProfilePage" mainEntity=\{person\?\.\["@id"\]\}/);
  assert.match(read("src/app/(site)/courses/[slug]/page.jsx"), /mainEntity=\{jsonLd\?\.\["@id"\]\}/);
});

test("the Tajweed classes page under /courses/ carries Course data like the course pages", () => {
  const guide = read("src/components/site/learning-guide-page.jsx");
  assert.match(guide, /guide\.path\.startsWith\("\/courses\/"\) \? courseSchema\(/);
  assert.match(guide, /mainEntity=\{courseLd\?\.\["@id"\]\}/);
  const tajweed = courseSchema({ slug: "tajweed", title: "Online Tajweed classes", summary: "You recite, a teacher listens.", category: "quran" }, site);
  assert.equal(tajweed.url, `${site}/courses/tajweed`);
  assert.equal(tajweed.hasCourseInstance.courseMode, "Online");
  assert.equal("offers" in tajweed, false, "no price without a stored plan range");
});
