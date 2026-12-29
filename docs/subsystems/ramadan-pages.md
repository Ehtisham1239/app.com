---
title: Ramadan pages
type: subsystem
created: 2026-12-28
updated: 2026-12-29
sources:
  - code: src/lib/ramadan.js
  - code: src/lib/juz.js
  - code: src/lib/sunset.js
  - code: src/app/(site)/ramadan-2027/page.jsx
  - code: src/app/(site)/ramadan-2027/[country]/page.jsx
  - code: src/components/site/ramadan-usa.jsx
  - code: src/components/site/ramadan-australia.jsx
  - code: src/components/site/ramadan-tables.jsx
  - code: src/lib/ramadan-questions.js
  - code: tests/ramadan-pages.test.mjs
  - code: src/components/site/explore-links.jsx
  - code: supabase/migrations/20261228220000_ramadan_and_reading_time.sql
  - ext:  https://fiqhcouncil.org/ramadan-2027-announcement/
  - ext:  https://anic.org.au/commencement-of-the-holy-month-of-ramadan-1447h-2026/
verified_at: 09b662a
---

# Ramadan pages

`/ramadan-2027` answers when the month begins, who decides, when the last ten nights and Eid are, and gives iftar times in ten cities and
a calendar with the juz of each day. Under it stand `/ramadan-2027/united-states` and `/ramadan-2027/australia`. All three take their
dates from `src/lib/ramadan.js`; the family plan and the city pages in the CMS repeat a few of them.

The two country pages share the frame, the tables and nothing else (29 December 2026). Before, more than half of the six-word phrases of one stood
on the other, which gives a search engine no reason to show both. Each now has sections and questions of its own (`ramadan-usa.jsx`,
`ramadan-australia.jsx`, `ramadan-questions.js`):

| | USA | Australia |
| --- | --- | --- |
| The start | the crescent of 7 February is easy to see, so councils and sightings should agree | the rule gives 8 February, but nobody is likely to see the moon there |
| Eid | 9 March by the council, 10 March where the moon has to be seen | 10 March is more likely |
| Iftar | the fifteen US pages, early evening, later every day | the eight capitals, up to 8:25 pm, earlier every day |
| School | days off in ten districts, no federal holiday | Term 1 in every state, Monday 8 March a holiday in four of them |
| Lessons | on both sides of an early iftar | in the morning or at the weekend |
| Reading | 29 days, 21 pages a day | 30 days, 20 pages a day |

| What | Where it comes from |
| --- | --- |
| First fast 8 February, Eid 9 March in North America | declaration of the Fiqh Council of North America |
| Eid in Australia more likely on 10 March | rule of the Australian Fatwa Council, applied to the new moon of 8 March (`MOON_8_MARCH`) |
| The crescent of 7 February (`MOON_7_FEBRUARY`) | moonset minus sunset from PyEphem and Astropy, which agree to the minute |
| School dates | the city, state and region pages ([[location-pages]]); public holidays by the laws of the states |
| Iftar | sunset at the city centre (`sunsetMinutes`), rounded to five minutes |
| Juz and page | `JUZ_STARTS`, checked against the Quran.com data for all thirty |
| "Checked on" | `RAMADAN_CHECKED`, one date for readers, structured data and sitemap; the country pages carry the day of their last change (`RAMADAN_COUNTRIES_UPDATED`) |

The rules of the owner hold for all three pages: no Quran or hadith text in the body, no suhoor times, and the mosque has the last word.
The verse in the hero (2:185) is the one every page has ([[site-look]]).

> ⚠️ When a council announces a date (Australia about a week before the month, the UAE on the evening itself), change the table in the
> page, the questions, `RAMADAN_CHECKED`, and search the CMS for "9 or 10 March". The Australian city pages carry the date in their text.

> ⚠️ A night belongs to the day after it. The 27th night is the evening of the 26th fast. `ramadanKeyDates` counts it that way and a test
> holds it; a table written by hand is easily one day late.

> ⚠️ Sunset times look an hour wrong in Vancouver, Calgary and Winnipeg and are right: British Columbia, Alberta and Manitoba stopped
> changing their clocks in 2026. The rule is in the code ([[location-pages]]), so older machines agree.

## After the month

After 10 March 2027 take the Ramadan row out of `src/components/site/explore-links.jsx` (it stands before "About the college", which it
pushes out of the eight that are shown), out of the footer (`src/app/(site)/layout.jsx`) and off the home page. The pages stay; the
countdown says by itself that the month is over. For 2028 the calendar of the Fiqh Council has the first fast on 28 January: keep the
address `/ramadan-2027` for its year and give the new year a page of its own.
