---
title: One address for the site (www)
type: operation
created: 2026-12-29
updated: 2026-12-29
sources:
  - code: src/lib/old-addresses.js
  - code: src/proxy.js
  - code: next.config.mjs
  - code: src/app/robots.js
  - code: src/lib/sanitize.js
  - code: scripts/production-smoke.sh
  - code: tests/redirects.test.mjs
  - code: tests/proxy-csp.test.mjs
verified_at: ecc245a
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

> ⚠️ A name in `src/lib/old-addresses.js` must lead to a page, not to another old name. `tests/redirects.test.mjs` checks this.

A sitemap line with the bare domain (asked for on 28 Dec 2026) would gain nothing: that address only leads to the one on www, and
every page in the file is on www. In Search Console the domain property covers both hosts, and "Page with redirect" for bare,
`http` and slash addresses is correct.

By hand: `curl -sI https://onlinequrancollege.com/book-now/` shows one 308 to `https://www.onlinequrancollege.com/free-trial`.
`production-smoke` repeats this after every merge ([[live-audit]]).
