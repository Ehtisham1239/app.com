---
id: CHK-024
type: checkpoint
date: 2026-12-29
---
# CHK-024 Every page open to search

Hub: [[000-OQC-SEO-Hub]] · how-to: [[location-pages]], [[public-links]], [[site-address]], [[parent-portal-draft]] · decisions: [[ADR-006-city-guides]], [[ADR-001-location-link-ring]] · previous: [[CHK-023-sources-and-sunset-2026-12-29]]

**Request** (owner, 29 December 2026): every page that exists should be crawled and indexed, with no noindex tag anywhere. The parents' page
becomes a draft instead of a blocked page. The articles Google has not opened are opened and checked. What has problems or is blocked goes
completely, from the code too. The failed lines in Search Console are put right for www and for the bare domain.

**Observed**
- *Hidden places:* Google still showed most of them from copies of October, so they would have dropped out one by one.
- *Copies of the trial form:* every link with a country, a plan or a course was an address of its own to Google.
- *Redirects in Search Console:* `http`, the bare domain, a slash at the end and names of the old site. Each leads to its page in one or two stops.
  A redirect never passes "Validate fix", because it is not meant to be a page.
- *Articles that Google had not opened:* no error on any of them, and most are good. Two on the UAE repeated general advice in form-letter sentences.
- *Parent portal:* no result published, so nobody had anything to look up there.

**Implemented**
- 54 places have a guide of their own: 19 countries, 24 cities, eight US states and three Australian regions (`src/lib/place-guides`).
  School dates, sunsets, languages at home, the sounds each language lacks. `20261229190000_open_every_place_page.sql` opens their CMS rows.
- Pages without a text of their own are gone, each address leading to the page that answers for it: seven UAE cities, five Australian
  states, the school subjects, the list of US states, the old sign-in page.
- The drawing of the year's sunset ([[CHK-023-sources-and-sunset-2026-12-29]]) stands on all of them: every country, ten US states, three Australian regions.
- `/usa-quran-classes` is open, with a title and a description about the free trial.
- The parent portal is a draft behind one constant.
- One address for the trial form and for the fees (`plainChoiceLink`).
- The two UAE articles are new at their old address (`20261229200000_two_uae_articles.sql`): Juz Amma between Eid and the summer, and who sits with the
  child while both parents work. The teachers page links to three articles on choosing a teacher.

**Locally verified** (production build with the CMS rows as after the migration)
- All 251 addresses of the sitemap answer 200, name themselves as canonical and carry no noindex. No two share a title. No page links to an
  address that redirects.
- The choices reach the trial form by mouse, finger, keyboard, screen reader and in a new tab; without JavaScript the plain form opens.

**Next action:** after the release run "Validate fix" in both Search Console properties and ask for the most important new pages. On 26 January 2027 read
the results of the opened places; nothing is hidden again.
