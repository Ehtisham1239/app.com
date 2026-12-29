---
id: CHK-020
type: checkpoint
date: 2026-12-29
---
# CHK-020 Something to do in the guides: tests, a juz finder and a calculator

Hub: [[000-OQC-SEO-Hub]] · how-to: [[article-practice]], [[letter-finder]], [[tajweed-colours]] · previous: [[CHK-019-ramadan-and-reading-time-2026-12-28]]

**Observed**
- The guides to single Tajweed rules answer their question in the first lines, and a search result shows those lines. A reader who only
  wants the list has no reason to open the page (inferred from Search Console).
- "Quiz", "test" and "calculator" are things a result page cannot give away, and nothing on the site offered them except the letter finder.

**Implemented** (`20261229090000_titles_for_the_tests.sql` and the code)
- Six letter tests, a quiz on the four noon rules in two guides, a quiz on the stop signs, a juz finder for 604 pages and 114 surahs, and a
  reading-time calculator with the day on which the reader will finish.
- Eleven search titles and descriptions name them. The visible headings and the texts of the guides did not change.
- `/quran-study` begins with the list of these tools; `/llms.txt` names them.
- The hover colour for links inside an article no longer touches buttons (their words became dark green on green).
- The Markdown copy for AI assistants leaves out form fields.

**How the answers were checked**
- Every phrase of the quizzes stands in a published guide mark for mark, and the rule engine of the coloured examples gives the same rule.
- The letters of izhar, idgham, iqlab and ikhfa together are the 28 letters, each once, and agree with the engine.
- The first page and juz of each surah agree with the table of the thirty juz and with the Quran.com data.
- The calculator gives every number of the article's own three tables.
- Each tool was used by tapping at 360, 390 and 1280 pixels.

**Production verified** (29 December 2026, commit `ecc245a`, #551)
- The titles were changed at 04:35 UTC with a check of all eleven rows; the code was live at 04:37 UTC.
- On the live site: 196 pages answer 200, 388 internal links and 1,265 links with `#` find their place, no picture is missing. Every tool
  was used by tapping at 390 pixels and gave the tested answers.
- The change notices for twelve addresses were accepted (IndexNow 200, WebSub 204).

**Needs a person**
- A Tajweed teacher of the college plays one round of each quiz and reads the reasons.

**Next action:** on 26 January 2027 compare the clicks on these eleven guides with the four weeks before. If a title with "quiz" or "test"
draws fewer clicks than the old one, put the old one back (it stands in the migration).
