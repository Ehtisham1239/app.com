---
id: ADR-001
type: decision
status: superseded
---
# ADR-001 Related-links ring for location pages

Context: 52 pages were restored on 18 Nov ([[REQ-001-full-seo-2026-11-18]]); each had one inbound link. Option A: footer mega-list (noisy, 57 links on every page). Option B: parent + sibling cities + next three pages in the sorted restored list. **Chosen B.**
Consequence: every restored page gets at least 3 inbound links and at most 8 outbound related links; deterministic (no random), tested in `tests/seo-full-pass-2026-11-18.test.mjs`. Risk: ring neighbours are alphabetical, not geographic; revisit when real local content exists. Hubs link only to their live cities.

Update 25 Dec 2026: city pages open to search no longer use the ring. New York sent readers to Vatican City and Albania. They link to their country and its cities, and the six European guides link to each other ([[ADR-006-city-guides]]).

Update 29 Dec 2026: the ring runs over the places that still have a page. The retired ones ([[location-pages]]) left it.

Update 29 Dec 2026, evening: **the ring is gone.** Every place has a text of its own, so a page links to its country, its other cities and the countries around it (`EUROPE_NEIGHBOURS` in `src/lib/locations.js`). Still at least three links to every page, now nine at most.
