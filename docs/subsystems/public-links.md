---
title: Links on public pages
type: subsystem
created: 2026-12-25
updated: 2026-12-31
sources:
  - code: src/components/site/navigation-link.jsx
  - code: src/lib/plain-choice-link.js
  - code: src/lib/us-states.js
  - code: src/app/(site)/teachers/page.jsx
  - code: src/app/(site)/courses/page.jsx
  - code: supabase/migrations/20261225120000_footer_tajweed_link.sql
  - code: supabase/migrations/20261225160000_article_internal_links.sql
  - code: src/components/site/location-schedule.jsx
  - code: src/app/(site)/page.jsx
  - code: src/lib/source-links.js
  - code: src/lib/guide-reading.js
  - code: src/app/(site)/authors/[slug]/page.jsx
  - code: src/components/site/location-page.jsx
  - code: src/components/site/footer.jsx
  - code: src/lib/article-resources.js
  - code: src/lib/glossary.js
  - code: src/app/robots.js
  - code: src/components/site/key-facts.jsx
  - code: src/lib/sanitize.js
  - code: src/lib/link-titles.js
  - code: scripts/technical-seo-audit.mjs
verified_at: 09b662a
---

# Links on public pages

Public components import `NavigationLink` (usually `as Link`), never `next/link`. It preloads the next page only when a
visitor points at, touches or focuses the link. `tests/navigation-link.test.mjs` fails on a direct import.

> ⚠️ The framework's own link preloads every page that scrolls into view. One phone visit to `/courses` made 36 extra
> requests. Google renders a page on a very tall screen, so it sent all of them at once, and the server errors listed in
> Search Console's crawl report were on those requests.

Links to `/free-trial?country=…`, `?plan=…`, `?course=…`, `?teacher=…` and `/pricing?currency=…` open one page with fields filled in ([[trial-form]]).
Search engines fetched a copy for every country, city, plan and course and listed them as pages they could not index. Until 29 December 2026
such links had `rel="nofollow"`; now the page shows the plain address, and `NavigationLink` puts the choices back when a visitor points at the
link, touches it, reaches it with the keyboard or clicks it from a screen reader. Without JavaScript the plain form opens and works out the
country from the clock. Links typed in the CMS lose the choices in `cleanHtml`. Both use `plainChoiceLink` (`src/lib/plain-choice-link.js`); an address with
any other parameter, such as `utm_source`, is left alone.

> ⚠️ Write such a link the usual way (`/free-trial?country=…`) and use `NavigationLink`. A plain `<a>` in the code would show the long address again.

`/courses/tajweed` is a learning page, not a CMS course record, so lists built from courses leave it out. The footer
menu (`menu_items`) and the starting points on `/courses` link it by hand.

The footer has a column "Free guides" with six articles that learners look up most, and "Who we teach" with the main page for kids, adults,
new Muslims and those who want a female teacher (`FREE_GUIDES` and `LEARNERS` in `src/components/site/footer.jsx`).
It is in the code because it stands on every page; the menus above it come from the CMS.

The box beside an article has two links of its topic and, since 28 December 2026, a third: articles on the Qaida and on Arabic lead to
`/glossary`, those on Tajweed and Hifz to `/surahs` (30 December), those for adults, beginners and new Muslims to `/quran-study` (`more` in
`src/lib/article-resources.js`). The two
pages had one and two pages leading to them before.

Trial links on location pages carry `lesson_timezone` only when the visitor picked a lesson date. The form works the zone
out from the country and city.

The home page and the US country page list all fifteen US city and state pages from `US_LOCAL_PAGES` in `src/lib/us-states.js` (see
[[location-pages]]): add a page there when it opens.

Articles link to each other inside sentences. Every published article has a link from at least one other article, and
all but four from two or more. Check a new article the same way: two or three places in older articles where a reader
would want it next, with the topic as the link text.

Articles for adults and for children lead to their main page in the first or last lines (28 December 2026, table in [[site-voice]]). The
link texts differ on purpose. Four guides show the lowest published fee at the top with a link to `/pricing`.

## Links whose text is an address

The editor turns a pasted address into a link whose words are the address itself. On 31 December 2026, 75 such links on 22 published pages
pointed at our own pages, and PageSpeed gave those pages SEO 92 ("Links do not have descriptive text"). `cleanHtml` now shows the title of the
page instead, but only when the words are the address and nothing else (`titleForAddressText` in `src/lib/sanitize.js`). The titles come from
the published articles and courses, the learning guides and a few fixed pages (`linkTitleIndex` in `src/lib/link-titles.js`, loaded once per
request by `getLinkTitles`). Every public renderer of CMS HTML passes them; `tests/link-titles.test.mjs` fails when one does not.

> ⚠️ When the editor makes a link from an address typed straight before the next sentence, the first word of that sentence becomes part of
> the address ("…/courses/hifz-quranThe"). Six such links led to 404 pages until 31 December 2026. `scripts/technical-seo-audit.mjs` now asks
> every internal link target outside the sitemap once (at most 200) and reports a 4xx or 5xx answer as "Broken internal link".

## Links the code writes itself

A verse or hadith number in an article or a learning guide opens its source: "(96:1)" leads to Quran.com and "Sahih al-Bukhari 5046"
to Sunnah.com (`linkSources` in `src/lib/source-links.js`). Editors type the reference as text. Each source is linked once per page,
never inside a heading or another link, and only when the verse exists.

> ⚠️ A bare "4:30" stays text, because it may be a lesson time. The number needs brackets or a name before it: "(4:30)", "Qur’an 4:30",
> "an-Nisa 4:30". "(4:30 pm)" is read as a time.

Each learning guide ends with "Read more on this", four or more articles chosen by hand in `src/lib/guide-reading.js`. On 26 December
2026 Google knew fifteen articles only from other articles or not at all; most of them are in these lists, in the lists under the
courses (`src/lib/course-reading.js`) or above the cards on `/blog`.

An article with a person's name links the name to `/authors/<name>`, a list of that writer's articles. The page exists for every name
except the two house names (`authorPath` in `src/lib/blog-seo.js`). What the owner has told us about a writer (full name, role)
stands in `src/lib/author-profiles.js`; add facts there only from the owner.

> ⚠️ Rules in robots.txt are beginnings of addresses. "/auth" closed the sign-in pages and also `/authors/…` until 28 December 2026.
> A closed folder needs its slash at the end ("/auth/").

Learning guides, course pages and country pages also list every article of their topic or country (`topicArticles` and
`countryArticles` in `src/lib/article-resources.js`, shown by `src/components/site/topic-articles.jsx`), without repeating the ones
chosen by hand above it. `/glossary` leads each word to the article or course that explains it: when a word gets an article of its
own, change its link in `src/lib/glossary.js`.
