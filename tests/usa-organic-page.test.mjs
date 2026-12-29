import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SEARCH_INTENTS } from "../src/lib/search-intent.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const landing = read("public/usa-quran-classes/index.html");

// Owner, 29 Dec 2026 (written request in chat: no page may carry a noindex tag). /locations/united-states stays the US page for
// "online quran classes usa"; /usa-quran-classes, the page of the Google Ads, is open as well and is about the free trial.
// Two pages with the same title would compete with each other, as they did until 26 Dec 2026.
test("the US trial page is open to search under an address, a title and a subject of its own", () => {
  assert.match(landing, /<meta name="robots" content="index, follow, max-image-preview:large/);
  assert.match(landing, /<link rel="canonical" href="https:\/\/www\.onlinequrancollege\.com\/usa-quran-classes">/);
  const title = landing.match(/<title>([^<]+)<\/title>/)[1], description = landing.match(/<meta name="description" content="([^"]+)">/)[1];
  assert.match(title, /^Free 3-Day Trial/);
  assert.ok(title.length <= 60 && description.length >= 120 && description.length <= 160, `${title.length} and ${description.length} characters`);
  const hub = SEARCH_INTENTS["/locations/united-states"];
  assert.match(hub.title ?? hub.heading, /^Online Quran Classes/i);
  assert.notEqual(description, hub.description);
  assert.ok(landing.includes('href="/locations/united-states"'), "it leads to the US page");
  assert.ok(read("next.config.mjs").includes('source: "/usa-quran-classes", destination:'));
});

test("the sitemap lists both", () => {
  assert.match(read("src/app/sitemap.js"), /"\/usa-quran-classes"/);
  assert.match(read("src/lib/locations.js"), /INDEXED_MARKETS = \[[^\]]*"united-states"/);
});
