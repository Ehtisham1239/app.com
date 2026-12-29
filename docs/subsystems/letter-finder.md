---
title: The letter finder in the makharij guide
type: subsystem
created: 2026-12-28
updated: 2026-12-28
sources:
  - code: src/lib/makharij.js
  - code: src/components/site/letter-finder.jsx
  - code: src/components/site/article-letter-finder.jsx
  - code: src/app/(site)/blog/[slug]/page.jsx
  - code: supabase/migrations/20261228200000_makharij_sections.sql
verified_at: 65f775c
---

# The letter finder in the makharij guide

`/blog/makharij-explained-for-beginners#find-a-letter` shows the 29 letters as buttons. The chosen one appears in a drawing of the mouth
and throat, with its place in words, a word from the Quran, the letters it is confused with, and what it does in the rules of Tajweed.
Each rule links to its guide.

- **The facts** are in `src/lib/makharij.js`. The places are the seventeen of the article's own table. The rules agree with `noonRule`
  in `src/lib/tajweed.js` ([[tajweed-colours]]). The words are copied from the guide to sun and moon letters, mark for mark.
  `tests/letter-finder.test.mjs` compares all three.
- **The drawing** is the one of the makharij chart ([[lesson-plates]]), cut to the lower face. The tongue has a shape for each place it
  reaches (`TONGUE`), so the picture changes and not only the dot. Look at every letter after a change of the shapes.
- **Where it stands**: `page.jsx` puts it before the first section heading of that one article, and adds it to the contents list. The text
  itself stays in the CMS and needs no marker.
- **What it costs**: `article-letter-finder.jsx` loads the code in a file of its own, so other articles do not carry it. The letters use
  Amiri Quran, which the verse at the top has loaded already; the class `arabic` would add a second face of 106 KB.

Without JavaScript the finder shows ʿayn, and the table below it lists every letter.

> ⚠️ A drawing cannot say how a letter sounds. The line under the finder sends the reader to a teacher; keep it.
