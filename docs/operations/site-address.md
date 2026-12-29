---
title: One address for the site (www)
type: operation
created: 2026-12-29
updated: 2026-12-29
sources:
  - code: src/lib/old-addresses.js
  - code: src/lib/moved-addresses.js
  - code: src/app/sitemap-moved.xml/route.js
  - code: src/app/gone/route.js
  - code: src/proxy.js
  - code: next.config.mjs
  - code: src/app/robots.js
  - code: src/lib/sanitize.js
  - code: scripts/production-smoke.sh
  - code: tests/redirects.test.mjs
  - code: tests/proxy-csp.test.mjs
  - code: tests/legacy-gone.test.mjs
  - code: src/lib/parent-portal-open.js
verified_at: 09b662a
---

# One address for the site (www)

Every page lives on `https://www.onlinequrancollege.com` (owner, 29 Dec 2026). Canonicals, share addresses, hreflang, JSON-LD,
both sitemaps and the sitemap lines of `robots.txt` name www. The bare domain has no pages: it only redirects.

| Asked for | Answer | Given by |
| --- | --- | --- |
| `http://`, either host | 301 to `https://` on the same host | the CDN of the host |
| bare domain, any page, with or without a slash at the end | 308 to that page on www | `src/proxy.js` |
| bare domain, an old WordPress name | 308 to the page that replaced it, on www | `src/proxy.js` with `src/lib/old-addresses.js` |
| www, a slash at the end | 308 to the same page without it | first rule in `next.config.mjs` |
| www, an old WordPress name | 308 to the page that replaced it | `next.config.mjs` with the same list |

The old WordPress site answered on the bare domain and ended every address in a slash, so that is the form of most links on other
websites. Until 29 Dec 2026 such a link took two stops (`/courses/`) or three (`/book-now/`). Now it takes one, or two when it
starts with `http://`. Patterns such as `/category/…` are not in the list and take one stop more.

> ⚠️ Keep `skipTrailingSlashRedirect` on. The rule built into Next.js removes the slash on the bare domain, before `src/proxy.js` runs.
> The option also stops `<Link>` from dropping a slash, so write own links without one. In CMS text `src/lib/sanitize.js` drops it.

> ⚠️ `redirects()` adds the same exception for the bare domain to every rule, in its last line. A rule without it would answer the bare
> domain first, cost a stop, and send no HSTS header (see [[semrush-export-triage]]).

> ⚠️ A name in `src/lib/old-addresses.js` must lead to a page, not to another old name. `tests/redirects.test.mjs` checks this. The
> target may name a section (`#test-yourself`); a path typed by a visitor is only ever put into the path of our own address.

## Addresses without a page

| Address | Answer | Why |
| --- | --- | --- |
| old quiz, `.html` page, landing page | redirect to the page or test that replaced it | the visitor finds what the link promised |
| `/login`, `/sign-in`, `/lp-profile` | redirect to `/contact` | the old site had accounts for everybody; today staff use `/admin`, and nobody else has one |
| `/parents` | temporary redirect to `/contact` ([[parent-portal-draft]]) | the portal is a draft |
| a school subject (`/courses/…-tuition`) | redirect to its line on `/academic-subjects` ([[academic-subjects]]) | the page held two sentences |
| `/usa-quran-classes/states`, five Australian states ([[location-pages]]) | redirect to the US page, to the page of the capital | the same facts, one page |
| a page with the old plugin's `?jkit-ajax-request=…` | redirect to the same page without it (`src/proxy.js`) | the page is still there |
| retired country or city ([[location-pages]]) | redirect to the country, or to Europe on `/locations` | the same lessons, one level up |
| WordPress files, `/api-test`, two old articles, posts of 2012-13 that were never ours | 410 from `src/app/gone/route.js` | nothing here replaces them |
| anything else | 404 | it never existed |

Search Console counts 410 as "Not found (404)", and says "Validation failed" as long as one address in the list still answers so. For
the last two rows that is the right answer. Sending them to the home page would only turn them into "soft 404" and tie the spam
to it. The list also names other hosts of the domain (`email.`, `hiring.`), which this project does not serve.

`/sitemap-moved.xml` lists addresses that Google still showed on 29 December 2026 although they only redirect. With the day of the change
beside them it looks again sooner. It is submitted in Search Console by hand and is not in `robots.txt`. **Remove it after March 2027:**
delete `src/app/sitemap-moved.xml`, `src/lib/moved-addresses.js` and its test, and the entry in Search Console. The redirects stay.

A sitemap line with the bare domain (asked for on 28 Dec 2026) would gain nothing: that address only leads to the one on www, and
every page in the file is on www. In Search Console the domain property covers both hosts, and "Page with redirect" for bare,
`http` and slash addresses is correct: such an address can never pass "Validate fix", because it is not meant to be a page.

By hand: `curl -sI https://onlinequrancollege.com/book-now/` shows one 308 to `https://www.onlinequrancollege.com/free-trial`.
`production-smoke` repeats this after every merge ([[live-audit]]).
