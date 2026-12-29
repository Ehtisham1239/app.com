---
id: CHK-021
type: checkpoint
date: 2026-12-29
---
# CHK-021 Where should I start, and how long would my Hifz take?

Hub: [[000-OQC-SEO-Hub]] · how-to: [[article-practice]], [[trial-form]] · previous: [[CHK-020-practice-on-the-page-2026-12-29]]

**Observed**
- Visitors who do not know which course fits had a table, a text and the trial form, where "Not sure yet" is the first choice. Nothing told
  them on the page.
- The Hifz course stands just behind the first page of Google for several searches. Its text answers the usual questions; "how long would
  it take *me*" was answered with a table for people without holidays.
- `/quran-study` had a search title that promised quizzes and a juz finder, and a heading that did not.

**Implemented** (`20261229110000_where_to_start_and_hifz_time.sql` and the code)
- Five things to read aloud, on `/courses` and in the article on Noorani Qaida or Quran reading. The result names the course and the place in
  it, and the button opens the trial form with that course chosen.
- A Hifz calculator in the article on how long Hifz takes: lines, days, goal and weeks without new lines give the years, the month of
  finishing, what one knows after a year and what there is to revise by then.
- Links from the home page, `/learn`, `/quran-study`, `/llms.txt` and the pages of the Hifz and the Qaida course.
- The trial form understands `?course=hifz-quran` as well as the number of the course.

**How the answers were checked**
- The sums give the four rows of the article's table (juz in weeks exactly, the whole Quran within two months of the rounded words).
- The first three samples are the article's own; the ayat 88:15 and 113:2 were copied by a script and agree in two sources.
- All six results were reached by tapping at 360, 390 and 1280 pixels, and the form showed the right course each time.

**Production verified** (29 December 2026, commit `ca30dae`, #554)
- Two titles and two links were changed at 05:15 UTC with a check of all four rows; the code was live at 05:17 UTC.
- On the live site: 196 pages answer 200, 388 internal links and 1,268 links with `#` find their place, no picture is missing. All six
  results of the check, the Hifz sums and the chosen course in the trial form were tried by tapping at 390 pixels.
- Google read `/ramadan-2027` at 04:41 UTC on the same day, 49 minutes after it went live, and had it in its index before 05:25 UTC. Several
  older articles are still unknown to Google although they stand in the sitemap, and of some changed pages it has a copy from October or
  November; the owner can ask for them in Search Console, about ten a day.

**Needs a person**
- A teacher of the college reads the six results once and says whether they would send a learner to the same place.

**Next action:** on 26 January 2027 look how many trial requests carry a course, compared with December, and how the two articles are shown
for "how long does it take to memorize the quran" and "noorani qaida or quran".
