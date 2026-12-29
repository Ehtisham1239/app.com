---
id: ADR-006
type: decision
date: 2026-12-25
status: accepted
---
# ADR-006 A city page is opened only with a guide of its own

Hub: [[000-OQC-SEO-Hub]] · evidence: [[EVD-004-gsc-ga4-2026-12-25]] · builds on [[ADR-001-location-link-ring]]

Context (Observed): nine open city pages carried one text with the city name changed. Seven hidden city pages had brought visitors until they were hidden. Eight of ten state pages were near copies.

Options: open every city again (rejected on 20 Nov, thin pages); keep all closed (loses the visitors who already found us); **write a real guide first, then open. Chosen.**

A guide counts as real when it would be wrong for any other city: school dates, sunset, languages at home, the reading a community uses, what people there search for.

Not done: UAE cities. They wait for the owner's written approval.

Consequence: sixteen guides to keep up to date each year. The dates are for 2027.

Update 29 Dec 2026 (owner): a place that nobody comes to, and that has no text of its own, does not keep a hidden page. It redirects to its country ([[location-pages]]).

Update 29 Dec 2026, evening (owner: no hidden pages): the rule now decides whether a page exists, not whether search engines may see it. The other 54 places got their guides in the code (`src/lib/place-guides`), and every place without one lost its page.
