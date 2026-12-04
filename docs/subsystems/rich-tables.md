---
title: CMS tables on public pages
type: subsystem
created: 2026-12-04
updated: 2026-12-04
sources:
  - code: src/app/globals.css
  - code: src/lib/sanitize.js
  - code: scripts/responsive-audit.mjs
verified_at: 265930e
---

# CMS tables on public pages

`cleanHtml` keeps the widths authored in the CMS editor and wraps each table in `.article-table-scroll`.
Two-column tables are capped at the container width; wider tables scroll inside the wrapper.

> ⚠️ The CMS editor saves a pixel `width` on tables. It beats `width:100%`, so the cap needs `max-width: 100% !important`.

> ⚠️ `scripts/responsive-audit.mjs` pins the row and column counts of the live Dallas page tables. A CMS edit that adds an empty row fails the audit.
