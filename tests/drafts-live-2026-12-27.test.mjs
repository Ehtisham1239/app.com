// Owner, 27 Dec 2026: "Ab sub kuch live kro". The remaining 26 Jan drafts went live: a fee table on the market hubs,
// zone names and the Ramadan page on the hubs, topic groups of articles, and a glossary built from published pages.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { feeTable } from "../src/lib/fee-answer.js";
import { countryArticles, hubForPost, topicArticles } from "../src/lib/article-resources.js";
import { GLOSSARY, glossarySchema } from "../src/lib/glossary.js";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const plan = (id, name, usd, extra = {}) => ({ id, name, billing_period: "monthly", classes_per_week: 2, duration_min: 30, trial_days: 3, prices: [{ currency: "USD", amount_minor: usd }], ...extra });

test("the fee table lists each monthly plan, cheapest first, with the trial rule", () => {
  const plans = [plan("b", "Package 2", 4000), plan("a", "Package 1", 3000), plan("w", "Weekend", 4000, { trial_days: 0 }), { ...plan("x", "One-off", 1000), billing_period: "one_off" }];
  const usd = feeTable(plans, null, "USD");
  assert.equal(usd.localCurrency, null);
  assert.deepEqual(usd.rows.map((r) => [r.name, r.usd, r.trial]), [["Package 1", "US$30", true], ["Package 2", "US$40", true], ["Weekend", "US$40", false]]);
  assert.equal(usd.rows[0].lessons, "2 a week, 30 min");
  const aud = feeTable(plans, { rates: { AUD: 1.5 }, base: "USD" }, "AUD");
  assert.equal(aud.localCurrency, "AUD");
  assert.ok(aud.rows.every((r) => r.local === null || r.local.startsWith("≈ ")), "a converted figure is marked as approximate");
  assert.match(read("src/components/site/country-landing.jsx"), /<caption className="sr-only">Monthly fees for each plan/);
});

test("hubs name their time zones and link the Ramadan 2027 page", () => {
  assert.match(read("src/lib/country-hubs.js"), /AEST, ACST or AWST/);
  assert.match(read("src/lib/country-hubs.js"), /href: "\/ramadan-2027\/australia"/);
  assert.match(read("src/lib/us-hub.js"), /href: "\/ramadan-2027\/united-states"/);
});

test("topic groups: every article of a topic is listed on its guide, and country articles on their hub", () => {
  const posts = [{ slug: "qalqalah-letters", title: "Qalqalah" }, { slug: "ikhfa-letters", title: "Ikhfa" }, { slug: "sabaq-sabqi-manzil-explained", title: "Sabaq" }, { slug: "x", title: "USA guide", tags: ["USA"] }];
  assert.deepEqual(topicArticles("/courses/tajweed", posts).map((l) => l.href), ["/blog/ikhfa-letters", "/blog/qalqalah-letters"]);
  assert.deepEqual(topicArticles("/courses/tajweed", posts, ["/blog/ikhfa-letters"]).map((l) => l.href), ["/blog/qalqalah-letters"], "links already shown are not repeated");
  assert.equal(hubForPost(posts[3]), "united-states");
  assert.deepEqual(countryArticles("united-states", posts).map((l) => l.href), ["/blog/x"]);
  assert.match(read("src/components/site/learning-guide-page.jsx"), /<TopicArticles id="guide-topic-articles"/);
  assert.match(read("src/components/site/location-page.jsx"), /<TopicArticles id="hub-country-articles"/);
  assert.match(read("src/app/(site)/blog/[slug]/page.jsx"), /Online Quran classes in \{COUNTRY_HUBS\[market\.slug\]\.place\}/);
});

test("the glossary defines each term once, links its source page and carries no Arabic script", () => {
  assert.ok(GLOSSARY.length >= 15 && GLOSSARY.length <= 30);
  assert.equal(new Set(GLOSSARY.map((e) => e.id)).size, GLOSSARY.length);
  for (const entry of GLOSSARY) {
    assert.match(entry.href, /^\/(blog|courses)\//, entry.term);
    assert.doesNotMatch(entry.text, /[\u0600-\u06ff]/, `${entry.term}: no Arabic text without Academics review`);
  }
  const ld = glossarySchema("https://www.example.com");
  assert.equal(ld["@type"], "DefinedTermSet");
  assert.equal(ld.hasDefinedTerm.length, GLOSSARY.length);
  assert.match(read("src/app/sitemap.js"), /"\/glossary"/);
  assert.match(read("src/app/(site)/layout.jsx"), /href: "\/glossary"/);
});
