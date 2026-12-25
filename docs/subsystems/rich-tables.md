---
title: CMS tables on public pages
type: subsystem
created: 2026-12-04
updated: 2026-12-25
sources:
  - code: src/app/globals.css
  - code: src/lib/sanitize.js
  - code: src/components/site/content-image.jsx
  - code: scripts/responsive-audit.mjs
verified_at: 77ef0cc
---

# CMS tables on public pages

`cleanHtml` keeps the widths authored in the CMS editor and wraps each table in `.article-table-scroll`.
Two-column tables are capped at the container width. Tables with three or four columns wrap their text and fit a phone
(rowspans included); they scroll only when a single word is too long. Tables with five or more columns, or with colspans,
keep their natural width and scroll inside the wrapper.

Links in CMS text that point to our own site, full or relative, are rendered as plain internal links: same tab, no `rel`. A trailing slash (`/pricing/`) is dropped, because that address answers with a redirect first.
Links to other sites open in a new tab with `noopener noreferrer`.

Arabic in article text belongs in `<span lang="ar" dir="rtl">`. The stylesheet shows it larger than the English around it.

> ⚠️ The CMS editor saves a pixel `width` on tables. It beats `width:100%`, so the cap needs `max-width: 100% !important`.

> ⚠️ `scripts/responsive-audit.mjs` pins the row and column counts of the live Dallas page tables. A CMS edit that adds an empty row fails the audit.

> ⚠️ A table that needs the last column on a phone (the makharij chart keeps its letters there) must stay at four columns or fewer. With five, the last column starts off screen.

> ⚠️ The logo badge on hero pictures hides whatever is in the bottom right corner. Images with `"kind": "chart"` in `image-manifest.json` are shown without it, and their article gets no second photo.
