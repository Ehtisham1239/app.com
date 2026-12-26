---
id: CHK-015
type: checkpoint
date: 2026-12-26
---
# CHK-015 Search issues found by the page audit

Hub: [[000-OQC-SEO-Hub]] · how-to: [[public-links]] · previous: [[CHK-014-articles-2026-12-25]]

An audit read all 178 pages of the sitemap for five things: can they be found, do they answer, can an assistant quote them, does a
visitor know what to do, and are the facts true. Search Console added which pages Google has indexed.

**Observed**
- 15 articles were not in Google: seven unknown to it, eight known but not read. Other articles were almost the only pages that
  linked to them.
- The US country page linked to eight state pages that are closed to search, and to none of the open city pages.
- 17 fixed pages had no date in the sitemap. The learning guides showed no date at all.
- Verse and hadith numbers were plain text, so a reader could not open the source.
- "Editorial standards" said every article shows one writer's name. 64 of 110 articles carry the name of the college.
- The reviews page asked for a review and showed none.
- A list position in the blog's structured data was wrong from the second page on.

**Implemented**
- Source links, writer pages, reading lists under the learning guides and more links under the courses: [[public-links]].
- The reviews are on `/reviews`, three of them on `/free-trial`. No rating markup, because Google does not show stars for reviews a
  site collects about itself.
- Honest dates for every page in the sitemap. `STATIC_PAGES_REVIEWED` in `src/lib/seo.js` is the day somebody last read the fixed
  pages; change it only after reading them.
- `20261226120000_search_fixes.sql`: short country names in three headings, a first sentence that says what the college is, the
  Hifz course with an example week, and the corrected editorial standards.

**Left as it is, on purpose**
- The long trial form, four pages without a picture on phones, and clocks instead of pictures on country pages.
- `/locations/united-arab-emirates/dubai` stays closed to search: opening a page for a city in the UAE needs the owner's yes.

**Needs a person**
- Who Qari Bilal is: training, languages, since when. Without facts from the college his page is only a list.
- Hostinger's CDN answers two crawlers with 429 on every address: GPTBot (OpenAI) and meta-externalagent (Meta). OpenAI's search
  crawler and the others get the page. The setting is in the hosting panel under the CDN's AI audit.

**Next action:** on 9 January 2027 check in Search Console whether the 15 articles are indexed; around 23 January compare the changed
pages with the 28 days before.
