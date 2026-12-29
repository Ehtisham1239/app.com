---
id: CHK-017
type: checkpoint
date: 2026-12-28
---
# CHK-017 One main page for each search

Hub: [[000-OQC-SEO-Hub]] · how-to: [[site-voice]], [[public-links]] · previous: [[CHK-016-reading-guides-2026-12-28]]

**Observed** (Search Console, 28 November to 25 December 2026, query with page)
- For searches about classes for adults Google picked articles about single countries and a few country pages. The page made for them,
  `/learn/quran-for-adults`, did not come up. It was called "Quran Learning for Adult Beginners", four of 29 articles for adults linked to
  it in their text, and Google had last read it on 16 November.
- The same for kids: `/learn/quran-for-kids` stood far behind an article about one lesson. Three of 35 articles linked to it in their text.
- `/courses/quran-recitation` still came up for "recitation course". It leads to the reading course, which did not use the word.
- Searches with "near me" and for Quran vocabulary had no page.

**Implemented** (`20261228190000_one_page_for_each_search.sql` and the code)
- The learning guides carry the words people type as their heading, and the link texts to them say the same. The guides for adults and
  kids say more about a lesson, how long the letters take, safety, and list the article for each country.
- Facts at the top of four guides: who it is for, the lessons, the lowest published fee and the trial (`guideFacts` in
  `src/lib/key-facts.js`). The fee is read from the plans and left out when there is none in USD. Tajweed and Islamic studies show no
  fee, because the lowest plans don't cover them.
- 14 articles for adults and ten for children link to their main page, in different words.
- "Who we teach" in the footer leads to the pages for kids, adults, new Muslims and a female teacher from every page of the site. The home
  page links to the first two with the words of their headings.
- Two articles: `most-common-words-in-the-quran` and `quran-classes-near-me`. The second says first that the college teaches online only.
- The reading course names recitation in its heading, search title and questions. The guide to the Quran in numbers answers how many words
  there are. The glossary has the word glossary in its heading. `/trial-video`, `/verify-certificate` and `/editorial-standards` lead on.

**How the words were counted**
- By dictionary form, from the Quranic Arabic Corpus (University of Leeds) in the edition of the `quran-morphology` project on GitHub.
  Only words whose number agrees with the list on corpus.quran.com are in the tables. "Day" is the sum of three lines there.
- The name Allah was counted a second time in the Hafs text of `quran-json` 3.1.2: 2,699 in both, and five times allahumma.
- 300 dictionary words and the pronouns cover 75 percent of the text, 437 cover 80. The often quoted "80 percent with 300 words" is wrong
  by this count.
- Two of the forty examples were wrong at first (a neighbouring word, and another verb with the same meaning). Looking every example up by
  surah, ayah and word number found them.

**Left as it is**
- The audit warns that the first picture of `/teachers`, `/locations`, `/free-trial` and `/verify-certificate` loads late. The first two
  are small pictures under a heading, and the others are not shown on phones, where an early load would only cost data.

**Released** 28 December 2026 with #546 (`9e3defc`)
- Live: 194 addresses in the sitemap, all open; no broken link among 386 internal ones; the page audit found no failure. Bing and the other
  IndexNow engines were told about the 45 changed pages.

**Next action:** around 11 January 2027 check that Google has read the two guides and the two articles again; around 25 January look which
page comes up for "online Quran classes for adults" and "for kids". If an article still wins, make that article shorter, not the guide longer.
