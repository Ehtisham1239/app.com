import { textContent } from "./seo.js";
import { isAcademicCourse } from "./academic.js";
import { courseTopics } from "./topic-entities.js";

// Lessons are arranged individually, so the instance states only what is true
// for every course: live online, 30-minute classes, repeated weekly, sold as
// monthly packages. No start dates, prices or ratings are invented here.
// offerRange (optional) is the real public monthly USD price range from the pricing plans:
// { low, high, count } in minor units (cents). Quran courses only; academic tuition has no confirmed price.
export function courseOffers(plans = [], courseId = null) {
  const amounts = plans
    .filter((plan) => plan.billing_period === "monthly" && (!plan.course_id || plan.course_id === courseId))
    .flatMap((plan) => (plan.prices || []).filter((price) => price.currency === "USD" && Number.isInteger(price.amount_minor) && price.amount_minor > 0).map((price) => price.amount_minor));
  return amounts.length ? { low: Math.min(...amounts), high: Math.max(...amounts), count: amounts.length } : null;
}

export function courseSchema(course, siteUrl, providerName = "Online Quran College", offerRange = null) {
  const url = new URL(`/courses/${course.slug}`, siteUrl).href;
  const description = textContent(course.summary || course.description_html || "");
  if (!course.title?.trim() || !description) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    url,
    name: course.title,
    description,
    // Teachers explain in English; some also teach in Arabic or Urdu, confirmed per family (country hub FAQ).
    inLanguage: "en",
    // The subjects the course teaches, tied to their encyclopedia entries (27 Dec 2026).
    ...(courseTopics(course.slug).length ? { about: courseTopics(course.slug) } : {}),
    ...(course.cover_url ? { image: new URL(course.cover_url, siteUrl).href } : {}),
    // Class length and the monthly-package model are confirmed for the Quran packages only; academic
    // tuition states just that it is taught live online, until admissions confirms more.
    hasCourseInstance: isAcademicCourse(course)
      ? { "@type": "CourseInstance", courseMode: "Online" }
      : { "@type": "CourseInstance", courseMode: "Online", courseSchedule: { "@type": "Schedule", duration: "PT30M", repeatFrequency: "Weekly" } },
    // An offer is emitted only from real stored plan prices (USD list price per month; other
    // currencies are display conversions), never for academic tuition, and never without price and currency.
    ...(offerRange && !isAcademicCourse(course) ? {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: (offerRange.low / 100).toFixed(2),
        highPrice: (offerRange.high / 100).toFixed(2),
        offerCount: offerRange.count,
        category: "Paid",
        url,
      },
    } : {}),
    provider: {
      "@type": "EducationalOrganization",
      "@id": new URL("/#organization", siteUrl).href,
      name: providerName,
      url: new URL("/", siteUrl).href,
    },
  };
}

export function courseListSchema(courses, siteUrl) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": new URL("/courses#course-list", siteUrl).href,
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: new URL(`/courses/${course.slug}`, siteUrl).href,
    })),
  };
}
