---
id: CHK-025
type: checkpoint
date: 2026-12-30
---
# CHK-025 Surahs with transliteration, meaning and Tajweed

Hub: [[000-OQC-SEO-Hub]] · how-to: [[surah-pages]], [[tajweed-colours]], [[lesson-plates]] · previous: [[CHK-024-every-page-open-2026-12-29]]

**Request** (owner, 29 December 2026, in chat): a master plan for search and AI answers, "end to end, full authorization". Its largest open part was a
content cluster of its own for Quran reading. What to write first was left to the engineer.

**Observed**
- People look for a surah by its name and the word transliteration, far more often than for a class. The site had no page for any surah.
- Small teaching sites stand on the first two result pages for these searches, so the field is not closed to a school.

**Implemented**
- 45 pages (`/surahs/<name>`), the list `/surahs` and `/surahs/last-10-surahs`: [[surah-pages]].
- The rules, colours and counts come from one place (`src/lib/ayah-rules.js`), the Latin letters from the vowel signs (`src/lib/latin.js`).
- 67 pictures drawn from the text.
- Madd rules in the Tajweed code (`maddOf`), with the red that stands on them ([[tajweed-colours]]).

**Locally verified** (production build)
- Arabic: 971 ayahs compared letter by letter with a second source. English: compared with a second copy of the 1930 print.
- Rules: compared with a published annotation of the whole Quran. All 5,317 places of the long madd are found; the 50 that carry another name do so on
  purpose, and [[tajweed-colours]] says why.
- All 47 addresses answer 200 at 360 px with one h1, nothing wider than the screen and no script error. The ticks, the links to a page of the print, links
  to one ayah and the printed version were tried by hand.
- 931 tests pass.

**Production verified** (30 December 2026, commit `e762b48`, #565)
- All 47 addresses answer 200 with their own title, description and canonical, one h1 and no noindex. They stand in the sitemap (298 addresses) and in `/llms.txt`.
- Change notices were sent for them, for `/learn` and for `/quran-study` ([[change-notices]]).

**Not verified:** no Tajweed teacher has read the notes. The pages claim no reviewer.

**Next action:** guides of their own for the madd, the meem at rest and the ghunnah, to which the rule names on these pages then lead. After 28 days
(27 January 2027) read which surahs bring visitors and which of them open the trial form.
