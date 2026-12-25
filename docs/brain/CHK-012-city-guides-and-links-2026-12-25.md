---
id: CHK-012
type: checkpoint
date: 2026-12-25
---
# CHK-012 City guides, internal links and server headers

Hub: [[000-OQC-SEO-Hub]] · decision: [[ADR-006-city-guides]] · previous: [[CHK-011-content-2026-12-25]]

**Implemented (test and live results are in the pull request)**
- Eight near-duplicate US state pages hidden from search (owner: yes, 25 Dec). They stay live and in the state directory.
- Sixteen city pages carry their own guide; seven of them are open to search for the first time since November.
- All 123 city pages show sunset (Maghrib) times instead of a UK and US clock table.
- 47 links inside 35 articles: 24 articles had one incoming link or none, now four.
- The bare-domain redirect carries HSTS. Trial links dropped a parameter they did not need. Course facts are readable by screen readers.

**Observed on the server**
- No restarts or cold starts in the log since the last deploy. The server errors in the crawl report match bursts of preload requests, which stopped with #529.
- The host's edge cache keeps the US ad page after the second request in a location.

**Needs a person**
- Owner: decide whether UAE city pages should be written.
- Owner: sign in to the hosting panel so that two process limits can be set, and check why it answers some AI crawlers with 429.
- A Tajweed teacher should read the six guides named in CHK-011 once.

**Next action:** around 22 January 2027 compare impressions of the sixteen cities with the 28 days to 22 December 2026.
