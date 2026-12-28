---
id: CHK-016
type: checkpoint
date: 2026-12-28
---
# CHK-016 Twelve guides for people who are learning to read

Hub: [[000-OQC-SEO-Hub]] · how-to: [[site-voice]] · previous: [[CHK-015-search-fixes-2026-12-26]]

The Tajweed guides are the articles that Google and its AI answers show most. The questions next to them had no page here: the letters
of each noon rule, the vowel signs, sun and moon letters, tanween, what the seventeen lessons of Noorani Qaida are, the surahs in
numbers, Juz Amma, the places of sajdah, and what a hafiz and an ijazah are.

**Implemented**
- Twelve articles (`20261228150000_quran_reading_guides.sql`): `noorani-qaida-lessons`, `arabic-harakat`, `sun-and-moon-letters`,
  `tanween-in-arabic`, `izhar-letters`, `idgham-letters`, `iqlab-letter-and-examples`, `how-many-surahs-in-the-quran`,
  `juz-amma-surahs`, `sajdah-in-the-quran`, `hafiz-meaning`, `ijazah-and-hafs-an-asim`. Each starts with the answer and has a table, a
  drawn chart and questions.
- 22 links to them from older articles, a "Free guides" column in the footer, lines on `/blog`, under the courses and under the learning
  guides. "Keep reading" now offers the neighbours of a guide first (`SERIES` in `src/lib/article-resources.js`): after izhar come
  iqlab, ikhfa and tanween, not an article on choosing a teacher.
- The makharij chart has a drawing of the nose, mouth, tongue and throat (`20261228160000_makharij_chart.sql`, run after the release).
- `/glossary` leads tanween, izhar, idgham and iqlab to their own guides and has four more words (harakat, sun and moon letters, hafiz,
  ijazah).
- The writer pages of [[CHK-015-search-fixes-2026-12-26]] could not be read by crawlers, because robots.txt closed everything that begins with
  `/auth`. Repaired the same day in #545.

**How the numbers were made**
- Every count comes from the Hafs text of the npm package `quran-json` 3.1.2 and the rules in `src/lib/tajweed.js`. Idgham was counted a
  second time with a separate script: the same total for each of the six letters, 75:27 left out.
- Two mistakes were found that way. Izhar in the published noon guide was one short (6:26 writes its hamza over a joining line), and a
  thin space inside one word of 2:72 made the word count one too high. The right numbers are 3,135 and 77,428.
- Quran words are copied from that text by surah, ayah and word number, never typed.
- Signs that differ between prints are named as such: the shaddah after idgham in ya and waw, the tiny noon before a joining alif.

**Released** 28 December 2026 with #544 (`5d341b8`)
- Live: the twelve guides, their charts and questions, 192 addresses in the sitemap, the writer page open to crawlers. The page audit of the
  live site found no failure on 192 pages. Bing and the other IndexNow engines were told about the changed pages.

**Needs a person**
- A Tajweed teacher of the college reads the twelve guides once. They were checked against the text and against published sources, not
  by a teacher.

**Next action:** on 11 January 2027 check in Search Console whether the twelve guides are indexed; around 25 January compare which searches
show them and answer the ones that are close to the first page.
