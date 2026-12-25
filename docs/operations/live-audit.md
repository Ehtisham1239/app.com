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
verified_at: 77ef0cc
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
