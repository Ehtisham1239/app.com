---
title: Semrush export triage
type: operation
created: 2026-12-22
updated: 2026-12-25
sources:
  - code: src/proxy.js
  - code: src/components/site/location-schedule.jsx
  - code: src/app/(site)/locations/australia/states/[state]/page.jsx
  - code: supabase/migrations/20261225160000_article_internal_links.sql
verified_at: 017d0ec
---

# Semrush export triage

A Semrush CSV carries the date it was exported, not the date of the crawl. Check the snapshot date first, then recheck each URL live.

| Issue | Meaning here |
| --- | --- |
| 12 Broken external links | WhatsApp (`wa.me`) links; they open normally. Crawler false positive |
| 16 Invalid robots.txt | Likely the `Content-Signal` lines, an owner decision (20 Nov 2026) |
| 4 Blocked from crawling | Mostly noindex location pages, an owner decision (20 Nov 2026) |
| 113 URL parameters, 213 single link | Trial links from location pages, see [[public-links]] |
| 205 No HSTS | The bare domain, not www. Its redirect lives in `src/proxy.js` |

> ⚠️ Do not move the bare-domain redirect back to `next.config.mjs`: in production that answer carried no HSTS header. Keep `includeSubDomains` off it, because it would bind every other subdomain.

Related: [[meta-description-audit]], [[live-audit]]
