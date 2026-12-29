---
title: How the site's words are written, and where they live
type: subsystem
created: 2026-12-25
updated: 2026-12-29
sources:
  - code: src/lib/search-intent.js
  - code: src/lib/market-guides.js
  - code: src/lib/country-hubs.js
  - code: src/lib/course-support.js
  - code: src/lib/article-resources.js
  - code: src/components/site/location-page.jsx
  - code: tests/plain-words.test.mjs
  - code: scripts/keyword-coverage.mjs
  - code: supabase/migrations/20261225210000_plain_copy.sql
  - code: supabase/migrations/20261225230000_article_rewrites.sql
  - code: supabase/migrations/20261225234500_older_articles.sql
  - code: tests/article-rewrites-migration.test.mjs
  - code: src/lib/constants.js
  - code: src/components/site/blog-index.jsx
  - code: src/lib/australia-regions.js
  - code: src/lib/place-guides/index.js
  - code: supabase/migrations/20261229200000_two_uae_articles.sql
  - code: supabase/migrations/20261226010000_teachers_and_course_lengths.sql
  - code: supabase/migrations/20261228150000_quran_reading_guides.sql
  - code: src/app/llms.txt/route.js
  - code: src/lib/key-facts.js
  - code: supabase/migrations/20261228190000_one_page_for_each_search.sql
  - code: supabase/migrations/20261229170000_sources_where_the_claim_stands.sql
  - code: scripts/check-quran-quotes.mjs
verified_at: 09b662a
---

# How the site's words are written, and where they live

The owner asked on 25 December 2026 for a site that reads as if people wrote it. The look is in [[site-look]]; this page is
about the words. The old texts told a parent to "discuss a suitable starting point" on nearly every page and seldom said what
happens in a lesson.

## How to write for the site

- Say what happens: "The teacher hears you read and tells you where to start", not "discuss a suitable starting point".
- Name who does it. A coordinator finds the teacher and agrees the time. The teacher listens and corrects.
- Write to the parent or the learner as "you". Short words, whole sentences, no slogans.
- One place for each fact. The trial, the sibling discount and the make-up rule are not repeated under every heading.
- Nothing invented: no numbers, promises, reviews or teacher claims that the college has not given.
- A teacher preference is a request. Admissions checks who is available and says so before anything is arranged.
- Every plan starts with the 3-day trial except the Weekend plan.

`tests/plain-words.test.mjs` fails when one of the old phrases returns to the site's own code. It cannot see the CMS, so read
a new page aloud before publishing it.

## Articles

- One subject per article. If another article already answers the question, link to it instead of saying it again.
- About 400 to 850 words. Give the answer first, then a table, a plan or a list that a parent can use the same day.
- Name the source beside the fact: surah and ayah, hadith collection and number, the official page for school terms and clock
  changes. Say which year a date belongs to.
- Eight categories (`ARTICLE_CATEGORIES` in `src/lib/constants.js`; the editor offers only these) and at most three short tags.
- Titles in sentence case that say what the reader gets. A search title of its own only when the title is too long.
- An article that carries a teacher's name is shown to that teacher after a rewrite.

> ⚠️ The first blog page holds 13 articles and later pages 12 (`getPostPage`), because one wide card and twelve small ones
> leave no gap in rows of two or three. Another number brings the gap back.

On 25 December 2026, 92 of the 110 articles were written again: 55 long ones of that month (20261225230000) and 37 older ones
(20261225234500), many of which shared whole sections with each other under different country names. The database keeps the
older versions in `content_revisions`; the panel has no button for them, so bringing one back takes an SQL update.

> ⚠️ `PRACTICE_GUIDES` in `src/lib/article-resources.js` links to headings inside three articles from the home page and the blog.
> Renaming such a heading breaks the jump without an error. `tests/article-rewrites-migration.test.mjs` checks two of them.

On 28 December 2026 twelve guides for people who are learning to read were added (20261228150000), each on something parents and learners
look up: the letters of a noon rule, the vowel signs, the surahs in numbers, Juz Amma, sajdah, what a hafiz is. They may reach 1,000
words when a table needs the room. Every number in them was counted from the Hafs text; [[CHK-016-reading-guides-2026-12-28]] says how.

> ⚠️ Printed copies differ. The Madinah print and the copies from Pakistan and India write some signs differently (the shaddah after idgham
> in ya and waw, the tiny noon before a joining alif, the shifted strokes of tanween). Say which print a sentence about "the page" means.

"Keep reading" under an article offers the neighbours in `SERIES` first (`src/lib/article-resources.js`): the noon rules together, the
letters together, the first steps in reading together. After that it prefers the reader's own country and puts other countries last. It knows the country from the
article's tags (`COUNTRY_TAGS` in `src/lib/article-resources.js`), so an article about one country needs that country as a tag.

> ⚠️ A length of time is stated in two places: on the course and in an article with the arithmetic (Hifz, Noorani Qaida). Until 26
> December 2026 the Hifz course said "two to four years" and the article "about seven" for five lines a day. Change both.

Two places in the code describe single articles in a few words: the topic lists above the cards on `/blog`
(`src/components/site/blog-index.jsx`) and `/llms.txt`. When an article gets another subject, change its line there too.

## Where a claim comes from

A teacher of ours can say what happens in lessons. Anything beyond that (how long a habit takes, how much sleep a child needs, when the
clocks change, how many places of articulation there are) links to the place it comes from. Since 29 December 2026 nearly every article
has at least two such links.

- Link the original: the authority, the study by its DOI, the hadith by collection and number, the poem itself. Another blog is not a source.
- Say no more than the source says. A study of school lessons stays a study of school lessons, and the sentence beside it may say that
  nobody has counted this for Tajweed.
- The words of the link say what stands there ("9 to 12 hours of sleep"), not "source" or "here".
- References in the form "(94:5)" and "Sahih al-Bukhari 5027" become links on their own (`src/lib/source-links.js`).
- Lines of al-Jazariyyah and Tuhfat al-Atfal are copied from the files of the Open Islamicate Texts Initiative. Quran examples are copied by
  a script. Neither is typed.

> ⚠️ `/editorial-standards` says how many Quran examples were compared with the Hafs text, and on which day. After adding or changing
> examples run `node scripts/check-quran-quotes.mjs quran.json` and change the number and the date on that page.

## One main page for each search

Google shows one page of ours for a search, and it picks for itself when several say the same. In December 2026 it picked articles about
single countries for "online Quran classes for adults". So each of these searches has one page that carries its words in the heading, and the
articles beside it take a narrower title and lead back to it.

| Search | Main page | Articles beside it |
| --- | --- | --- |
| online Quran classes for adults | `/learn/quran-for-adults` | one for each country, work, flexible hours, private lessons |
| online Quran classes for kids | `/learn/quran-for-kids` | one for each country, ages, one lesson, choosing |
| Quran classes for reverts, new Muslims | `/learn/quran-for-reverts` | first steps, who can help |
| female Quran teacher | `/learn/female-quran-teacher` and `/teachers` | women and girls, the USA, Australia |
| Quran reading or recitation classes | `/courses/quran-nazara` | feedback, short surahs, comparing programmes |
| online Quran classes USA | `/locations/united-states` | `/usa-quran-classes` is about the free trial for US families |
| Quran classes near me | `/blog/quran-classes-near-me`, city pages for their own city | mosque or online |
| Quran vocabulary, words of the Quran | `/blog/most-common-words-in-the-quran` | eighteen small words, first year of Arabic |
| when is Ramadan 2027, Ramadan calendar | `/ramadan-2027` ([[ramadan-pages]]) | the pages for the USA and Australia, the family plan |
| how long does it take to read the Quran | `/blog/how-long-does-it-take-to-read-the-quran` | how long the letters take, slow readers |

> ⚠️ A new article about adults or children needs a link to the main page in its text and must not take the main page's words as its title
> without something narrower ("in Canada", "around shifts"). `tests/one-page-for-each-search.test.mjs` holds the headings and the links.

> ⚠️ The heading of a guide lives in the CMS (`pages.title`) and in `src/lib/learning-guides.js`. Change both. The box below the heading
> (`SEARCH_INTENTS`) must say something else.

## Where the words are

| Words | Where |
| --- | --- |
| Introductions of courses, learning guides and the five countries | `src/lib/search-intent.js` |
| Country guides, steps and questions | `market-guides.js`, `country-hubs.js`, `us-hub.js`, `uk-hub.js` in `src/lib` |
| Text shared by all country and city pages | `location-page.jsx`; see [[location-pages]] |
| Countries, cities, US states and Australian regions without a CMS text | `src/lib/place-guides`; see [[location-pages]] |
| Clock and advice for the Australian states | `src/lib/australia-regions.js` |
| The US trial page (Google Ads) | plain HTML in `public/usa-quran-classes`; the headings behind `?v=` belong to Google Ads groups |
| Teacher profiles, length of a course | CMS; last rewritten by `20261226010000_teachers_and_course_lengths.sql` |
| Course texts, questions, About, learning guides, two state pages | CMS; last rewritten by `20261225210000_plain_copy.sql` |
| Two questions per course when the CMS has none | `src/lib/course-support.js`, the same words as the CMS rows |
| Articles | CMS; 92 last rewritten by `20261225230000_article_rewrites.sql` and `20261225234500_older_articles.sql`; twelve added by `20261228150000_quran_reading_guides.sql`, two by `20261228190000_one_page_for_each_search.sql`; sources and examples in 104 of them by `20261229170000_sources_where_the_claim_stands.sql`; two on the UAE written again by `20261229200000_two_uae_articles.sql` |
| Links beside an article | `src/lib/article-resources.js`; every article has a subject there |

> ⚠️ Every page has a topic that must stay in its visible text. When the home page subtitle was shortened, "learn Quran online"
> disappeared with it, and only the audit after the merge noticed ([[live-audit]]). Before merging a change of wording, run
> `node scripts/keyword-coverage.mjs http://127.0.0.1:3333 /tmp/kw` against a local build.

> ⚠️ A course introduction appears once, in the hero. The heading below it opens the course text.

> ⚠️ A new article needs a line in `articleTopics`. Without one it gets the general links, as 52 December articles did.

> ⚠️ The words under the trial video repeat what the video says, so they are the one place the test skips.
