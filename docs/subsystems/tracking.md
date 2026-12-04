---
title: Tracking and lead conversions (GTM, GA4, Google Ads)
type: subsystem
created: 2026-12-04
updated: 2026-12-04
sources:
  - code: src/lib/analytics.js
  - code: src/lib/conversion-events.js
  - code: public/assets/google-consent.js
  - code: public/usa-quran-classes/index.html
  - code: public/usa-quran-classes/thank-you/index.html
  - code: src/components/site/contact-form.jsx
  - code: scripts/analytics-install-smoke.mjs
  - code: AGENTS.md
verified_at: ef36fa7
---

# Tracking and lead conversions

Google tags load only after the visitor allows analytics or advertising in Cookie settings
(`public/assets/google-consent.js`), on the live host only. One container, `GTM-W7CMZS53`, plus the
Ads tag. The website uses `createAnalyticsController` (`src/lib/analytics.js`); the two US static
pages repeat the same rules inline.

| Signal | Sent when | Consumer |
| --- | --- | --- |
| `generate_lead` (gtag command to GA4) | database confirmed the save; analytics allowed | GA4 key event |
| `oqc_lead_saved` {`form_type`, `market`, `lead_ref`} | same save; advertising allowed | GTM Ads conversion tags |
| `oqc_thank_you_view` | a confirmation page was viewed | reporting only, never a conversion |

> ⚠️ Conversion tags in the container must trigger on `oqc_lead_saved` only. A thank-you URL or
> history-change trigger counts direct visits and reloads again, and counts job applications.

> ⚠️ The second GA4 stream `G-Y7XQGEXTN4` arrives through the Ads tag's own Google settings, not
> only through a container. The `ga-disable-G-Y7XQGEXTN4` switch in the adapter and both US pages is
> what stops it.

> ⚠️ Google must get the public path plus campaign parameters only (`campaignQuery`). Dropping the
> campaign values loses ad attribution; passing the raw address sends lead references.

> ⚠️ `/assets/*` is cached for a week. Bump the `?v=` on the US pages' import of
> `google-consent.js` whenever its exports change, or cached copies break the boot script.

> ⚠️ On the US thank-you page the cookie choice is read asynchronously: anything that depends on it
> must wait for `window.OQC_CONSENT_READY`.

Checks: `npm test` (analytics, usa-landing, conversion-events). `scripts/analytics-install-smoke.mjs`
only loads tags on the live host, so run it against production after a deploy.
