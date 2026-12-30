---
title: Lesson plates, the drawn pictures
type: subsystem
created: 2026-12-25
updated: 2026-12-30
sources:
  - code: scripts/lesson-plates/plates.mjs
  - code: scripts/lesson-plates/theme.mjs
  - code: scripts/lesson-plates/render.mjs
  - code: scripts/lesson-plates/export.mjs
  - code: src/lib/image-manifest.json
  - code: src/lib/legacy-image-redirects.js
  - code: src/lib/plates.js
  - code: src/app/opengraph-image.jsx
verified_at: bf923d9
---

# Lesson plates, the drawn pictures

The charts and covers under `public/images/plates` are drawn from text, not photographed or generated: pages of a mushaf, a
writing board, a notebook sheet, digital clocks and charts in the college greens and golds. They show what the page is about, and
they weigh 5 to 35 KB.

What is written on each plate is in `scripts/lesson-plates/plates.mjs`; the look they share is in `theme.mjs`. Quran text on a
plate is coloured by the same code as the articles ([[tajweed-colours]]), so a picture and a guide cannot disagree.

```
export CHROMIUM_PATH=/path/to/chrome        # only when Playwright's own browser is not installed
node scripts/lesson-plates/render.mjs OUTDIR [name...]
node scripts/lesson-plates/export.mjs OUTDIR [name...]
```

`render.mjs` draws PNG files into OUTDIR. Look at them before going on. `export.mjs` writes AVIF and WebP in three widths and
puts the plate in `src/lib/image-manifest.json` with its alt text and `"kind": "chart"`, which keeps the logo badge off the letters.

A chart that belongs to one article is only in the manifest, and the article names it as its cover. When such a chart is drawn again with
a new `version` and `replaces`, pages show the new one at once, even while the CMS still has the old address (`previous_urls` in the
manifest). The makharij chart changed that way on 28 December 2026.

The pictures of the [[surah-pages]] are in `surah-plates.mjs`: 67 of them, drawn from the text of the pages. A box with `data-fit` takes the largest letters
that fit it, a plate with `grow` is as high as its text, and `files` names the few sizes that are saved.

A plate that stands in for a cover ([[site-look]]) is also listed in `src/lib/plates.js`, which the browser can afford to load;
`tests/covers.test.mjs` fails when that list and the manifest disagree. `share-home` is the picture chat apps show for the home
page. It is a JPEG, and `src/app/opengraph-image.jsx` sends it.

> ⚠️ Browsers keep these files for a long time. When a published plate changes, give it a `version` of its own in `plates.mjs`
> and the same one in `REDRAWN` in `src/lib/plates.js`. When a plate takes the place of an older picture, give it
> `replaces: "/images/plates/old-name-1200.webp"`; the old address then redirects to it.

> ⚠️ A note that runs over the edge of the page is drawn over the frame without an error. Look at the finished picture at full size, not
> only at a sheet of small ones.

> ⚠️ Text on a plate is checked by eye only. Quran words must match the Uthmani text letter by letter, and a hadith needs its
> collection and number on the plate.
