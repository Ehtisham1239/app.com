import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { courseSchema, courseListSchema, courseOffers } from "../src/lib/course-schema.js";

const courses = JSON.parse(readFileSync(new URL("../src/lib/seed-content.json", import.meta.url))).courses;
const site = "https://college.test";

test("published course markup describes real courses with only facts true for every course (online, 30-minute weekly classes, subscription) and no invented dates, prices or ratings", () => {
  assert.ok(courses.length >= 3);
  for (const course of courses) {
    const schema = courseSchema(course, site, "Owner's College");
    assert.equal(schema.name, course.title);
    assert.ok(schema.description.trim());
    assert.equal(schema.provider.name, "Owner's College");
    assert.equal(new URL(schema.url).pathname, `/courses/${course.slug}`);
    for (const key of ["aggregateRating", "startDate", "endDate"]) assert.equal(key in schema, false);
    assert.deepEqual(schema.hasCourseInstance, { "@type": "CourseInstance", courseMode: "Online", courseSchedule: { "@type": "Schedule", duration: "PT30M", repeatFrequency: "Weekly" } });
    assert.equal("offers" in schema, false); // an Offer without price is invalid structured data
  }
});

test("course listing supplies unique canonical detail URLs in visible course order", () => {
  const list = courseListSchema(courses, site).itemListElement;
  assert.deepEqual(list.map((item) => item.position), courses.map((_, index) => index + 1));
  assert.deepEqual(list.map((item) => item.url), courses.map((course) => courseSchema(course, site).url));
  assert.equal(new Set(list.map((item) => item.url)).size, courses.length);
});

test("incomplete CMS course records are not emitted as invalid Course items", () => {
  assert.equal(courseSchema({ slug: "empty", title: "Empty" }, site), null);
  assert.equal(courseSchema({ slug: "empty", summary: "Description" }, site), null);
  assert.equal(courseSchema({ slug: "reading", title: "Reading", description_html: "<p>Read with a teacher.</p>" }, site).description, "Read with a teacher.");
});

test("offers come only from real public monthly USD plan prices, never for academic tuition", () => {
  const plans = [
    { billing_period: "monthly", course_id: null, prices: [{ currency: "USD", amount_minor: 3000 }, { currency: "GBP", amount_minor: 2400 }] },
    { billing_period: "monthly", course_id: null, prices: [{ currency: "USD", amount_minor: 5000 }] },
    { billing_period: "monthly", course_id: "other", prices: [{ currency: "USD", amount_minor: 100 }] },
    { billing_period: "yearly", course_id: null, prices: [{ currency: "USD", amount_minor: 99999 }] },
  ];
  const range = courseOffers(plans, "mine");
  assert.deepEqual(range, { low: 3000, high: 5000, count: 2 });
  const quran = courseSchema({ slug: "q", title: "Q", summary: "S.", category: "quran" }, site, "College", range);
  assert.deepEqual(quran.offers, { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: "30.00", highPrice: "50.00", offerCount: 2, category: "Paid", url: `${site}/courses/q` });
  assert.equal("offers" in courseSchema({ slug: "a", title: "A", summary: "S.", category: "academic" }, site, "College", range), false);
  assert.equal("offers" in courseSchema({ slug: "q", title: "Q", summary: "S." }, site, "College", null), false);
  assert.equal(courseOffers([], "mine"), null);
  assert.equal(courseOffers([{ billing_period: "monthly", course_id: null, prices: [{ currency: "USD", amount_minor: 0 }] }], "mine"), null);
});
