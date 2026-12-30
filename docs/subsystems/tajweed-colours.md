---
title: Colours in the Tajweed guides
type: subsystem
created: 2026-12-25
updated: 2026-12-30
sources:
  - code: src/lib/tajweed.js
  - code: src/lib/tajweed-html.js
  - code: src/app/globals.css
  - code: scripts/check-tajweed-colours.mjs
  - code: supabase/migrations/20261225180000_tajweed_guide_corrections.sql
  - code: supabase/migrations/20261228150000_quran_reading_guides.sql
  - code: supabase/migrations/20261230090000_madd_meem_ghunnah_guides.sql
verified_at: bf923d9
---

# Colours in the Tajweed guides

Twelve guides colour the letters of their Quran examples by rule: qalqalah, ikhfa, izhar, idgham, iqlab, noon sakinah, heavy letters,
stop signs, the meem, ghunnah, madd and the beginners' guide. Nothing is stored in the CMS. The page works the colours out from the vowel signs each time it is built,
so an editor writes plain Arabic and gets them.

`src/lib/tajweed.js` finds the rule at work in a word. It follows Hafs by the route of ash-Shatibiyyah, joins one word to the
next and treats the end of a phrase as a stop. `src/lib/tajweed-html.js` turns that into HTML and adds one sentence above the
first section that says what each colour means. The colour is never the only sign of a rule: the text names it too.

| Colour | Rule | Class |
|---|---|---|
| Green | A sound held in the nose: ikhfa, iqlab, idgham with ghunnah, ghunnah | `tj-nasal` |
| Blue | Qalqalah | `tj-echo` |
| Navy | Heavy letters | `tj-heavy` |
| Red | A long vowel | `tj-stretch` |
| Grey | Merged and not heard | `tj-merged` |
| Gold | Said clearly, light, or a stop sign | `tj-clear`, `tj-light`, `tj-stop` |

They follow the printed colour-coded copies many learners own, moved towards the site's greens and golds.
`tests/tajweed-colours.test.mjs` keeps each one readable on white and on the green table rows.

## Checked against the whole Quran

`scripts/check-tajweed-colours.mjs` compares the rules with a separate published annotation of all 6,236 ayahs
(github.com/cpfair/quran-tajweed) on the text of the npm package `quran-json`. Neither file is in the repository. On
25 December 2026 ikhfa, iqlab, both kinds of idgham, the two meem rules, qalqalah and ghunnah agreed in every ayah but one:
21:88 writes its noon as a small letter above the line, which the script does not read. The same run gave the counts in the
guides. Izhar is not in that annotation: 6:26 writes its hamza over a joining line, the script did not see it as a letter, and the count
was one short until 28 December 2026.

On 30 December 2026 the long vowels were added for [[surah-pages]]: madd muttasil, munfasil and lazim, read from the maddah sign. Both sides find the same 5,317
places and differ only in the name of 50. In `هَٰٓؤُلَآءِ` and `يَٰٓـَٔادَمُ` the hā and yā of address are munfasil here, as in most Tajweed books, and muttasil there
(47 places). In `تَبُوٓأَ` (5:29) and two words like it the hamza stands in the same word, so they are muttasil here.

Heavy and light ra and the lam of Allah are not in that annotation; they were read through by group instead.

> ⚠️ The rules are read from the vowel signs. Arabic without them gets no colour, and a wrong sign gives a wrong colour.
> `مِنْ قَبْلِ` with a written sukoon looks like izhar; the Madinah print leaves the noon bare. Copy examples from the text.

> ⚠️ A few words have two accepted readings when you stop on them (89:4, 54:16). The script picks one, so do not use them as
> examples without a note.

The guide to madd uses a topic of its own, `madd`. It reddens the one vowel an example is about: the vowel a hamza or a doubled letter makes longer, or
the small waw of "his", or the alif of a double fathah at a stop, or the vowel before the last letter. An example with nothing of the kind shows all its long
vowels. Choose examples with one point each; `ءَامَنُواْ` would show two.

> ⚠️ The reading at a stop (`rulesOf`, `latin`) needs the Uthmani sukoon U+06E1. The articles write the ordinary U+0652, which means "silent" in that text.
> Replace it before you ask for the rule at a stop, as `tests/tajweed-guides-2026-12-30.test.mjs` does.

A whole ayah is coloured by `colourAyah`, which leaves out what needs no attention: a clear meem and a long vowel of two counts.

To colour another guide, add its slug, its rule and its sentence to `GUIDES` in `src/lib/tajweed-html.js`, then look at every
example on the page. Letters on both sides of a colour change carry a zero-width joiner, because Safari shapes each coloured
part on its own and would otherwise break the word.

`markArabic` runs on every article. It gives Arabic that was typed without a language span its language and direction, and keeps
phrases of two or three words on one line. See [[rich-tables]] for the fonts and [[lesson-plates]] for the pictures, which use the
same rules.
