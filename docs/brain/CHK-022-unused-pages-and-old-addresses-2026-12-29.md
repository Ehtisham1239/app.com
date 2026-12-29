---
id: CHK-022
type: checkpoint
date: 2026-12-29
---
# CHK-022 Unused pages removed, old addresses answered

Hub: [[000-OQC-SEO-Hub]] · how-to: [[location-pages]], [[site-address]] · decisions: [[ADR-001-location-link-ring]], [[ADR-006-city-guides]] · previous: [[CHK-021-where-to-start-and-hifz-time-2026-12-29]]

**Request** (owner, 29 December 2026): pages with errors or that are blocked may be deleted, pages that keep the site from ranking may be
removed completely, and the 403 and 404 errors should be put right.

**Observed**
- *403:* four addresses in Search Console, all of the old WordPress site on the bare domain, last asked for in the autumn. None of them
  answers 403 any more. Three gave 410; `/wp-*.php`, a line of the old `robots.txt` that Google took for an address, gave 404.
- *404:* most addresses in the list already led to the right page, but Google had not asked for them again since the summer or autumn. Still
  without a page: the old quizzes, `/sign-in`, `/lp-profile`, `/hifz-quran.html`, the home page with an old plugin's query, and two landing
  pages that Googlebot asked for on 11 December.
- *Server errors:* Google met them on two days in the middle of December and once on 24 December, always on the menu pages that every page
  preloaded. The preloading stopped on 25 December ([[public-links]]); the crawl report shows none since.
- *Place pages:* most countries and cities carried the template text, were hidden from search and had brought nobody. Google still held copies
  of many of them from the end of October.
- *Blocked by robots.txt:* one address, `/parents`. It is the parents' portal and stays blocked on purpose.
- *Articles:* no two are copies of each other. Those that Google has not opened yet are new; none was removed.

**Implemented** (`20261229140000_retire_unused_place_pages.sql` and the code)
- 27 countries with their cities, and 25 other cities, have no page any more. Old links lead one level up, in one stop. The CMS rows are archived.
- The old quizzes lead to the tests the site has today, `.html` names to their pages, the two landing pages to their courses, the old student
  profile to `/login`, and an address with the old plugin's query to the page without it.
- `/sitemap-moved.xml` shows Google what has moved.
- Code that only served retired pages is gone: the three city-states and the Lithuania title.

**Production verified** (29 December 2026, commit `760a8d3`, #556)
- The site was live at 07:36 UTC, the CMS rows were archived at 07:37 UTC: 103 rows, no other row changed.
- On the live site 213 old addresses (the removed places on www, the old names on www and on the bare domain) reach their page in one stop.
  The 71 places that keep a page answer 200, and no page links to a removed one. The main sitemap is unchanged at 196 addresses.
- Search Console read `/sitemap-moved.xml` without an error at 07:39 UTC.
- The speed audit of the pull request stopped at one page that did not answer its machine in time. All 196 pages answered 200 right after, the
  slowest first byte at 1.2 seconds.

**Kept, and why**
- The five markets with all their cities and states, the sixteen guides, and every place that has brought a visitor from search or a request.
- The 410 answers for WordPress files and the spam posts of 2012-13.

**Next action:** on 26 January 2027, with the review of the location pages, look whether the retired addresses have left the index; after March 2027
remove the temporary sitemap ([[site-address]]).
