---
title: City, state and country pages
type: subsystem
created: 2026-12-25
updated: 2026-12-29
sources:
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
verified_at: b43a635
---

# City, state and country pages

Every page listed on `/locations` is live. Search engines may show only some of them, and the CMS row decides which
(`pages.seo_noindex`): the five country hubs, sixteen cities with a guide of their own, Maryland and Massachusetts.
`locationIndexRecord` in `src/lib/locations.js` feeds the robots tag and the sitemap from the same value. The owner's
rules are in `AGENTS.md`. Maryland and Massachusetts carry their own school dates and sunset times since 25 December 2026;
their questions must stay under a heading that begins "Questions about", or the page loses its question list and the markup.

Some places have no page at all. `RETIRED_COUNTRIES` and `RETIRED_CITIES` in `src/lib/locations.js` name them (owner, 29 December
2026): they carried the template text only, were hidden from search, and nobody had come through them. An old link goes in one stop
to the country page, or to the Europe section of `/locations`. The place search on `/locations` answers them with the trial form, where
the country can still be chosen. Their CMS rows are archived. To bring one back, write text that is true for that place alone, take the
place off the list and publish the row; `tests/retired-places.test.mjs` keeps the list, the redirects and the migration together.

> ⚠️ A hidden page can still be in Google's index with an old copy. That was so for most of these: Google had not looked at them since
> October. A hidden page that still brings visitors loses them on the day Google looks again, so write its guide before that day
> ([[ADR-006-city-guides]]).

What a city page shows, in this order: time planner, lesson times with the Maghrib table, the local guide (the CMS text,
only when `seo_noindex` is false), courses, fees, questions, nearby places. A hidden place has no text of its own: the same
paragraph stood on 143 of them and named currencies the college does not quote, so it was removed on 25 December 2026.

| Part | Where it comes from |
| --- | --- |
| Clocks in the hero | `PlaceClock`: 5 pm in the first city and the same moment in the others, one clock for each time in the country. A picture an editor uploads replaces them |
| Time planner | `schedulingLocations` picks the places on the server; `schedulePreview` in `src/lib/lesson-time.js` converts the time in the browser |
| Maghrib table and the "all year" sentence | `citySunset` in `src/lib/sunset.js`, from `CITY_COORDINATES` and the clock rules of the server's time-zone data |
| The drawing of the year | `SunsetYear`: the sunset line from `sunsetCurve`, with the steps where the clocks change, the hours after school and Ramadan. SVG made on the server, without a script or a picture file; its description names the earliest and the latest sunset |
| "The sun sets before 5 pm from … to …" | `before5` in `citySunset`: the weeks in which a half-hour lesson at 4:30 pm runs into Maghrib |
| Questions on a city page | `cityQuestions` in `src/lib/city-questions.js`: the hour after school and iftar, worked out for that city; the Ramadan question leaves by itself after the month. Country pages keep the questions on fees, the trial and joining |
| Local guide | `pages.body_html`; school dates were read on the school authorities' own sites on 25 Dec 2026 |
| Nearby places | `relatedLocationLinks`; pages open to search leave out the ring described in [[ADR-001-location-link-ring]] |

The five country pages show the drawing for their largest city and a table with up to six cities (`CountrySunset`). Maryland shows Baltimore
and Massachusetts shows Boston, under the section that plans lessons around Maghrib.

> ⚠️ The dates are for 2027. When `TIME_FACTS_YEAR` moves on, add that year's Ramadan to `RAMADAN` in `src/lib/sunset.js`
> (without it the table falls back to 1 March) and rewrite the school dates in the sixteen guides.

> ⚠️ A new city needs an entry in `CITY_COORDINATES`, or its page falls back to the UK and US clock table and
> `tests/city-sunset.test.mjs` fails.

> ⚠️ Do not open a city by copying a guide and changing the name. That is how nine city pages came to say the same thing.
> `tests/city-local-guides-migration.test.mjs` fails when two guides share more than 8% of their six-word phrases.

> ⚠️ `src/lib/lesson-time.js` runs in the browser on every location page, so it imports nothing: the date library and the full
> list of places it once brought along were the largest avoidable part of these pages. `tests/lesson-time.test.mjs` checks its
> results against Luxon around every clock change and fails when an import comes back. A time the clocks skip gives no result,
> and a time that happens twice is marked, so a lesson is never moved without the visitor knowing.

> ⚠️ Vancouver, Calgary and Winnipeg stopped changing their clocks in 2026. A machine with older time-zone data puts their winter
> sunsets an hour early (the Node 20 job in the pipeline did on 28 Dec 2026), so `src/lib/sunset.js` takes the rule from
> `PERMANENT_OFFSETS` in `src/lib/lesson-time.js`. When another place changes its law, add it there.
