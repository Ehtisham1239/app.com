import { slugify, stripHtml } from "./format.js";
import { categoryTopics } from "./topic-entities.js";
import { articleLanguage } from "./market-language.js";

// Reject malformed/polluted page values rather than serving duplicate first pages.
// The ?category= topic filter was removed on 18 Nov 2026; /blog?category=... now 301s to /blog.
export function blogParams(params = {}) {
  if (Array.isArray(params.page)) return null;
  const rawPage = params.page === undefined ? "1" : String(params.page);
  if (!/^[1-9]\d{0,3}$/.test(rawPage)) return null;
  return { page: Number(rawPage) };
}

export function blogUrl(page = 1) {
  return page > 1 ? `/blog?page=${page}` : "/blog";
}

export function articleDates(post) {
  const valid = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}(?:T|$)/.test(value) && Number.isFinite(Date.parse(value));
  const published = valid(post.published_at) ? new Date(post.published_at).toISOString() : undefined;
  const modified = valid(post.updated_at) && (!published || Date.parse(post.updated_at) >= Date.parse(published)) ? new Date(post.updated_at).toISOString() : undefined;
  return { published, modified, showModified: Boolean(published && modified && modified.slice(0, 10) > published.slice(0, 10)) };
}

export function articleAuthor(name) {
  const authorName = String(name || "").trim() || "Online Quran College";
  const organization = /\b(editorial|team|college|academy|school|institute|organisation|organization)\b/i.test(authorName);
  return { "@type": organization ? "Organization" : "Person", name: authorName };
}

/** A person who writes here has a page with their articles. The college itself is described on /about. */
export function authorPath(name) {
  const author = articleAuthor(name);
  return author["@type"] === "Person" ? `/authors/${slugify(author.name)}` : "/about";
}

export function blogPosting(post, { siteUrl, visual, html, description }) {
  const dates = articleDates(post);
  const author = articleAuthor(post.author_name);
  const words = stripHtml(html).trim();
  const url = `${siteUrl}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description,
    // An article about one market is written in its English (2 Jan 2027); every other article stays en-GB.
    inLanguage: articleLanguage(post.slug),
    ...(post.category ? { articleSection: post.category } : {}),
    ...(categoryTopics(post.category).length ? { about: categoryTopics(post.category) } : {}),
    ...(post.tags?.length ? { keywords: post.tags.join(", ") } : {}),
    ...(dates.published ? { datePublished: dates.published } : {}),
    ...(dates.modified ? { dateModified: dates.modified } : {}),
    image: new URL(visual.src, siteUrl).href,
    author: { ...author, ...(author["@type"] === "Person" ? { "@id": `${siteUrl}${authorPath(post.author_name)}#person` } : {}), url: `${siteUrl}${authorPath(post.author_name)}` },
    publisher: { "@type": "EducationalOrganization", "@id": `${siteUrl}/#organization`, name: "Online Quran College", logo: { "@type": "ImageObject", url: `${siteUrl}/brand/oqc-logo-v3-320.webp` } },
    wordCount: words ? words.split(/\s+/).length : 0,
    mainEntityOfPage: url,
    isPartOf: { "@type": "Blog", "@id": `${siteUrl}/blog#blog`, url: `${siteUrl}/blog`, name: "Quran learning articles" },
  };
}

export function xmlText(value = "") {
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").replace(/[<>&"']/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]);
}

/** The hub that passes a change of the feed on to Google (WebSub). IndexNow reaches Bing and Yandex; Google does not use it. */
export const FEED_HUB = "https://pubsubhubbub.appspot.com/";

/** New and rewritten articles together, the last change first: search engines read the feed for what changed. */
export const latestChanges = (posts, limit = 50) => {
  const changed = ({ published, modified } = {}) => Date.parse(modified || published || "") || 0;
  return [...posts].sort((a, b) => changed(articleDates(b)) - changed(articleDates(a))).slice(0, limit);
};

export function articleFeed(posts, siteUrl) {
  const last = posts.map((post) => articleDates(post)).map(({ published, modified }) => modified || published).filter(Boolean).sort().at(-1);
  const items = posts.map(post => {
    const url = `${siteUrl}/blog/${post.slug}`, dates = articleDates(post);
    return `<item><title>${xmlText(post.title)}</title><link>${xmlText(url)}</link><guid isPermaLink="true">${xmlText(url)}</guid><description>${xmlText(stripHtml(post.excerpt || ""))}</description>${post.category ? `<category>${xmlText(post.category)}</category>` : ""}${dates.published ? `<pubDate>${new Date(dates.published).toUTCString()}</pubDate>` : ""}${dates.modified || dates.published ? `<atom:updated>${dates.modified || dates.published}</atom:updated>` : ""}</item>`;
  }).join("");
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Online Quran College articles</title><link>${xmlText(siteUrl)}/blog</link><description>Practical Quran learning articles for learners and parents.</description><language>en-GB</language>${last ? `<lastBuildDate>${new Date(last).toUTCString()}</lastBuildDate>` : ""}<atom:link href="${xmlText(siteUrl)}/blog/feed.xml" rel="self" type="application/rss+xml"/><atom:link href="${FEED_HUB}" rel="hub"/>${items}</channel></rss>`;
}
