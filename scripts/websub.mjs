// Tells the WebSub hub that the article feed changed, so Google fetches it soon instead of whenever it next looks.
// Google names WebSub for this in "Build and submit a sitemap"; it does not use IndexNow. Default is a dry run.
// The hub needs no key: it only learns the address of the public feed and reads the feed itself.
// --recent-days=N sends nothing when no article changed in the last N days.
import assert from "node:assert/strict";
import { FEED_HUB } from "../src/lib/blog-seo.js";
import { fetchSettled } from "./lib/settled-fetch.mjs";

const FEED = "https://www.onlinequrancollege.com/blog/feed.xml";
const submit = process.argv.includes("--submit");
const window = process.argv.find((arg) => arg.startsWith("--recent-days="));
const days = window ? Number(window.split("=")[1]) : null;
assert.ok(days === null || (Number.isInteger(days) && days >= 1 && days <= 14), "--recent-days must be 1–14.");

const live = await fetchSettled(FEED, { redirect: "manual" });
assert.equal(live.status, 200, "The live feed does not answer; nothing sent.");
const xml = await live.text();
assert.ok(xml.includes(`<atom:link href="${FEED_HUB}" rel="hub"/>`), "The live feed does not name the hub yet; deploy first.");
assert.ok(xml.includes(`<atom:link href="${FEED}" rel="self"`), "The feed must name its own address.");

const changed = Date.parse(xml.match(/<lastBuildDate>([^<]+)<\/lastBuildDate>/)?.[1] ?? "");
const receipt = { checkedAt: new Date().toISOString(), mode: submit ? "SUBMIT" : "DRY_RUN", feed: FEED, articles: (xml.match(/<item>/g) || []).length, lastChange: Number.isNaN(changed) ? null : new Date(changed).toISOString(), status: null };
if (days !== null && !(changed >= Date.now() - days * 864e5)) {
  console.log(JSON.stringify({ ...receipt, note: `No article changed in the last ${days} days; nothing sent.` }, null, 2));
  process.exit(0);
}
if (submit) {
  const response = await fetch(FEED_HUB, { method: "POST", redirect: "error", body: new URLSearchParams({ "hub.mode": "publish", "hub.url": FEED }), signal: AbortSignal.timeout(30000) });
  receipt.status = response.status;
  await response.arrayBuffer();
}
console.log(JSON.stringify(receipt, null, 2));
if (submit) assert.ok(receipt.status >= 200 && receipt.status < 300, "The hub did not accept the notice.");
