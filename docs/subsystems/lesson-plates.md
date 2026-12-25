---
title: Lesson plates, the drawn pictures
type: subsystem
created: 2026-12-25
updated: 2026-12-25
sources:
  - code: scripts/lesson-plates/plates.mjs
  - code: scripts/lesson-plates/theme.mjs
  - code: scripts/lesson-plates/render.mjs
  - code: scripts/lesson-plates/export.mjs
  - code: src/lib/image-manifest.json
  - code: src/lib/legacy-image-redirects.js
verified_at: 8635e34
---

# Lesson plates, the drawn pictures

The charts and covers under `public/images/plates` are drawn from text, not photographed or generated: pages of a mushaf, a
writing board, a notebook sheet, clocks and charts in the college greens and golds. They show what the page is about, and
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

> ⚠️ Browsers keep these files for a long time. When a published plate changes, raise `VERSION` in `export.mjs` and give the
> plate `replaces: "/images/plates/old-name-1200.webp"`. Old addresses then redirect to the new picture.

> ⚠️ Text on a plate is checked by eye only. Quran words must match the Uthmani text letter by letter, and a hadith needs its
> collection and number on the plate.
