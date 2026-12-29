import { SITE_URL } from "../lib/config.js";
import { PARENT_PORTAL_OPEN } from "../lib/parent-portal-open.js";

// A rule matches everything that begins with it: "/auth" without the slash also blocked the writers under /authors.
const PRIVATE_PATHS = ["/admin", "/auth/", "/api/", ...(PARENT_PORTAL_OPEN ? ["/parents"] : [])];

// One group for everybody (owner, 28 Dec 2026). The search and AI search crawlers are named so that the policy can be
// read line by line; all others, training crawlers included, come under "*". A crawler obeys only the group that names
// it, so a group of its own with nothing but "Allow: /" would open the private paths to it.
const CRAWLERS = [
  "Googlebot",
  "bingbot",
  "Applebot",
  "DuckDuckBot",
  "YandexBot",
  "OAI-SearchBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "*",
];

// Only fields that Google reads: Search Console reported the Content-Signal lines as "Rule ignored by Googlebot".
// SITE_URL is the www address, the one in every canonical and sitemap entry; the bare domain only redirects to it.
export default function robots() {
  return {
    rules: [{ userAgent: CRAWLERS, allow: "/", disallow: PRIVATE_PATHS }],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap.txt`],
  };
}
