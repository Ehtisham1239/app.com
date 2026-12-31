import { locationFromCmsSlug, locationSearchTitle } from "./locations.js";
import { CITY_COORDINATES } from "./city-coordinates.js";
export const BRAND_NAME = "Online Quran College";
export function textContent(html = "") {
  return String(html).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ").replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (_, entity) => ({ nbsp: " ", amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" })[entity]).replace(/\s+/g, " ").trim();
}
export function validCanonical(value = "") {
  if (!value) return true;
  if (/[\s<>]/.test(value) || value.startsWith("//")) return false;
  try { const url = new URL(value, "https://example.com"); return (value.startsWith("/") || /^https?:\/\//i.test(value)) && ["http:", "https:"].includes(url.protocol) && !url.hash && !url.username && !url.password; } catch { return false; }
}
export function canonicalUrl(value, path, siteUrl) {
  return new URL(validCanonical(value) && value ? value : path, siteUrl).href;
}
export function searchTitle(record) {
  const location = locationFromCmsSlug(record.slug);
  return record.seo_title || (location ? locationSearchTitle(location.country, location.city) : `${record.title || "Untitled"} · ${BRAND_NAME}`);
}
export function searchDescription(record) {
  return record.seo_description || record.excerpt || record.summary || textContent(record.body_html || record.description_html).slice(0, 158);
}
export function analyzeSeo(record = {}, siteUrl = "https://www.onlinequrancollege.com") {
  const title = searchTitle(record), description = searchDescription(record);
  const html = record.body_html || record.description_html || "";
  const text = textContent(html), words = text ? text.split(/\s+/).length : 0;
  const images = html.match(/<img\b[^>]*>/gi) || [];
  const missingAlt = (record.cover_url && !record.cover_alt?.trim() ? 1 : 0) + images.filter((tag) => !/(?:^|\s)alt\s*=/i.test(tag)).length;
  const siteHost = new URL(siteUrl).hostname.replace(/^www\./, "");
  const linkCounts = { internal: 0, external: 0, anchors: 0, invalid: 0 };
  for (const tag of html.match(/<a\b[^>]*>/gi) || []) {
    const match = tag.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    const href = (match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim();
    if (!href || href === "#") { linkCounts.invalid++; continue; }
    if (href.startsWith("#")) { linkCounts.anchors++; continue; }
    try {
      const url = new URL(href, siteUrl);
      if (url.protocol === "mailto:" || url.protocol === "tel:") continue;
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) linkCounts.invalid++;
      else if (url.hostname.replace(/^www\./, "") === siteHost) linkCounts.internal++;
      else linkCounts.external++;
    } catch { linkCounts.invalid++; }
  }
  const keyword = String(record.seo_focus_keyword || "").trim().toLowerCase();
  const checks = [
    { id: "title", label: `Search title: ${title.length} characters`, pass: title.length >= 30 && title.length <= 60, advice: "Aim for a descriptive title around 30–60 characters. Search engines may rewrite it." },
    { id: "description", label: `Search description: ${description.length} characters`, pass: description.length >= 100 && description.length <= 160, advice: "Write a useful summary around 100–160 characters. This is a guide, not a ranking rule." },
    { id: "canonical", label: "Canonical URL is valid", pass: validCanonical(record.canonical_url), advice: "Use an absolute http(s) URL or a path starting with /. Avoid fragments, credentials and spaces." },
    { id: "headings", label: "Content has a section heading", pass: /<h[2-6]\b/i.test(html), advice: "Use descriptive H2/H3 headings to organise the main content." },
    { id: "h1", label: "Content avoids an extra H1", pass: !/<h1\b/i.test(html), advice: "The page template already renders the main H1. Use H2 for content sections." },
    { id: "content", label: `${words} words in the main content`, pass: words >= 150, advice: "Add useful, original detail where it helps readers. Word count alone is not a ranking factor." },
    { id: "alt", label: `${missingAlt} images without an alt attribute`, pass: missingAlt === 0, advice: "Describe informative images. Keep alt=\"\" for purely decorative images." },
    { id: "links", label: `${linkCounts.invalid} empty or unsafe links`, pass: linkCounts.invalid === 0, advice: "Replace empty and # links with a useful destination." },
  ];
  // Every word of the phrase, in any order: asking for the exact phrase made people (and assistants) bolt
  // "online quran classes in vienna ..." sentences onto pages that already named Vienna and online Quran classes.
  if (keyword) {
    const haystack = `${title} ${text}`.toLowerCase();
    const terms = keyword.split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2);
    checks.push({ id: "focus", label: "Words of the focus phrase appear in the title or content", pass: terms.length ? terms.every((w) => haystack.includes(w)) : haystack.includes(keyword), advice: "Use the words of your focus phrase where they belong; they need not appear as one exact phrase. Do not add a sentence just to satisfy this check." });
  }
  return { title, description, words, linkCounts, checks, recommendations: checks.filter((c) => !c.pass), score: Math.round(100 * checks.filter((c) => c.pass).length / checks.length) };
}
export function duplicateMetadata(records) {
  const groups = new Map();
  for (const row of records) for (const [field, value] of [["title", searchTitle(row)], ["description", searchDescription(row)]]) {
    const key = `${field}:${value.trim().toLowerCase().replace(/\s+/g, " ")}`;
    if (!value.trim()) continue;
    const group = groups.get(key) || { field, value, ids: [] };
    group.ids.push(row.auditId); groups.set(key, group);
  }
  return [...groups.values()].filter((g) => g.ids.length > 1);
}
export function shouldIncludeInSitemap(record, path, siteUrl) {
  return !record?.seo_noindex && (!record?.canonical_url || canonicalUrl(record.canonical_url, path, siteUrl) === new URL(path, siteUrl).href);
}
export function safeJsonLd(value) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
/** Date the owner-reviewed static pages (home hubs, FAQ, courses, pricing, learn, locations) were last checked. Update it only when their content is actually reviewed or changed. */
export const STATIC_PAGES_REVIEWED = "2026-12-26T00:00:00.000Z";

/** ISO 8601 `dateModified` from a stored timestamp; undefined when the value is missing or not a real date (never invent one). */
export function modifiedIso(value) {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

export function breadcrumbSchema(items, siteUrl) {
  return { "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: new URL(item.path, siteUrl).href })) };
}

export function faqSchema(faqs) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
}

// The city's centre (GeoNames, src/lib/city-coordinates.js), so a city page is tied to one place: Perth in Australia,
// not Perth in Scotland (27 Dec 2026). A state, or a city without coordinates, gets none.
function cityGeo(country, city) {
  const point = !city.state && country?.slug && city?.slug ? CITY_COORDINATES[`${country.slug}/${city.slug}`] : null;
  return point ? { geo: { "@type": "GeoCoordinates", latitude: point[0], longitude: point[1] } } : {};
}

// Online tuition offered to learners in a country or city (no local branch implied).
export function locationServiceSchema({ country, city, placeName, url, siteUrl, description }) {
  const countryPlace = { "@type": "Country", name: country.name };
  const text = textContent(description || "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: `Online Quran classes in ${placeName}`,
    // The page's own opening sentence (26 Dec 2026), so search and AI answers read the same words as visitors.
    ...(text ? { description: text } : {}),
    serviceType: "Online one-to-one Quran tuition",
    // Same audience the page names; no price, rating or branch implied.
    audience: { "@type": "PeopleAudience", audienceType: "Children and adults learning the Quran" },
    availableLanguage: "en",
    url,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: city ? { "@type": city.state ? "State" : "City", name: city.name, ...cityGeo(country, city), containedInPlace: countryPlace } : countryPlace,
    availableChannel: { "@type": "ServiceChannel", serviceUrl: `${siteUrl}/free-trial` },
  };
}

// Only publish a postal address when a complete street address is explicitly configured.
// A country-only business setting is not a physical or mailing address.
export function organizationPostalAddress(contact = {}) {
  const address = contact.address;
  if (!address || typeof address !== "object" || Array.isArray(address)) return null;
  const streetAddress = String(address.streetAddress || "").trim();
  const addressCountry = String(address.addressCountry || "").trim().toUpperCase();
  if (!streetAddress || !/^[A-Z]{2}$/.test(addressCountry)) return null;
  const optional = ["addressLocality", "addressRegion", "postalCode"];
  return {
    "@type": "PostalAddress",
    streetAddress,
    ...Object.fromEntries(optional.filter((key) => String(address[key] || "").trim()).map((key) => [key, String(address[key]).trim()])),
    addressCountry,
  };
}


// Organization sameAs lists only the exact OQC profiles the owner confirmed
// OQC controls (Trustpilot; Facebook, Instagram and X on 9 Nov 2026). A CMS
// edit pointing a key at any other page is ignored, not published.
const IDENTITY_PROFILES = [
  ["trustpilot", "www.trustpilot.com", "/review/onlinequrancollege.com"],
  ["facebook", "www.facebook.com", "/OnlineQuranCollegeLtdUK"],
  ["instagram", "www.instagram.com", "/online_quran_college"],
  ["x", "x.com", "/OnlineQuranClg"],
];
export function organizationIdentityProfiles(social = {}) {
  return IDENTITY_PROFILES.flatMap(([key, host, path]) => {
    const value = social?.[key];
    if (typeof value !== "string") return [];
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.hostname !== host || url.search || url.hash || url.pathname.replace(/\/+$/, "") !== path) return [];
      return [`https://${host}${path}`];
    } catch {
      return [];
    }
  });
}
