# Search Console indexing check, 22 Dec 2026

Property `https://www.onlinequrancollege.com/` (Search Console URL Inspection API via OpenSEO, read 22 Dec 2026 ~04:40 UTC).
Live sitemap: 163 URLs. 135 had impressions in the last 3 months; the other 28 were inspected one by one.

## Not indexed (11 of 163)

| URL | Google status | Published | Related links before (sim.) |
|---|---|---|---|
| /blog/online-hifz-classes-uae-routine | Discovered - not indexed | 16 Nov | 0 |
| /blog/what-age-start-online-quran-classes | Discovered - not indexed | 4 Nov | 0 |
| /blog/online-tafseer-classes-what-you-learn | Discovered - not indexed | 3 Nov | 0 |
| /blog/online-quran-lessons-uae-families | Discovered - not indexed | 2 Nov | 0 |
| /blog/online-quran-lessons-canada-time-zones | Discovered - not indexed | 2 Nov | 0 |
| /blog/online-quran-class-fees-usa-comparison | URL is unknown to Google | 4 Nov | 0 |
| /blog/online-quran-classes-for-teenagers-in-australia | Discovered - not indexed | 11 Dec | 3 |
| /blog/how-to-choose-an-online-quran-teacher-as-an-adult-learner | Discovered - not indexed | 17 Dec | 4 |
| /blog/online-quran-classes-for-reverts-finding-the-right-learning-support | Discovered - not indexed | 17 Dec | 5 |
| /blog/online-quran-reading-lessons-for-adults-choosing-a-teacher | URL is unknown to Google | 21 Dec | new |
| /verify-certificate | Discovered - not indexed | - | utility page |

All 11: 200, `index, follow`, self-canonical, in the sitemap (observed for the fees page via a live fetch; the rest via the CMS record and the route code).

## Cause found in the code (observed)

- Related-article links were planned over `getPosts(50)`, but 94 articles are published. The 44 oldest never appeared as a related link on any other article (simulation with the live slugs, categories and tags: 44/94 with zero; after the fix 0/94).
- `/blog` paginates 9 per page with only Previous/Next links, so the oldest articles were 7-9 clicks from `/blog`.

## Fix (PR on branch claude/blog-crawl-depth-2026-12-22)

- `ALL_POSTS_LIMIT` (500) for related links on article pages and for `/learn`.
- `/blog` page 1 lists every article once, A to Z.
- `tests/blog-crawl-depth.test.mjs` pins both.

## Not changed

- Content of the thin UAE posts was deepened on 21 Dec (migrations 20261221200000/20261221220000); Google has not recrawled yet.
- `/verify-certificate` stays indexable and in the sitemap (owner decision 17 Nov).
- Google offers no API for "Request indexing": done in Search Console > URL Inspection.

## Next action

After deploy: Request indexing for the 11 URLs above (about 10 a day quota), then re-inspect around 5 Jan 2027.
