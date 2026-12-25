---
title: Markdown copies for AI assistants
type: subsystem
created: 2026-12-25
updated: 2026-12-25
sources:
  - code: src/app/md/[[...path]]/route.js
  - code: src/lib/markdown-agent.js
  - code: next.config.mjs
  - code: tests/markdown-agents.test.mjs
verified_at: acb8d38
---

# Markdown copies for AI assistants

An AI agent that asks for a public page with `Accept: text/markdown` gets the page's main text as Markdown at the same address.
Browsers never send that header, so visitors and search engines keep the normal page.

`next.config.mjs` rewrites such a request to `/md/<path>`. The route then fetches the site's own HTML for that path, keeps the
`<main>` content without scripts, menus or forms, and makes links absolute. Staff, parent, API and file addresses are refused.
The answer is `no-store` for CDNs and kept in memory for five minutes.

> ⚠️ The route reads the site at `NEXT_PUBLIC_SITE_URL`. A local build without that address, or a machine that cannot reach
> the live site, answers 502 "Markdown copy unavailable" although the code is fine. See [[package-updates]].

> ⚠️ For the home page the rewrite hands the route `["md"]`, not an empty path. The route treats a lone `md` or `index` as `/`.
