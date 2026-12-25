import test from "node:test";
import assert from "node:assert/strict";
import { isCompleteCourse, isWebPageIdentity } from "../scripts/lib/page-schema.mjs";
import { courseSchema } from "../src/lib/course-schema.js";

const canonical = "https://www.onlinequrancollege.com/contact";

test("a ContactPage is accepted as a WebPage identity", () => {
  assert.equal(isWebPageIdentity({ "@type": "ContactPage", url: canonical }, canonical), true);
});

test("a WebPage subtype array is accepted when its canonical URL matches", () => {
  assert.equal(isWebPageIdentity({ "@type": ["ContactPage", "WebPage"], url: canonical }, canonical), true);
});

test("non-page schema types and mismatched or invalid URLs are rejected", () => {
  assert.equal(isWebPageIdentity({ "@type": "EducationalOrganization", url: canonical }, canonical), false);
  assert.equal(isWebPageIdentity({ "@type": "ContactPage", url: "https://example.com/contact" }, canonical), false);
  assert.equal(isWebPageIdentity({ "@type": "ContactPage", url: "not a URL" }, canonical), false);
});

test("the live audit accepts the Course markup the site really emits, with and without plan prices", () => {
  const course = { slug: "q", title: "Q", summary: "S.", category: "quran" };
  const site = "https://college.test";
  assert.equal(isCompleteCourse(courseSchema(course, site)), true);
  assert.equal(isCompleteCourse(courseSchema(course, site, "College", { low: 3000, high: 5000, count: 2 })), true);
});

test("the live audit still rejects Course markup with a missing price, currency or basic field", () => {
  const good = courseSchema({ slug: "q", title: "Q", summary: "S.", category: "quran" }, "https://college.test", "College", { low: 3000, high: 5000, count: 2 });
  const withOffer = (offers) => ({ ...good, offers });
  assert.equal(isCompleteCourse(withOffer({ "@type": "Offer", price: "30.00", priceCurrency: "USD" })), true);
  assert.equal(isCompleteCourse(withOffer({ "@type": "Offer", priceCurrency: "USD" })), false);
  assert.equal(isCompleteCourse(withOffer({ ...good.offers, lowPrice: undefined })), false);
  assert.equal(isCompleteCourse(withOffer({ ...good.offers, lowPrice: "60.00" })), false, "low above high");
  assert.equal(isCompleteCourse(withOffer({ ...good.offers, priceCurrency: undefined })), false);
  assert.equal(isCompleteCourse({ ...good, provider: undefined }), false);
  assert.equal(isCompleteCourse({ ...good, startDate: "2027-01-01" }), false);
});
