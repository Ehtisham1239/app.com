---
title: City, state and country pages
type: subsystem
created: 2026-12-25
updated: 2026-12-31
sources:
  - code: src/lib/admin/published-record.js
  - code: src/components/site/location-page.jsx
  - code: src/components/site/location-time-facts.jsx
  - code: src/components/site/location-related.jsx
  - code: src/components/site/location-schedule.jsx
  - code: src/lib/lesson-time.js
  - code: src/components/site/place-clock.jsx
  - code: src/lib/place-search.js
  - code: src/lib/location-schedule.js
  - code: src/lib/sunset.js
  - code: src/components/site/sunset-year.jsx
  - code: src/lib/city-questions.js
  - code: src/lib/city-coordinates.js
  - code: src/lib/location-time-facts.js
  - code: src/lib/locations.js
  - code: supabase/migrations/20261225140000_hide_near_duplicate_state_pages.sql
  - code: supabase/migrations/20261225150000_city_local_guides.sql
  - code: supabase/migrations/20261225210000_plain_copy.sql
  - code: supabase/migrations/20261229140000_retire_unused_place_pages.sql
  - code: tests/retired-places.test.mjs
  - code: src/lib/place-guides/index.js
  - code: src/lib/place-metadata.js
  - code: src/lib/australia-regions.js
  - code: src/lib/us-states.js
  - code: src/components/site/us-state-page.jsx
  - code: src/app/(site)/locations/[country]/page.jsx
  - code: src/app/(site)/locations/[country]/[city]/page.jsx
  - code: src/app/(site)/locations/australia/states/[state]/page.jsx
  - code: src/app/(site)/locations/page.jsx
  - code: supabase/migrations/20261229190000_open_every_place_page.sql
  - code: tests/place-guides.test.mjs
verified_at: 09b662a
---

# City, state and country pages

Every page listed on `/locations` is live and open to search engines (owner, 29 December 2026: no hidden pages). Staff can still close one
with `pages.seo_noindex = true`; `locationIndexRecord` in `src/lib/locations.js` feeds the robots tag and the sitemap from the same value.
The owner's rules are in `AGENTS.md`.

What keeps a page open is a text that is true for its place alone. It comes from one of two places, and the CMS wins:

| Text | Places |
| --- | --- |
| CMS (`pages.body_html`) | the five country hubs, sixteen cities, Maryland and Massachusetts |
| `src/lib/place-guides`, shown by `withPlaceGuide` until the CMS page has a text | nineteen countries, twenty-four cities, eight US states, Tasmania, the ACT and the Northern Territory |

`src/lib/place-metadata.js` takes the search title and description from the same order: CMS, guide, shared wording. When staff write a text
in the CMS, the guide disappears by itself. The guides are written in a small Markdown (`##`, lists, tables, links, `{Arabic}`) that
`guideHtml` turns into HTML.

A place without a text of its own has no page. `RETIRED_COUNTRIES` and `RETIRED_CITIES` in `src/lib/locations.js` name them: they carried the
template text only, were hidden from search, and nobody had come through them. An old link goes in one stop to the country page, or to
the Europe section of `/locations`. The place search on `/locations` answers them with the trial form, where the country can still be
chosen. To bring one back, write its guide, take the place off the list and publish the CMS row if there is one; `tests/place-guides.test.mjs`
and `tests/retired-places.test.mjs` keep all of this together.

- **The seven emirates** are one page. They share one clock and one set of lesson hours. City pages there need the owner's written approval.
- **Australian states** are answered by the page of their capital (`citySlug` in `src/lib/australia-regions.js`), which shows the note on the
  state's clock. Tasmania, the ACT and the Northern Territory have no city page, so they have their own under `/locations/australia/states/`,
  built by the same component as a city.
- **US states** end their text with a heading that begins "Questions about"; without it the page loses its question list and the markup.
  All fifteen US pages are listed in `US_LOCAL_PAGES` (`src/lib/us-states.js`), on the home page and on the US page (`#us-states`).

What a page shows, in this order: time planner, lesson times with the Maghrib table, its own text, courses, fees, questions, nearby places.
The five hubs show their CMS text lower down, below their own sections.

| Part | Where it comes from |
| --- | --- |
| Clocks in the hero | `PlaceClock`: 5 pm in the first city and the same moment in the others, one clock for each time in the country. A picture an editor uploads replaces them |
| Time planner | `schedulingLocations` picks the places on the server; `schedulePreview` in `src/lib/lesson-time.js` converts the time in the browser |
| Maghrib table and the "all year" sentence | `citySunset` in `src/lib/sunset.js`, from `CITY_COORDINATES` and the clock rules of the server's time-zone data |
| The drawing of the year | `SunsetYear`: the sunset line from `sunsetCurve`, with the steps where the clocks change, the hours after school and Ramadan. SVG made on the server, without a script or a picture file; its description names the earliest and the latest sunset |
| "The sun sets before 5 pm from … to …" | `before5` in `citySunset`: the weeks in which a half-hour lesson at 4:30 pm runs into Maghrib |
| Questions on a city page | `cityQuestions` in `src/lib/city-questions.js`: the hour after school and iftar, worked out for that city; the Ramadan question leaves by itself after the month. Country pages keep the questions on fees, the trial and joining |
| Local guide | `pages.body_html` or `src/lib/place-guides`; school dates were read on 25 Dec 2026 on the authorities' own sites, and on 29 Dec 2026 on those or in several calendars that agree |
| Nearby places | `relatedLocationLinks`: the country, its other cities, then the countries around it (`EUROPE_NEIGHBOURS`). Every page gets at least three links this way |

Every country page shows the drawing for its first city and a table with up to six cities (`CountrySunsetFacts`; the five hubs under a heading of
their own). A US state shows the city its text names (`STATE_SUNSET` in `src/lib/us-states.js`), under the section that plans lessons around
Maghrib. Tasmania, the ACT and the Northern Territory show their capital.

> ⚠️ The dates are for 2027. When `TIME_FACTS_YEAR` moves on, add that year's Ramadan to `RAMADAN` in `src/lib/sunset.js`
> (without it the table falls back to 1 March) and rewrite the school dates in the guides, both in the CMS and in `src/lib/place-guides`.

> ⚠️ A new city needs an entry in `CITY_COORDINATES`, or its page falls back to the UK and US clock table and
> `tests/city-sunset.test.mjs` fails.

> ⚠️ Text typed into a place page's CMS box replaces its built-in guide on the live page. On 31 Dec 2026 an
> assistant working through the admin SEO checklist (which then read only the CMS box and reported "0 words") wrote a
> ~200-word general text into 51 place pages and so replaced guides of 300-460 words; the texts shared up to 86% of
> their phrases. They were put back from `content_revisions` (the snapshot is the row as it was before each save), and
> the checklist now reads the guide a page shows (`src/lib/admin/published-record.js`). Leave the box empty unless
> the text is true for that place alone.

> ⚠️ Do not write a guide by copying another and changing the name. That is how nine city pages came to say the same thing.
> `tests/place-guides.test.mjs` fails when two guides share more than 8% of their six-word phrases. Ask of every paragraph: would it be
> wrong for the next town? School dates, sunset, the languages at home, sounds the local language lacks, what people there search for.

> ⚠️ The title of a guide says "Kids & Adults" because people search for both, and the `intro` under the heading is the only text a phone
> shows before the first scroll. So the `intro` names both as well, and the Quran, in words of its own. On 29 Dec 2026, 35 places had
> promised both and spoke of one or of neither. `tests/place-guides.test.mjs` fails when an `intro` leaves one out.

> ⚠️ `src/lib/lesson-time.js` runs in the browser on every location page, so it imports nothing: the date library and the full
> list of places it once brought along were the largest avoidable part of these pages. `tests/lesson-time.test.mjs` checks its
> results against Luxon around every clock change and fails when an import comes back. A time the clocks skip gives no result,
> and a time that happens twice is marked, so a lesson is never moved without the visitor knowing.

> ⚠️ Vancouver, Calgary and Winnipeg stopped changing their clocks in 2026. A machine with older time-zone data puts their winter
> sunsets an hour early (the Node 20 job in the pipeline did on 28 Dec 2026), so `src/lib/sunset.js` takes the rule from
> `PERMANENT_OFFSETS` in `src/lib/lesson-time.js`. When another place changes its law, add it there.
