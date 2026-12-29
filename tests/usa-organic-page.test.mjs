import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// 26 Dec 2026: /usa-quran-classes was closed to search, because /locations/united-states had the clicks. 29 Dec 2026: since
// 21 Dec Google shows the landing page higher than the country page for the main US searches, in every country, so it is open
// again. Both pages keep a canonical of their own. The list of states stays noindex.
test("the US landing page is open to search, the list of states is not", () => {
  const landing = read("public/usa-quran-classes/index.html"), states = read("public/usa-quran-classes/states/index.html");
  assert.match(landing, /<meta name="robots" content="index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1">/);
  assert.equal(landing.match(/name="robots"/g).length, 1);
  assert.match(landing, /<link rel="canonical" href="https:\/\/www\.onlinequrancollege\.com\/usa-quran-classes">/);
  assert.match(states, /<meta name="robots" content="noindex,follow">/);
  assert.match(states, /<link rel="canonical" href="https:\/\/www\.onlinequrancollege\.com\/usa-quran-classes\/states">/);
  const config = read("next.config.mjs");
  for (const source of ["/usa-quran-classes", "/usa-quran-classes/states"]) assert.ok(config.includes(`source: "${source}", destination:`), `${source} is still served`);
});

test("the sitemap lists the landing page and the US hub, not the list of states", () => {
  const sitemap = read("src/app/sitemap.js");
  assert.match(sitemap, /url: `\$\{SITE_URL\}\/usa-quran-classes`, lastModified: "2026-12-29"/);
  assert.match(sitemap, /trialVideo, usLanding,/);
  assert.doesNotMatch(sitemap, /\$\{SITE_URL\}\/usa-quran-classes\/states/);
  assert.match(read("src/lib/locations.js"), /INDEXED_MARKETS = \[[^\]]*"united-states"/);
});
