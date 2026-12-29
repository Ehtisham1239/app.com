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

**Production verified** (29 December 2026, commit `09b662a`, #558)
- The texts went into the CMS in six parts between 12:38 and 12:43 UTC. Every part compares a fingerprint of all published articles with the
  rehearsal and keeps nothing when one letter differs. That happened once: in three Quran words the shadda and the vowel had changed places
  while the statement was copied. Words with vowel signs are now written by code number (`U&'\0671\0644…'`) in a statement that somebody copies
  by hand; the second try matched.
- The site was live at 12:45 UTC. The check of all 196 pages in the sitemap found no open point, and the program found all 318 Quran examples of
  the live articles and guides in their verses. The smoke test and the speed audit after the release passed.
- 151 changed pages were announced to the search engines at 12:47 UTC. The sitemap gives the teacher profiles, the place pages, `/trial-video` and
  `/verify-certificate` the day on which they really changed.
- From the build machine a browser gets the host's check page instead of the site, so the pictures of the phone view come from the preview of
  the same build, not from the live address.

**Needs a person**
- A Tajweed teacher reads the classical lines and the new examples once ([[article-practice]] names the guides).
- One article keeps a single source on purpose: `/blog/noorani-qaida-or-quran-reading` is the college's own advice.

**Next action:** on 26 January 2027 compare how the edited articles are shown in Search Console with the four weeks before.
