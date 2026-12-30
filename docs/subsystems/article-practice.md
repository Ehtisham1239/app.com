---
title: Tests, quizzes and calculators inside the guides
type: subsystem
created: 2026-12-29
updated: 2026-12-29
sources:
  - code: src/lib/practice
  - code: src/components/site/article-practice.jsx
  - code: src/components/site/practice
  - code: src/app/(site)/blog/[slug]/page.jsx
  - code: src/app/(site)/quran-study/page.jsx
  - code: src/app/(site)/courses/page.jsx
  - code: supabase/migrations/20261229090000_titles_for_the_tests.sql
  - code: supabase/migrations/20261229110000_where_to_start_and_hifz_time.sql
verified_at: 9ca58ff
---

# Tests, quizzes and calculators inside the guides

Fifteen guides let the reader do something: tap the letters of a rule, name the rule in ten words from the Quran, say what a stop sign
means, find the juz of a page or a surah, work out how long reading or Hifz takes at their own pace, or check where to begin. A search result can give an answer
away. It cannot give the reader a test, so the search titles of these guides name the test.

| Guide | Tool | Address |
| --- | --- | --- |
| `ikhfa-letters`, `izhar-letters`, `idgham-letters`, `qalqalah-letters`, `heavy-letters-in-arabic`, `sun-and-moon-letters` | find the letters | `#test-yourself` |
| `noon-sakinah-and-tanween-rules`, `iqlab-letter-and-examples` | ten words, which rule is it | `#test-yourself` |
| `meem-sakinah-rules` | ten words: clear, hidden or joined | `#test-yourself` |
| `madd-rules` | ten words: natural, muttasil, munfasil or lazim | `#test-yourself` |
| `quran-stop-signs` | eight signs | `#test-yourself` |
| `how-many-juz-in-the-quran` | juz finder | `#find-your-juz` |
| `how-long-does-it-take-to-read-the-quran` | reading-time calculator | `#your-own-time` |
| `how-long-does-hifz-take-online` | Hifz calculator | `#your-hifz-time` |
| `noorani-qaida-or-quran-reading`, and the page `/courses` | five things to read aloud: where to begin | `#check-your-level` |

`/quran-study` lists them all right under its first screen (`PRACTICE` in its `page.jsx`), and `/llms.txt` names them. A new tool needs a
line in both.

## Where things are

- **Which guide gets which tool**: `ARTICLE_PRACTICE` in `src/lib/practice/index.js`. `before` counts the section headings, so the tool
  stands after the lesson it belongs to. When an editor adds or removes a heading above it, look at the page and change the number. If
  the article has fewer headings, the tool is left out and the article stays whole.
- **The facts**: letters and reasons come from `letterFacts` in `src/lib/makharij.js` ([[letter-finder]]). The words of the quizzes were
  copied by a script from the guides' own examples. The pages of the surahs come from the Quran.com data for the Madinah print.
- **Loading**: every tool is a file of its own, loaded by its guide only (`article-practice.jsx`). The first round of a quiz is the same
  for everybody, because the server writes it into the page; the next rounds are mixed anew.
- **Without JavaScript** the lesson, the chart and the examples are all there; only the tapping is missing.

## The two that lead to a course

- **Where to begin** (`start-check.js`): the reader reads aloud, compares with the reading in Latin letters, and stops at the first step
  that does not go well. Each step has one result: the Qaida from the first page, from the short vowels or from its second half, Quran
  reading, reading with the rules, or Hifz and translation. The first three samples are the ones of the article's table; change both
  together. The button leads to the trial form with the course filled in ([[trial-form]]).
- **Hifz time** (`hifz-time.js`): the table in the article counts five days a week and no breaks. The calculator begins with eight weeks a
  year without new lines, so its first answer is longer than the table's, and a line under it says why.
- `PracticeBox` puts a tool on a page that is not an article.

## Rules

- Never type a word of the Quran into `quiz.js`. Take it from a guide with a script. `tests/article-practice.test.mjs` compares every word
  with the guide, mark for mark, and asks the rule engine of [[tajweed-colours]] the same question.
- An explanation must be true for every phrase of its rule. "Stop before the hamza and two counts are left" is wrong for the *hu* of "his", which
  has no long vowel at a stop, so the quiz on madd does not say it.
- A quiz phrase holds one noon or tanween with a letter after it, and no second one. A tanween at the very end does not count, because the
  reader stops there; the question says so.
- Each answer comes at once with its reason, and a wrong one links to the guide of that rule. There is no time limit, nothing is stored
  and nothing is sent.
- Right and wrong are never told by colour alone: there is a tick or a cross, and the result is read out to screen readers.
- The letters use the class `quran-text`, not `arabic` (a second font of 106 KB).

> ⚠️ A box inside an article is part of `.long-article-copy`, so the rules for links in running text reach it. The hover colour for
> links once turned the words of a button dark green on green; the rule now leaves out `.btn`. Look at a new button with the pointer on it.

> ⚠️ After a new build, stop the old preview server by the id of the `next-server` process, not of `npx`. Otherwise the old one keeps the
> port and serves pages whose scripts are gone: nothing can be tapped and it looks like a fault of the tool.

> ⚠️ A test shows that somebody knows the letters, not that they say them well. Keep the line that sends the reader to a teacher.
