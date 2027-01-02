import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { articleLanguage, articleMarket, marketLanguage, ogLocale, MARKET_LANGUAGES } from "../src/lib/market-language.js";
import { blogPosting } from "../src/lib/blog-seo.js";
import { locationLocale, marketHreflang } from "../src/lib/locations.js";

// 2 Jan 2027: the page schema said en-GB on every page, also on the US, Australian, Canadian and UAE pages whose
// hreflang names their own English. Market pages and articles about one market now say which English they are in.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("each market hub's language matches its hreflang and its content lang", () => {
  const hreflang = marketHreflang("https://www.onlinequrancollege.com");
  for (const [slug, language] of Object.entries(MARKET_LANGUAGES)) {
    assert.equal(hreflang[language], `https://www.onlinequrancollege.com/locations/${slug}`, slug);
    assert.equal(locationLocale({ slug }).replace("_", "-"), language, slug);
  }
  assert.equal(marketLanguage("germany"), "en-GB");
  assert.equal(ogLocale("en-US"), "en_US");
});

test("an article about one market is in that market's English; the rest stay en-GB", () => {
  assert.equal(articleLanguage("online-quran-classes-for-kids-usa"), "en-US");
  assert.equal(articleLanguage("best-online-quran-classes-for-kids-in-australia"), "en-AU");
  assert.equal(articleLanguage("online-quran-classes-for-adults-canada"), "en-CA");
  assert.equal(articleLanguage("online-quran-classes-kids-uae-school-routine"), "en-AE");
  assert.equal(articleLanguage("online-quran-classes-uk-school-schedule"), "en-GB");
  for (const slug of ["ikhfa-letters", "how-to-learn-quran-online", "is-my-child-ready-for-hifz", "surah-al-mulk-benefits"]) {
    assert.equal(articleMarket(slug), null, slug);
    assert.equal(articleLanguage(slug), "en-GB", slug);
  }
  const post = { slug: "online-quran-classes-for-kids-usa", title: "Kids in the USA", published_at: "2026-12-14T00:00:00Z" };
  assert.equal(blogPosting(post, { siteUrl: "https://www.onlinequrancollege.com", visual: { src: "/x.webp" }, html: "<p>Text</p>", description: "D" }).inLanguage, "en-US");
});

test("location, state and article pages pass their language on", () => {
  assert.match(read("src/components/site/location-page.jsx"), /<PageHero breadcrumbs=\{breadcrumbs\} language=\{locationLocale\(country\)\.replace\("_", "-"\)\}/);
  assert.match(read("src/components/site/us-state-page.jsx"), /<PageHero breadcrumbs=\{breadcrumbs\} language="en-US"/);
  const article = read("src/app/(site)/blog/[slug]/page.jsx");
  assert.match(article, /locale: ogLocale\(articleLanguage\(post\.slug\)\)/);
  assert.match(article, /<article className="blog-article bg-white" lang=\{articleLanguage\(post\.slug\)\}>/);
  // The page node agrees with the article node (the live check on 2 Jan 2027 found WebPage en-GB beside BlogPosting en-US).
  assert.match(article, /<PageHero path=\{`\/blog\/\$\{post\.slug\}`\} language=\{articleLanguage\(post\.slug\)\}/);
  assert.match(read("src/components/site/chrome.jsx"), /inLanguage: language,/);
});

test("the fees page answers for every market, not the UK alone", () => {
  const pricing = read("src/app/(site)/pricing/page.jsx");
  assert.match(pricing, /const quickAnswer = worldFeeAnswer\(plans, fx, settings\["site\.family_discount"\]\);/);
  assert.doesNotMatch(pricing, /feeAnswer\(plans, fx, "GBP", "the UK"/);
});
