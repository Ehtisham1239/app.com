import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Owner, 26 Dec 2026 (answered in chat, choice of page left to the engineer): /locations/united-states is the one US page
// for search. In Search Console (27 Nov-24 Dec 2026) it had 12 clicks and 651 impressions against 0 and 53 for
// /usa-quran-classes, and both pages showed for "online quran classes usa". The Google Ads pages stay live for ads and
// visitors, with noindex,follow and a self canonical, and out of the sitemap.
test("the Google Ads pages are live but kept out of search", () => {
  const landing = read("public/usa-quran-classes/index.html"), states = read("public/usa-quran-classes/states/index.html");
  assert.match(landing, /<meta name="robots" content="noindex, follow, max-image-preview:large">/);
  assert.match(landing, /<link rel="canonical" href="https:\/\/www\.onlinequrancollege\.com\/usa-quran-classes">/);
  assert.match(states, /<meta name="robots" content="noindex,follow">/);
  assert.match(states, /<link rel="canonical" href="https:\/\/www\.onlinequrancollege\.com\/usa-quran-classes\/states">/);
  const config = read("next.config.mjs");
  for (const source of ["/usa-quran-classes", "/usa-quran-classes/states"]) assert.ok(config.includes(`source: "${source}", destination:`), `${source} is still served`);
});

test("the sitemap leaves the Google Ads pages out and keeps the US hub", () => {
  const sitemap = read("src/app/sitemap.js");
  assert.doesNotMatch(sitemap, /"\/usa-quran-classes"/);
  assert.doesNotMatch(sitemap, /\$\{SITE_URL\}\/usa-quran-classes/);
  assert.match(read("src/lib/locations.js"), /INDEXED_MARKETS = \[[^\]]*"united-states"/);
});
