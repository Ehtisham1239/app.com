---
title: The parent portal is a draft
type: subsystem
created: 2026-12-29
updated: 2026-12-29
sources:
  - code: src/lib/parent-portal-open.js
  - code: next.config.mjs
  - code: src/app/robots.js
  - code: src/app/(site)/layout.jsx
  - code: src/app/llms-full.txt/route.js
  - code: src/components/admin/parent-portal-nav.jsx
  - code: src/app/admin/(panel)/parent-portal/page.jsx
  - code: src/app/admin/(panel)/results/parents/page.jsx
  - code: src/proxy.js
  - code: tests/parent-portal-draft.test.mjs
verified_at: 09b662a
---

# The parent portal is a draft

The owner asked on 29 December 2026 for the parents' page to be a draft, not a page that search engines are kept out of. Nobody used it: no
result had been published yet. So one constant, `PARENT_PORTAL_OPEN` in `src/lib/parent-portal-open.js`, takes it off the site.

| While it is `false` | Where |
| --- | --- |
| `/parents` and everything below lead to `/contact` with a temporary redirect | `next.config.mjs` |
| `robots.txt` doesn't name `/parents`, so Search Console has nothing "blocked by robots.txt" to report | `src/app/robots.js` |
| No link in the footer; the chatbot facts send families to the coordinator | `src/app/(site)/layout.jsx`, `src/app/llms-full.txt/route.js` |
| Staff see a notice on the portal pages and no button to open it | `src/components/admin/parent-portal-nav.jsx` |

Accounts, results, the review and publishing steps, the tables and the session check in `src/proxy.js` are untouched. Staff can go on
preparing results.

## Opening it again

1. The owner says so in writing. Set the constant to `true`; `tests/parent-portal-draft.test.mjs` has to say the opposite then.
2. Check a sign-in and a published result with a test family on a preview (`docs/results-portal/RUNBOOK.md` has the steps).
3. After the release refresh the chatbot's source ([[assistant-facts]]).

> ⚠️ Don't send an access code while it is a draft. The message to parents contains the address `/parents`, and that shows the contact page.
