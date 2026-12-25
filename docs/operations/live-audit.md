---
title: Live site audit
type: operation
created: 2026-12-25
updated: 2026-12-25
sources:
  - code: scripts/seo-agent-audit.mjs
  - code: scripts/public-page-quality.mjs
  - code: scripts/lib/page-schema.mjs
  - code: scripts/keyword-coverage.mjs
  - code: src/lib/search-intent.js
  - code: .github/workflows/oqc-quality-checks.yml
verified_at: ff1c388
---

# Live site audit

`npm run seo:agent -- https://www.onlinequrancollege.com <folder>` reads every sitemap page (GET only) in three steps:
technical checks, page quality (metadata, JSON-LD, top image) and topic coverage. CI runs it after each merge as the
`live-performance-audit` job, together with Lighthouse. The job is report-only: a red result does not block a merge.

Topic coverage takes each page's main phrase from `src/lib/search-intent.js` and looks for it in the text visitors see.

> ⚠️ The steps run in order and stop at the first one that fails, so one false finding hides everything after it.
> From the day Quran courses got an `AggregateOffer` the page-quality step failed on every run, and the topic step never ran.
> Read the reason for a red run even though it does not block, and update `isCompleteCourse` when the Course markup changes.

> ⚠️ On a pull request the audit still reads the live site, not the branch. Pages the branch adds are reported missing until it is deployed.

> ⚠️ The `heading` in `search-intent.js` is not what country pages show: their H1 is the CMS title. Only `intro` is visible there.

> ⚠️ `production-smoke` looks for exact words on named live pages. When the text of such a page is replaced, change the words in
> `.github/workflows/oqc-quality-checks.yml` in the same pull request, or the job fails after the merge although the page is fine.

> ⚠️ GitHub's machines sometimes cannot open a connection to the site for minutes while it is up for everyone else. The first
> `production-smoke` step now keeps trying for ten minutes. Run a job again before treating "Could not connect" as an outage.
