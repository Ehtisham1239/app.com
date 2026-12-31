---
title: Live site audit
type: operation
created: 2026-12-25
updated: 2026-12-31
sources:
  - code: scripts/seo-agent-audit.mjs
  - code: scripts/public-page-quality.mjs
  - code: scripts/lib/page-schema.mjs
  - code: scripts/keyword-coverage.mjs
  - code: src/lib/search-intent.js
  - code: scripts/production-smoke.sh
  - code: scripts/live-site-reachable.sh
  - code: scripts/lib/analytics-guard.mjs
  - code: .github/workflows/oqc-quality-checks.yml
  - code: .github/workflows/seo-daily-readonly.yml
verified_at: 1548e3f
---

# Live site audit

`npm run seo:agent -- https://www.onlinequrancollege.com <folder>` reads every sitemap page (GET only) in three steps:
technical checks (since 31 Dec 2026 also every internal link target outside the sitemap, see [[public-links]]), page quality (metadata, JSON-LD, alt texts and sizes of the top images; a page may have no picture) and topic coverage. CI runs it after each merge as the
`live-performance-audit` job, together with Lighthouse. The job is report-only: a red result does not block a merge.

Topic coverage takes each page's main phrase from `src/lib/search-intent.js` and looks for it in the text visitors see.

> ⚠️ The steps run in order and stop at the first one that fails, so one false finding hides everything after it.
> From the day Quran courses got an `AggregateOffer` the page-quality step failed on every run, and the topic step never ran.
> Read the reason for a red run even though it does not block, and update `isCompleteCourse` when the Course markup changes.

> ⚠️ On a pull request the audit still reads the live site, not the branch. Pages the branch adds are reported missing until it is deployed.

> ⚠️ The `heading` in `search-intent.js` is not what country pages show: their H1 is the CMS title. Only `intro` is visible there.

> ⚠️ `production-smoke` looks for exact words on named live pages. When the text of such a page is replaced, change the words in
> `scripts/production-smoke.sh` in the same pull request, or the job fails after the merge although the page is fine.
> By hand: `bash scripts/production-smoke.sh` (read-only, about 15 seconds).

> ⚠️ Some GitHub machines (seen on Amazon us-west-2, 25 Dec 2026) cannot open a connection to the host while the site is up for
> everyone else. `scripts/live-site-reachable.sh` runs first in the three live jobs: on such a machine the checks are skipped with
> a warning and `production-smoke-second-machine` repeats the smoke test elsewhere. The daily, weekly and monthly audits and the
> IndexNow notice do the same (`<job>-second-machine`). If the second machine fails too, treat it as an outage.

> ⚠️ On other days the same machines open the first pages and then get no answer any more (28 Dec 2026: three runs of `responsive-audit`
> hung for 45 minutes, a Lighthouse run ended with `CHROME_INTERSTITIAL_ERROR` after eight good pages). Trying the connection more often
> beforehand does not find them. `responsive-audit` ends with a warning after three pages in a row without a usable answer. Why the host
> does it is **unknown**; a limit per address at the CDN is likely. Run the job again: it gets another machine.

> ⚠️ Checks that open the live site in a browser must go through `scripts/lib/analytics-guard.mjs`, or every run is counted as
> visitors. Direct visits without any engagement on the days of many merges are the sign that a check slipped through.
