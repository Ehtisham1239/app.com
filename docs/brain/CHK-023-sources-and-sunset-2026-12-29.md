---
id: CHK-023
type: checkpoint
date: 2026-12-29
---
# CHK-023 Where a claim comes from, and the sunset of the whole year

Hub: [[000-OQC-SEO-Hub]] · how-to: [[site-voice]], [[location-pages]], [[site-look]] · previous: [[CHK-022-unused-pages-and-old-addresses-2026-12-29]]

The owner asked for the open points of the site check to be worked through and taken live.

**Observed** (196 pages in the sitemap)
- 107 articles and learning guides linked to one outside source or none. Some sentences about sleep, habits or progress sounded certain and
  named nobody.
- Ten pages said what any site could say: no table, no worked example, no figure of their own.
- Two teacher profiles shared more than a third of their words, because the frame around the name was longer than the text about the lessons.
- Place pages told a family when Maghrib is on six days of the year. They did not show when a lesson after school runs into it.
- `/trial-video` had a player and three lines.

**Implemented** (`20261229170000_sources_where_the_claim_stands.sql` and the code)
- 161 edits in 104 articles, eleven in five learning guides: links to the original, sentences toned down to what the source says, tables and worked
  examples, answers right after a heading that asks a question, three openings that say what the title promises.
- The rules of noon, idgham, izhar, ikhfa, iqlab, qalqalah, the sun letters and the makharij show the line of the classical poem in which students
  learn them.
- City pages, the five country pages, Maryland and Massachusetts show the sunset line of the year and name the weeks in which the sun sets
  before 5 pm. City pages answer two questions from their own sunsets (which hour after school works, when is iftar) instead of four questions
  that read the same on every page.
- Teacher profiles show the outline of their own courses. `/trial-video` answers four questions. `/verify-certificate` explains the number, and the
  picture there and on `/free-trial` loads at once on wide screens and never on phones.
- `scripts/check-quran-quotes.mjs` compares every Quran example that carries a verse number with the Hafs text.

**How it was checked**
- 318 Quran examples on 26 pages: every one stands in the verse named beside it.
- The migration was run on a copy of the live texts, twice; the second run changed nothing, and a single changed letter stops it.
- Sunset times agree with the table on the same page, whose method was compared with a second library on 25 December.

**Needs a person**
- A Tajweed teacher reads the classical lines and the new examples once ([[article-practice]] names the guides).
- One article keeps a single source on purpose: `/blog/noorani-qaida-or-quran-reading` is the college's own advice.

**Next action:** on 26 January 2027 compare how the edited articles are shown in Search Console with the four weeks before.
