---
title: CMS tables on public pages
type: subsystem
created: 2026-12-04
updated: 2026-12-29
sources:
  - code: src/app/globals.css
  - code: src/lib/sanitize.js
  - code: src/components/site/content-image.jsx
  - code: scripts/subset-latin-fonts.py
  - code: scripts/responsive-audit.mjs
verified_at: 8635e34
---

# CMS tables on public pages

`cleanHtml` keeps the widths authored in the CMS editor and wraps each table in `.article-table-scroll`.
Two-column tables are capped at the container width. Tables with three or four columns wrap their text and fit a phone
(rowspans included); they scroll only when a single word is too long. Tables with five or more columns, or with colspans,
keep their natural width and scroll inside the wrapper.

Links in CMS text that point to our own site, full or relative, are rendered as plain internal links: same tab, no `rel`. A trailing slash (`/pricing/`) is dropped, because that address answers with a redirect first.
Links to other sites open in a new tab with `noopener noreferrer`. `tidyLinks` moves a space or an underline tag that was pasted inside a link out of it, and drops links with no words in them.

Table headers are deep green with white text. Cells an editor coloured in the CMS keep their own colour.

Arabic in article text belongs in `<span lang="ar" dir="rtl">`. `markArabic` adds the span when an editor typed the letters
straight into the text ([[tajweed-colours]]). The stylesheet shows Arabic larger than the English around it.
It uses Amiri Quran, which the verse at the top of the page already loads, and Latin letters such as ḥ and ṣ come from a
7 KB file (`public/fonts/oqc-inter-translit-v1.woff2`, made by `scripts/subset-latin-fonts.py`).

> ⚠️ Amiri Quran holds the letters and marks of the Quran only. Urdu or Persian letters (پ, چ, گ) fall back to the general
> Arabic faces, 100 KB each. A new Latin letter with a mark under or over it needs adding to the script and to the
> `unicode-range` in `src/app/layout.jsx`, or the article downloads the 85 KB extended file.

> ⚠️ The CMS editor saves a pixel `width` on tables. It beats `width:100%`, so the cap needs `max-width: 100% !important`.

`scripts/responsive-audit.mjs` checks the tables of the live Chicago page: each sits in its own wrapper and two-column tables fit a phone. It no longer pins their size, so staff can change the text.

> ⚠️ Keep `overflow-wrap: break-word` in table cells, also for links and paragraphs inside them. `anywhere` lets a column shrink below its
> longest word, and a phone showed "Februar" and "y 8" on two lines (eight pages, 29 December 2026). `tests/rich-text-tables.test.mjs` pins it.

> ⚠️ A table that needs the last column on a phone (the makharij chart keeps its letters there) must stay at four columns or fewer. With five, the last column starts off screen.

> ⚠️ The logo badge on hero pictures hides whatever is in the bottom right corner. Images with `"kind": "chart"` in `image-manifest.json` are shown without it. Articles show one picture, their cover; the second, general photo was removed on 25 December 2026.
