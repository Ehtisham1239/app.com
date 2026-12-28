---
title: Telling search engines what changed
type: operations
created: 2026-12-28
updated: 2026-12-29
sources:
  - code: .github/workflows/oqc-indexnow.yml
  - code: scripts/indexnow.mjs
  - code: scripts/indexnow-select.mjs
  - code: scripts/websub.mjs
  - code: scripts/lib/settled-fetch.mjs
  - code: src/lib/blog-seo.js
  - code: src/app/blog/feed.xml/route.js
verified_at: 2d0e2ef
---

# Telling search engines what changed

One workflow, `oqc-indexnow.yml` ("OQC change notifications"), at 08:17 Pakistan time.

| Who hears | How | When |
| --- | --- | --- |
| Bing, Yandex, Seznam, Naver | IndexNow, with the changed addresses from the sitemap | every day the last 2 days, on Mondays the last 7 |
| Google | WebSub: the hub is told that the article feed changed, and Google reads the feed | every day, only when an article changed in the last 2 days |

Google does not use IndexNow. Its guide "Build and submit a sitemap" names WebSub for feeds. A notice asks for a visit; it does not promise
that a page is indexed.

`/blog/feed.xml` lists the 50 articles that changed last, new or rewritten, with the date of the change, and names the hub in the feed and
in the `Link` header. Until 28 December 2026 it was sorted by the first publication, so a rewritten article did not appear in it.

By hand, after a release with new pages: run the workflow with "submit" ticked, or

```
node scripts/indexnow.mjs --recent-days=1 --submit
node scripts/websub.mjs --submit
```

Without `--submit` both only check and print.

> ⚠️ A page is kept for an hour, and the first request after that still gets the old copy. Saving in the admin panel refreshes the site at
> once; a change made with SQL does not. After running a migration that changes texts, open the changed pages twice, or run the workflow:
> it reads every changed page before it tells anyone. `fetchSettled` does the same for the sitemap and the feed.

> ⚠️ `websub.mjs` stops when the live feed does not name the hub. That means the release has not reached the site yet.
