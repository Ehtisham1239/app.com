---
title: Semrush export triage
type: operation
created: 2026-12-22
updated: 2026-12-29
sources:
  - code: src/proxy.js
  - code: src/app/robots.js
  - code: src/components/site/location-schedule.jsx
  - code: src/app/(site)/locations/australia/states/[state]/page.jsx
  - code: supabase/migrations/20261225160000_article_internal_links.sql
verified_at: 09b662a
---

# Semrush export triage

A Semrush CSV carries the date it was exported, not the date of the crawl. Check the snapshot date first, then recheck each URL live.

| Issue | Meaning here |
| --- | --- |
| 12 Broken external links | WhatsApp (`wa.me`) links; they open normally. Crawler false positive |
| 16 Invalid robots.txt | The `Content-Signal` lines, removed on 28 Dec 2026. If it comes back, somebody has added a field that Google does not read |
| 4 Blocked from crawling | Until 29 Dec 2026 mostly hidden place pages. None is hidden any more ([[location-pages]]), so look at every line of a newer export |
| 113 URL parameters, 213 single link | Trial links with choices in the address. Since 29 Dec 2026 a crawler sees the plain address only, see [[public-links]] |
| 205 No HSTS | The bare domain, not www. Its redirect lives in `src/proxy.js` |

> ⚠️ Do not move the bare-domain redirect ([[site-address]]) back to `next.config.mjs`: in production that answer carried no HSTS header. Keep `includeSubDomains` off it, because it would bind every other subdomain.

> ⚠️ A crawler obeys only the group in `robots.txt` that names it. A separate group for the AI crawlers with nothing but `Allow: /`
> would open `/admin`, `/auth/` and `/api/` to them, so all crawlers share one group. The sitemap lines carry the www
> address: the bare domain answers with a 308 to it.

> ⚠️ A `Disallow` matches everything that begins with it. `/auth` without the slash kept every crawler away from
> `/authors/qari-bilal` from 26 to 28 December 2026, although the page was in the sitemap.

Related: [[site-address]], [[meta-description-audit]], [[live-audit]]
