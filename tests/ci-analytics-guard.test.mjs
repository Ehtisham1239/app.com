import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { isAnalyticsRequest, blockAnalytics, LIGHTHOUSE_ANALYTICS_BEACONS } from "../scripts/lib/analytics-guard.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("analytics and ads requests are recognised", () => {
  for (const url of [
    "https://www.googletagmanager.com/gtm.js?id=GTM-W7CMZS53",
    "https://www.googletagmanager.com/gtag/js?id=G-57TGPTDNT4",
    "https://region1.google-analytics.com/g/collect?v=2&tid=G-TEST",
    "https://www.google-analytics.com/g/collect",
    "https://analytics.google.com/g/collect",
    "https://www.googleadservices.com/pagead/conversion/1/",
    "https://stats.g.doubleclick.net/g/collect",
    "https://www.clarity.ms/tag/abc",
    "https://k.clarity.ms/collect",
    "https://connect.facebook.net/en_US/fbevents.js",
    "https://www.facebook.com/tr?id=1&ev=PageView",
    "https://www.google.com/g/collect?v=2&tid=G-57TGPTDNT4",
    "https://www.google.com/ccm/collect?tid=AW-1",
    "https://pagead2.googlesyndication.com/ccm/collect?tid=AW-1&en=page_view",
  ]) assert.equal(isAnalyticsRequest(url), true, url);
});

test("site pages, fonts, images and ordinary links are not blocked", () => {
  for (const url of [
    "https://www.onlinequrancollege.com/locations/united-states/maryland",
    "https://www.onlinequrancollege.com/_next/static/chunks/app.js",
    "https://www.onlinequrancollege.com/brand/logo.svg",
    "https://www.facebook.com/onlinequrancollege",
    "https://www.google.com/search?q=online+quran+college",
    "https://evil-googletagmanager.com.example/x",
    "not a url",
  ]) assert.equal(isAnalyticsRequest(url), false, url);
});

test("blockAnalytics aborts only analytics requests", async () => {
  let predicate, handler;
  const context = { route: async (p, h) => { predicate = p; handler = h; } };
  assert.equal(await blockAnalytics(context), context);
  assert.equal(predicate(new URL("https://region1.google-analytics.com/g/collect")), true);
  assert.equal(predicate(new URL("https://www.onlinequrancollege.com/")), false);
  let aborted = "";
  await handler({ abort: async (reason) => { aborted = reason; } });
  assert.equal(aborted, "blockedbyclient");
});

test("the live responsive audit opens every page in a context that blocks analytics", () => {
  const src = read("scripts/responsive-audit.mjs");
  const contexts = src.match(/browser\.newContext\(/g) || [];
  const guarded = src.match(/blockAnalytics\(await browser\.newContext\(/g) || [];
  assert.ok(contexts.length >= 3);
  assert.equal(guarded.length, contexts.length);
  assert.doesNotMatch(src, /browser\.newPage\(/);
});

test("remote Lighthouse keeps the tag scripts but blocks every hit endpoint", () => {
  const src = read("scripts/performance-audit.mjs");
  assert.match(src, /blockedUrlPatterns: remote \? LIGHTHOUSE_ANALYTICS_BEACONS :/);
  assert.ok(LIGHTHOUSE_ANALYTICS_BEACONS.some((p) => p.includes("google-analytics.com/g/collect")));
  // gtag resends a blocked hit to www.google.com/g/collect, so blocking google-analytics.com alone is not enough.
  assert.ok(LIGHTHOUSE_ANALYTICS_BEACONS.includes("*google.com/g/collect*"));
  assert.ok(LIGHTHOUSE_ANALYTICS_BEACONS.includes("*googlesyndication.com/ccm/*"));
  assert.ok(LIGHTHOUSE_ANALYTICS_BEACONS.some((p) => p.includes("clarity.ms/collect")));
  assert.ok(LIGHTHOUSE_ANALYTICS_BEACONS.some((p) => p.includes("facebook.com/tr")));
  assert.ok(!LIGHTHOUSE_ANALYTICS_BEACONS.some((p) => p.includes("gtm.js") || p.includes("gtag/js")));
});
