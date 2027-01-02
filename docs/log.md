# Work log

Append-only. Newest entries at the bottom.

---

## [2026-11-20] setup | docs/ wiki scaffolded

- Categories: concepts - architecture - subsystems - decisions - reference - operations - history
- Baseline commit: `791a638`
- Created: `docs/{CLAUDE,index,log}.md`, `raw/`, 4 `.claude/commands/docs-*`,
  and `.claude/scripts/docs-lint.py`

- Started in grow mode; first page: `subsystems/lead-sync.md` (written from the outbox code, 20 Nov). Older dated reports in `docs/*.md` and `docs/brain/` are left untouched.

- 2026-11-21: added [[meta-description-audit]] (SEO session; teacher description moved to src/lib/teacher-description.js)

- 2026-12-04: added [[tracking]] (tracking audit fix: one conversion per saved lead, duplicate tags removed)

- 2026-12-04: [[tracking]] updated (removed the site's second Ads tag set-up, which dropped conversions fired after page load)

- 2026-12-25: [[rich-tables]] updated (three and four column tables fit phones, own links, Arabic size); new evidence and checkpoint notes in `docs/brain/`

- 2026-12-25: [[rich-tables]] updated (trailing slash dropped from own links). The live audit had stopped at a false "course fields" finding since the plan-price offers were added, so its topic check never ran; both are fixed and the UK, Canada and Australia hub introductions name their main topic again

- 2026-12-25: added [[live-audit]] (what the audit after each merge checks, and the traps that hid a finding)

- 2026-12-25: added [[public-links]] (no preloads until a visitor points at a link, nofollow on prefilled trial links, footer link to the Tajweed page); [[rich-tables]] now covers the fonts used in articles

- 2026-12-25: added [[location-pages]] (sixteen city guides, Maghrib tables, eight state pages hidden) and [[semrush-export-triage]] (from the unmerged #516); [[public-links]], [[rich-tables]] and [[academic-subjects]] updated

- 2026-12-25: added [[package-updates]] (Next.js 16.5.3 security update) and [[markdown-copies]]; [[live-audit]] updated (the smoke check names page text directly)

- 2026-12-25: [[package-updates]] and [[live-audit]] updated (last four panel findings; connection failures on GitHub machines); `docs/brain/ADR-003` notes that bold questions count

- 2026-12-25: [[tracking]] updated (the marketing question no longer covers the trial button on small phones)

- 2026-12-25: [[location-pages]], [[tracking]] and [[live-audit]] updated (time planner without a date library, speed measurements after idle, second machine for the smoke test); `docs/brain/ADR-005` records what the CDN panel offers; added [[teacher-excellence]] (who may read which rows, and the missing indexes)

- 2026-12-25: [[live-audit]] updated (the scheduled audits and the IndexNow notice also repeat on a second machine)

- 2026-12-25: added [[tajweed-colours]] (the rules behind the coloured examples, checked against the whole Quran) and [[lesson-plates]] (drawn charts and covers); [[rich-tables]] updated (green table headers, Arabic marked up when the page is built, no second photo in any article)

- 2026-12-25: added [[site-look]] and `docs/brain/ADR-007` (drawn lesson pictures, board and paper instead of generated scenes); [[lesson-plates]] and [[location-pages]] updated (cover list, share picture, clocks, city search)

- 2026-12-25: added [[site-voice]] (plain words, where each text lives, the topic check before a merge); [[site-look]] and [[location-pages]] updated (no labels above headings, the repeated paragraph on hidden places removed)

- 2026-12-25: [[site-voice]] updated (how articles are written, eight categories, 55 articles written again); new checkpoint `docs/brain/CHK-014`

- 2026-12-25: [[site-voice]] and `docs/brain/CHK-014` updated (37 older articles written again, links to headings inside articles are tested)

- 2026-12-26: [[site-look]] and [[site-voice]] updated (no repeated picture under an article; the last stiff lines, teacher profiles and the length of a Hifz course), `docs/brain/CHK-014` continued

- 2026-12-26: [[public-links]] updated (source links, writer pages, reading lists, US pages open to search); new checkpoint `docs/brain/CHK-015`

- 2026-12-28: [[semrush-export-triage]] updated (`robots.txt` without Content-Signal, one group for every crawler)

- 2026-12-28: [[site-voice]], [[public-links]], [[tajweed-colours]] and [[lesson-plates]] updated (twelve reading guides with charts, "Free guides" in the footer, neighbours under "Keep reading"); the glossary leads to the new guides; new checkpoint `docs/brain/CHK-016`

- 2026-12-28: [[site-voice]] (one main page for each search) and [[public-links]] updated; two articles (most common words, classes near me); new checkpoint `docs/brain/CHK-017`, release evidence in `CHK-016`

- 2026-12-28: added [[trial-form]] (notes, `?teacher=`, the floating buttons on phones), [[letter-finder]] (letters to tap in the makharij guide) and [[change-notices]] (IndexNow every day, WebSub for Google); [[site-look]], [[public-links]] and [[package-updates]] updated; new checkpoint `docs/brain/CHK-018`

- 2026-12-28: new page [[ramadan-pages]]; [[site-voice]] and [[public-links]] updated (general Ramadan page, reading-time article, third link beside an article); new checkpoint `docs/brain/CHK-019`, release evidence in `CHK-017`

- 2026-12-29: [[change-notices]] (the first visit after a change with SQL still gets the old copy) and [[live-audit]] (machines that get no answer in the middle of a run) updated; release evidence in `docs/brain/CHK-018`

- 2026-12-29: added [[article-practice]] (tests, quizzes, a juz finder and a calculator inside eleven guides); [[markdown-copies]] updated (no form fields in the copy); new checkpoint `docs/brain/CHK-020`, release evidence in `CHK-019`

- 2026-12-29: new page [[site-address]] (one address on www; links to the bare domain reach their page in one stop); [[semrush-export-triage]] links to it

- 2026-12-29: [[article-practice]] (the check where to begin, the Hifz calculator) and [[trial-form]] (`?course=` by short name) updated; new checkpoint `docs/brain/CHK-021`, release evidence in `CHK-020`

- 2026-12-29: release evidence for the starting check and the Hifz calculator in `docs/brain/CHK-021`

- 2026-12-29: [[location-pages]] and [[site-address]] updated (unused place pages retired, old quizzes and `.html` links lead to today's pages, what a 404 in Search Console means here, a temporary sitemap of moved addresses); new checkpoint `docs/brain/CHK-022`

- 2026-12-29: [[site-address]] and `docs/brain/CHK-022` updated (the old student profile and the old plugin's query lead to a page, release evidence)

- 2026-12-29: [[site-voice]] (where a claim comes from), [[location-pages]] (the sunset of the year as a drawing) and [[site-look]] (teacher profiles, the trial video) updated; new checkpoint `docs/brain/CHK-023`

- 2026-12-29: every page is open to search: [[location-pages]] rewritten (guides in the code, no hidden places), new page [[parent-portal-draft]], [[public-links]] (one address for the trial form), [[academic-subjects]] (no page per subject), [[site-address]], [[site-voice]] and [[assistant-facts]] updated; new checkpoint `docs/brain/CHK-024`; the ring in `ADR-001` is gone

- 2026-12-29: [[ramadan-pages]] updated (the pages for the USA and Australia have sections and questions of their own)

- 2026-12-29: `docs/brain/CHK-023` updated (release evidence, how to write vowelled words in a statement that is copied by hand); the sitemap dates of the pages that changed today

- 2026-12-29: [[location-pages]] (the first lines under a title keep its promise), [[site-look]] (the clocks plate on the US trial page) and [[rich-tables]] (a word in a table stays whole) updated

- 2026-12-30: new page [[surah-pages]] (45 surahs and passages with transliteration, meaning and counted Tajweed rules); [[tajweed-colours]] (the madd) and [[lesson-plates]] (pictures of surahs) updated; new checkpoint `docs/brain/CHK-025`

- 2026-12-30: [[tajweed-colours]] (the topic `madd`), [[article-practice]] (quizzes on the meem and on madd) and [[public-links]] (third link of the Tajweed and Hifz articles) updated; new checkpoint `docs/brain/CHK-026`, release evidence in `CHK-025`

- 2026-12-31: [[public-links]] updated (links whose text is an address show the page title; the live audit asks internal link targets outside the sitemap)

- 2026-12-31: [[tracking]] updated (the website starts Tag Manager at the first interaction or after 5 s; the US pages keep the idle start)

- 2026-12-31: [[tracking]] updated (GA4 runs from a destination tag in GTM version 32; the paused Google tag caused the gtag/js 404)

- 2026-12-31: technical SEO sweep of the live site and Search Console. The weekly crawl (`scripts/site-crawl.mjs --check-external`) now checks links to other websites, the x-default page `/locations` carries the hubs' hreflang set (`src/lib/market-alternates.js`), and the Munich guide's "this" link names its article

- 2026-12-31: [[location-pages]] 51 place guides put back after an assistant replaced them with ~200-word general texts (up to 86% alike); 20 sentences that only repeated a focus phrase taken out of articles; the admin SEO checklist now reads the guide a place page shows and asks for the words of a focus phrase, not the exact phrase

- 2026-12-31: [[site-look]] header, footer and breadcrumbs put in order at the owner's request. The footer has one kind of link per column (Courses, College, Learn, Free guides, Who we teach, Countries, Policies) in rows that line up; before, three lists were stacked in one column and a 20-link column ran far below the others. Every breadcrumb is one component above the page heading (four looks and three positions before). The header no longer shows the CMS "Free Trial" entry beside the "Register for free" button, where it broke onto two lines. Articles lose the empty paragraphs and the empty heading the editor left (up to 42 in one article). In the CMS, two Tajweed articles (izhar-letters, idgham-letters) went back to their text of the afternoon: an assistant had doubled them that evening with sections that repeated the article, one of them unfinished.

- 2027-01-01: [[site-look]] a priority picture inside `<picture>` now gets a preload hint (`ContentImage`). React preloads a priority `<img>` on its own but not one inside `<picture>`; on /pricing the hero waited 690 ms before loading (PageSpeed mobile, LCP 1.4 s) and 74 sitemap pages had such a hero (pricing, free trial, courses, blog index, glossary, surahs, policies, teacher profiles). The hint uses the AVIF files and sizes of the picture, and `media="(min-width: 1024px)"` when the picture is hidden on phones. Sitemap resubmitted in Search Console the same night (read the same day, 306 pages); indexing requested for the home page before Google's daily quota ran out.

- 2027-01-01: CMS put back in line with the owner's decisions (owner, 1 Jan 2027, in chat: "jo best ho wo kro"). (1) The pictures an assistant uploaded on 30-31 Dec (AI-made scenes with people, `media/uploads/2026/12/green-*` and `opt-media-generation-*`) were taken off 133 articles, 8 pages and 5 courses; each cover is again what it was before 30 Dec, so the lesson plates show (25 Dec decision: no generated scenes of people). (2) Claims nobody had confirmed were taken out of 20 articles, the about page, the Australia and Canada hubs and the Hadith course: "Ijazah-qualified teachers", "Ijazah study is available" and "lessons are recorded / recorded lessons let parents replay". Sentences that tell parents what to ask a school stay; "a parent can sit in" stays (on the site before 30 Dec). Every change is in `content_revisions`. (3) `node scripts/check-quran-quotes.mjs` over all published articles, pages and courses: 416 Quran examples with a verse number on 29 pages, 0 not in their verse. (4) `app.onlinequrancollege.com` (VPS srv1802085, Docker project `oqc`) sends `X-Robots-Tag: noindex, nofollow`: one line after `encode` in `/opt/oqc/deploy/Caddyfile`, checked with `caddy validate`, applied with `caddy reload`; backup `deploy/Caddyfile.bak-20270101`. The app's own repository needs the same line, or a later deploy there puts the old file back.

- 2027-01-02: home page, after the owner sent an eSiteRank on-page report (score 69) and asked to make the site stronger. Search Console through Windsor (28 days to 1 Jan) showed the home page for "online quran classes" (39 impressions, position 19) and hardly for "learn quran online" (2, position 68); the home page now takes the head term (`SEARCH_INTENTS["/"]`). CMS `site.seo.title` "Online Quran College | 1-on-1 Quran Classes, Kids & Adults" → "Online Quran Classes for Kids & Adults · Online Quran College"; CMS `site.hero.title` (the H1) "Learn Quran online with live one-to-one classes" → "Live one-to-one online Quran classes" (settings keep no revisions; the old values are here). The lesson section answers its heading in two sentences, the course section says who the classes are for (from about 4½, adults of any age, as the FAQ says), and "Qur’an 96:1" under the hero verse leads to `/surahs/al-alaq#text`. In the CMS, `how-to-learn-quran-online` (shown on the home page) said "1-on-1 Ijazah teachers" and "Our teachers hold Ijazah"; one of the eight public teacher profiles lists an ijazah, so the sentence now says what the profiles list, and the excerpt and search description no longer claim it (revision in `content_revisions`). Not changed, on purpose: the report's URL, semantic-term and sentence-length findings (the home page has no slug; its checker reads only text outside navigation and joins card texts into long "sentences"), the empty alt of teacher portraits (the name is the link text beside them) and dates on the home page. `tests/home-head-term-2027-01-02.test.mjs` pins this.

- 2027-01-02 (evening): owner asked in chat to fix the competing pages and to make the site strong semantically and for local and international search, with full authorisation. Evidence: Search Console through Windsor, 28 days to 1 Jan (the free plan gives no older data), 2,759 query-page-country rows. Competing pages fixed in the CMS (old values in `content_revisions`): "online quran classes for kids" went to `/blog/online-quran-classes-for-children-with-personalised-one-to-one-learning` (71 impressions, position 18) instead of `/learn/quran-for-kids` (30, position 40), so the article is now about what happens in a child's lesson and the guide carries the head term and "one-to-one"; "online quran classes uk" was split between the UK page and `/blog/online-quran-classes-uk-school-schedule`, which is now about fitting lessons around school; the Hifz course title adds "Quran Memorisation" (the home page outranked it for "quran memorization program"); the Arabic course is the "Quranic Arabic course online", the article keeps "learn Quranic Arabic online". US English on US pages: maths, timetable(s), programme, practise and centre replaced in two US articles and the Dallas, Maryland and Massachusetts pages. Code: page schema, Open Graph locale and the article's `lang` name the market's English (en-US, en-AU, en-CA, en-AE, en-GB) on market pages, US state pages and articles about one market (`src/lib/market-language.js`); `/pricing` answers the fee question for every market (US dollars, pounds, Australian dollars, dirhams) instead of the UK alone, which the UK page answers. Checked and left: own-site links whose text is an address are already shown with the page title and without nofollow (`tidyLinks`, `sanitize.js`); city pages already link to their country and neighbours (`relatedLocationLinks`). `tests/market-language-2027-01-02.test.mjs` and `tests/fee-answer.test.mjs` pin this.
