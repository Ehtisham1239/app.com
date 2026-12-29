---
id: CHK-019
type: checkpoint
date: 2026-12-28
---
# CHK-019 When is Ramadan 2027, and how long does the Quran take to read

Hub: [[000-OQC-SEO-Hub]] · how-to: [[ramadan-pages]], [[site-voice]], [[public-links]] · previous: [[CHK-018-phone-forms-and-letters-2026-12-28]]

**Observed**
- `/ramadan-2027` answered 404, and the pages for the USA and Australia had one page each leading to them. No page said when Ramadan is for
  readers anywhere else, or when the last ten nights begin.
- Public keyword data: many people look for the dates in these weeks, few strong sites answer, and "how long does it take to read the
  Quran" has almost no competition. The site had no page for it.
- `/glossary` and `/quran-study` had one and two pages leading to them, not counting the footer.
- The Australian pages said Eid is around 9 March. By the published rule of the Australian Fatwa Council it is more likely 10 March.

**Implemented** (`20261228220000_ramadan_and_reading_time.sql` and the code)
- The page `/ramadan-2027`, linked from the footer, the home page, "More from the college", eight articles and ten country and city pages.
- The article `how-long-does-it-take-to-read-the-quran`: hours by speed, a way to time yourself on Al-Mulk, days, single surahs.
- 14 articles and 22 country, city and resource pages lead on, to the Ramadan page of their country or to the new article. Eid on the Australian, British and UAE pages reads
  "9 or 10 March".
- A third link in the box beside an article ([[public-links]]).

**How the dates and numbers were made**
- Dates of the first fast and of Eid in North America: read on the site of the Fiqh Council on 28 December 2026.
- New moon and moonset of 8 March 2027: worked out with PyEphem and with Astropy, which agree to the minute. On that evening the moon sets
  before the sun in Sydney and Perth, and after it in Dubai, London and North America.
- Words and pages: the Hafs text of `quran-json` 3.1.2 (77,428 words) and the Madinah print (604 pages). The thirty starts of the juz and
  their pages agree with the Quran.com data.
- The verse in the hero is copied from the text by a script that first had to reproduce the ten verses already on the site letter by letter.

**Production verified** (29 December 2026, commit `2f45a6a`, #548)
- The database change was applied at 03:50 UTC and compared itself with the tested texts, 37 rows; the code was live at 03:52 UTC.
- All 196 pages of the sitemap answer 200, 388 internal links lead somewhere, no picture is missing. The calendar has 30 rows.
- The change notices were accepted: 41 addresses by IndexNow, the article feed by the WebSub hub.

**Needs a person**
- Somebody looks at the site of the Australian Fatwa Council in the last days of January and again around 1 March, and changes the pages if
  its date differs ([[ramadan-pages]]).

**Next action:** on 11 January 2027 check in Search Console that Google has the page and the article; around 25 January look which searches
show them. After 10 March take the Ramadan links out again ([[ramadan-pages]]).
