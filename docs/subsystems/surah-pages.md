---
title: The surah pages
type: subsystem
created: 2026-12-30
updated: 2026-12-30
sources:
  - code: src/app/(site)/surahs
  - code: src/components/site/surah-text.jsx
  - code: src/lib/surahs/index.js
  - code: src/lib/ayah-rules.js
  - code: src/lib/latin.js
  - code: scripts/surah-text.mjs
  - code: scripts/lesson-plates/surah-plates.mjs
  - code: tests/surahs.test.mjs
  - code: tests/latin-reading.test.mjs
verified_at: add179c
---

# The surah pages

`/surahs` lists 45 pages: Al-Fatihah, Ya-Sin, Al-Mulk, Al-Kahf, Ar-Rahman, Al-Waqiʿah, all of Juz Amma, Ayat al-Kursi and the last two ayahs of
Al-Baqarah. Each gives the text in Arabic with Tajweed colours, in Latin letters and in English, names the rules under every ayah, counts them in
a table, and says what a teacher listens for. `/surahs/last-10-surahs` has ten surahs on one page.

People search for a surah by name with the word transliteration. Most of them cannot read Arabic yet. The page gives them the line they came for
and then shows the way to the letters, which is what the college teaches.

## Where each part comes from

| Part | Source |
|---|---|
| Arabic, page, juz | `src/lib/surahs/text.json`, written by `scripts/surah-text.mjs` from the Noble Quran Encyclopedia and compared letter by letter with Quran.com |
| English | Marmaduke Pickthall, "The Meaning of the Glorious Koran" (1930), in the public domain; two slips of the digital copy are corrected to the print |
| Latin letters | `src/lib/latin.js` works them out from the vowel signs, joined from word to word, with a stop at the end of every part |
| Rules, colours, counts | `src/lib/ayah-rules.js` on top of `src/lib/tajweed.js` ([[tajweed-colours]]) |
| Notes, questions | written by hand in `src/lib/surahs/notes/` |
| Pictures | `scripts/lesson-plates/surah-plates.mjs` ([[lesson-plates]]): a page of the Quran for the hero, and a card to save for surahs of up to 56 words and eleven ayahs |

No word of the Quran is typed in a note. `[[4:3]]` stands for the third word of the fourth ayah on the page, and the page puts the Arabic there.
`{{length}}` and `{{rules}}` in an answer are filled from the text, so a number can't be wrong while the text is right. `tests/surahs.test.mjs` checks that every
token points at a word that exists.

## To add a surah

1. Add its number to `src/lib/surahs/numbers.js` and run `scripts/surah-text.mjs`. It stops when the two Arabic texts differ.
2. Read every line of `latin(text)` against a recitation. New words can need a new entry in `OWN_WAW`: a waw that belongs to the word and is not "and".
3. Write its note. Look up word positions in the text, never from memory. Name a hadith with collection and number, and its grade when it is weak.
4. Draw its pictures with `render.mjs` and `export.mjs`, look at them, and add its line to the tests if a rule or spelling is new.

> ⚠️ The older signs U+0656, U+0657 and U+065E for an open tanween belong to the fonts of the King Fahd Complex. In Amiri Quran one of them is an
> empty box and the others are different signs. `scripts/surah-text.mjs` writes U+08F0 to U+08F2 instead.

> ⚠️ The reading and the colours are for a reader who stops at the end of each ayah and at the pause signs. Joining two ayahs changes both. A maddah at
> the end of an ayah is therefore not red.

> ⚠️ The Tajweed notes were written from the text and from standard teaching. A Tajweed teacher of the college has not read them yet. The pages claim no
> reviewer, and should not until somebody has.

The ticks above the text are plain CSS (`.surah-view` in `globals.css`); nothing on these pages needs a script of its own. The hero shows the first ayah of the
surah itself in place of the verse the other pages choose ([[site-look]]).

> ⚠️ In a long surah the browser draws only the ayahs near the screen (`content-visibility`). A link to one ayah then landed thousands of pixels away, because
> the heights above it were guesses. With a target in the text (`:has(:target)`) everything is drawn at once. Keep both halves of that rule together.
