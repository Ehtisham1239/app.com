import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { INDEXED_MARKETS, MARKET_HREFLANG, marketHreflang } from "../src/lib/locations.js";

const site = "https://www.onlinequrancollege.com";

test("every indexed country hub has one English region code", () => {
  assert.deepEqual(INDEXED_MARKETS.map((slug) => MARKET_HREFLANG[slug]).sort(), ["en-AE", "en-AU", "en-CA", "en-GB", "en-US"]);
});

test("hreflang lists all five hubs plus x-default, as absolute URLs", () => {
  const tags = marketHreflang(site);
  assert.deepEqual(tags, {
    "en-GB": `${site}/locations/united-kingdom`,
    "en-US": `${site}/locations/united-states`,
    "en-AU": `${site}/locations/australia`,
    "en-CA": `${site}/locations/canada`,
    "en-AE": `${site}/locations/united-arab-emirates`,
    "x-default": `${site}/locations`,
  });
});

test("only the country hubs and their x-default carry hreflang, and a noindex page never does", () => {
  const hub = readFileSync(new URL("../src/app/(site)/locations/[country]/page.jsx", import.meta.url), "utf8");
  assert.match(hub, /const languages = INDEXED_MARKETS\.includes\(country\.slug\)\s*\? await indexableMarketLanguages\(country\.slug, page\)\s*: undefined;/);
  assert.match(hub, /import \{ indexableMarketLanguages \} from "@\/lib\/market-alternates";/);
  const alternates = readFileSync(new URL("../src/lib/market-alternates.js", import.meta.url), "utf8");
  assert.match(alternates, /shouldIncludeInSitemap\(locationIndexRecord\(page\), path, SITE_URL\)/, "only sitemap-eligible markets are listed as alternates");
  const city = readFileSync(new URL("../src/app/(site)/locations/[country]/[city]/page.jsx", import.meta.url), "utf8");
  assert.doesNotMatch(city, /languages/, "restored city pages carry no hreflang cluster");
  assert.match(city, /isLiveLocation\(country, city\)/, "only restored cities render; others 404 (and are redirected in next.config.mjs)");
  const meta = readFileSync(new URL("../src/lib/seo-metadata.js", import.meta.url), "utf8");
  assert.match(meta, /\.\.\.\(languages && !record\.seo_noindex \? \{ languages \} : \{\}\)/);
});

test("the x-default page /locations carries the hubs' set, so the tags point back (31 Dec 2026)", () => {
  const directory = readFileSync(new URL("../src/app/(site)/locations/page.jsx", import.meta.url), "utf8");
  assert.match(directory, /export async function generateMetadata\(\)/);
  assert.match(directory, /path: "\/locations"[^}]*languages: await indexableMarketLanguages\(\)/);
  assert.match(directory, /export const revalidate = 3600;/, "a hub closed in the CMS leaves the set within the hour, as on the hubs");
  const alternates = readFileSync(new URL("../src/lib/market-alternates.js", import.meta.url), "utf8");
  assert.match(alternates, /if \(currentSlug\) \{/, "a hub lists the set only while it is open itself");
  assert.match(alternates, /language !== "x-default"\)\.length >= 2/, "the directory lists the set only while at least two hubs are open");
  assert.match(alternates, /if \(language === "x-default"\) return \[language, url\];/);
});
