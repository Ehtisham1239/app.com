---
title: Links on public pages
type: subsystem
created: 2026-12-25
updated: 2026-12-25
sources:
  - code: src/components/site/navigation-link.jsx
  - code: src/app/(site)/courses/page.jsx
  - code: supabase/migrations/20261225120000_footer_tajweed_link.sql
  - code: supabase/migrations/20261225160000_article_internal_links.sql
  - code: src/components/site/location-schedule.jsx
  - code: src/app/(site)/page.jsx
verified_at: 017d0ec
---

# Links on public pages

Public components import `NavigationLink` (usually `as Link`), never `next/link`. It preloads the next page only when a
visitor points at, touches or focuses the link. `tests/navigation-link.test.mjs` fails on a direct import.

> ⚠️ The framework's own link preloads every page that scrolls into view. One phone visit to `/courses` made 36 extra
> requests. Google renders a page on a very tall screen, so it sent all of them at once, and the server errors listed in
> Search Console's crawl report were on those requests.

Links to `/free-trial?country=…`, `?plan=…` and `?course=…` get `rel="nofollow"` from the same component. They open the
one trial form with fields filled in, and search engines were fetching a copy for every country, city, plan and course.
Every page also has a plain `/free-trial` link, which stays followable.

`/courses/tajweed` is a learning page, not a CMS course record, so lists built from courses leave it out. The footer
menu (`menu_items`) and the starting points on `/courses` link it by hand.

Trial links on location pages carry `lesson_timezone` only when the visitor picked a lesson date. The form works the zone
out from the country and city.

The home page links to the US pages that are open to search (see [[location-pages]]) and to the state directory, not to
all ten states.

Articles link to each other inside sentences. Every published article has a link from at least one other article, and
all but four from two or more. Check a new article the same way: two or three places in older articles where a reader
would want it next, with the topic as the link text.
