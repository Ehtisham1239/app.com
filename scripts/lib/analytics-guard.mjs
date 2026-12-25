// Our own CI audits (responsive audit, remote Lighthouse) open the live site in a real
// browser on every pull request and every push to main. Without this guard each page
// load reached GA4, Clarity and the ad tags and was reported as a real "Direct" visitor
// (GA4, 24 Nov-21 Dec 2026: each audited US state page showed exactly 104 views, 104
// users and 0 s engagement). These helpers keep audit traffic out of analytics.

// Hosts that only measure visitors or ads. Nothing on them changes how a page looks.
export const ANALYTICS_HOSTS = [
  "googletagmanager.com",
  "google-analytics.com",
  "analytics.google.com",
  "googleadservices.com",
  "doubleclick.net",
  "googlesyndication.com",
  "clarity.ms",
  "connect.facebook.net",
];

export function isAnalyticsRequest(rawUrl) {
  let url;
  try { url = new URL(rawUrl); } catch { return false; }
  const host = url.hostname.toLowerCase();
  if (ANALYTICS_HOSTS.some((h) => host === h || host.endsWith(`.${h}`))) return true;
  // Google's fallback collectors: when google-analytics.com is blocked, gtag resends the same hit to www.google.com.
  if (/(^|\.)google\.[a-z.]+$/.test(host) && /^\/(g\/collect|ccm\/|pagead\/)/.test(url.pathname)) return true;
  // The Meta Pixel beacon (www.facebook.com/tr); other facebook.com pages are links, not beacons.
  return (host === "facebook.com" || host.endsWith(".facebook.com")) && (url.pathname === "/tr" || url.pathname.startsWith("/tr/"));
}

// Playwright: abort every analytics/ads request made from this browser context.
export async function blockAnalytics(context) {
  await context.route((url) => isAnalyticsRequest(url.href), (route) => route.abort("blockedbyclient"));
  return context;
}

// Remote Lighthouse measures the real cost of the tag scripts (gtm.js and gtag.js keep
// loading), so only the hit endpoints are blocked: the page does the same work, but no
// page view, event or conversion is recorded.
// www.google.com/g/collect is gtag's fallback: with only google-analytics.com blocked it resent every
// audit page view there, and GA4 kept counting Lighthouse as "Direct" visitors (found 25 Dec 2026).
export const LIGHTHOUSE_ANALYTICS_BEACONS = [
  "*google-analytics.com/g/collect*",
  "*google.com/g/collect*",
  "*google.com/ccm/*",
  "*google.com/pagead/*",
  "*googlesyndication.com/ccm/*",
  "*google-analytics.com/collect*",
  "*google-analytics.com/j/collect*",
  "*analytics.google.com/g/collect*",
  "*googletagmanager.com/td*",
  "*googleadservices.com/pagead/*",
  "*doubleclick.net/*",
  "*clarity.ms/collect*",
  "*facebook.com/tr*",
];
