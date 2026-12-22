---
title: Semrush export triage (22 Dec 2026)
type: operation
created: 2026-12-22
updated: 2026-12-22
sources:
  - code: src/proxy.js
  - code: src/components/site/location-schedule.jsx
  - code: src/app/(site)/locations/australia/states/[state]/page.jsx
  - code: supabase/migrations/20261222070000_semrush_internal_links.sql
verified_at: 1d0a949
---

# Semrush export triage

A Semrush CSV carries the date it was exported, not the date of the crawl. Check the snapshot date first, then recheck each URL live.

| Issue | Meaning here |
| --- | --- |
| 12 Broken external links | WhatsApp (`wa.me`) links; they open normally. Crawler false positive |
| 16 Invalid robots.txt | Likely the `Content-Signal` lines, an owner decision (20 Nov 2026) |
| 4 Blocked from crawling | Mostly noindex location pages, an owner decision (20 Nov 2026) |
| 113 URL parameters, 213 single link | Trial links from location pages. The form derives the time zone from country and city, so links carry `lesson_timezone` only with a chosen date |
| 205 No HSTS | The bare domain, not www. Its redirect lives in `src/proxy.js` |

> ⚠️ Do not move the bare-domain redirect back to `next.config.mjs`: in production that answer carried no HSTS header. Keep `includeSubDomains` off it, because it would bind every other subdomain.

> ⚠️ Append related links to an article under their own `<h2>`. A plain paragraph after the last FAQ becomes part of that FAQ answer in the structured data.

Related: [[meta-description-audit]], [[academic-subjects]]
