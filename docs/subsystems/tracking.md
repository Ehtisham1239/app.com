---
title: Tracking and lead conversions (GTM, GA4, Google Ads)
type: subsystem
created: 2026-12-04
updated: 2026-12-31
sources:
  - code: src/lib/analytics.js
  - code: src/lib/conversion-events.js
  - code: public/assets/google-consent.js
  - code: public/usa-quran-classes/index.html
  - code: public/usa-quran-classes/thank-you/index.html
  - code: src/components/site/analytics.jsx
  - code: src/components/site/web-vitals.jsx
  - code: src/components/site/meta-pixel.jsx
  - code: src/lib/meta-pixel.js
  - code: src/components/site/contact-form.jsx
  - code: scripts/analytics-install-smoke.mjs
  - code: AGENTS.md
verified_at: 9711dd3
---

# Tracking and lead conversions

Since 7 Dec 2026 there is no Google cookie banner: GA4 measures every visitor cookielessly
(`COOKIELESS_GOOGLE_ANALYTICS` in `public/assets/google-consent.js`); ad storage, user data and
personalization stay denied. On the website the container starts at the first tap, click, key or scroll, or 5 s after load (`whenEngaged`, owner, 31 December 2026: at idle it cost ~400 ms of a phone's main thread in the first seconds); the static US pages start it when the page is idle. On the live host only. One container, `GTM-W7CMZS53`, plus the
Ads tag. The website uses `createAnalyticsController` (`src/lib/analytics.js`); the two US static
pages repeat the same rules inline.

| Signal | Sent when | Consumer |
| --- | --- | --- |
| `generate_lead` (gtag command to GA4) | database confirmed the save; analytics allowed (always, since 7 Dec) | GA4 key event |
| `oqc_lead_saved` {`form_type`, `market`, `lead_ref`} | same save; advertising allowed, or `conversions: true` (always, since 7 Dec: cookieless pings, ad storage denied) | GTM Ads conversion tags |
| `oqc_thank_you_view` | a confirmation page was viewed | reporting only, never a conversion |

> ⚠️ `leadSaved` used to push `oqc_lead_saved` only when the visitor had chosen advertising. With the
> Google banner gone nobody can choose it, so the Ads event is gated on `advertising || conversions`
> and the site passes `conversions: true`; removing that flag stops every Google Ads lead count without
> any error or failing page.

> ⚠️ Conversion tags in the container must trigger on `oqc_lead_saved` only. A thank-you URL or
> history-change trigger counts direct visits and reloads again, and counts job applications.

> ⚠️ Behind Tag Manager the site must not push `js` or `config` for the Ads ID. With that second
> set-up, a conversion fired after page load (website forms, phone clicks) sent nothing at all, while
> one queued before the container loaded still went out, so thank-you page loads looked healthy.
> Observed on 4 Dec 2026 by A/B runs of the live pages with faked lead writes.

> ⚠️ The second GA4 stream `G-Y7XQGEXTN4` arrives through the Ads tag's own Google settings, not
> only through a container. The `ga-disable-G-Y7XQGEXTN4` switch in the adapter and both US pages is
> what stops it.

> ⚠️ Inside the container GA4 is a Google Analytics *destination* tag ("Google Analytics G-57TGPTDNT4", version 32,
> published 31 Dec 2026), not a Google tag. G-57TGPTDNT4 is also linked to the other Google tag GT-PJ46G6PQ
> (AW-18534318879, "Untitled tag"), so a Google tag with that ID asked `gtag/js?id=G-57TGPTDNT4` on every page and got
> 404 (Best Practices 96 in PageSpeed). The old "Google tag - GA4 (cookieless)" is paused, not deleted: un-pausing it
> brings the 404 back. The destination tag carries the same settings (no automatic page_view, `client_storage` none,
> signals and ad personalisation off).

> ⚠️ Google must get the public path plus campaign parameters only (`campaignQuery`). Dropping the
> campaign values loses ad attribution; passing the raw address sends lead references.

> ⚠️ `/assets/*` is cached for a week. Bump the `?v=` on the US pages' import of
> `google-consent.js` whenever its exports change, or cached copies break the boot script.

> ⚠️ On the US thank-you page the cookie choice is read asynchronously: anything that depends on it
> must wait for `window.OQC_CONSENT_READY`.

## Meta Pixel question

The Pixel loads only after Accept (`src/components/site/meta-pixel.jsx`, `src/lib/meta-pixel.js`). On phones the question is a
small box at the bottom, above the trial bar once that bar is shown.

> ⚠️ Until 25 Dec 2026 the box covered the whole "Register for free" button on a 360x640 screen. The question now waits for a
> scroll while a trial button lies under it (`coversMainButton`). It appears only on the live host name, so a local copy or a
> preview never shows it: test it under the real host name with the network answered from the local build.

## Page speed measurements

`src/components/site/web-vitals.jsx` reports LCP, INP, CLS, FCP and TTFB as `oqc_*` events. It is loaded once the page is idle:
the browser keeps the earlier entries and hands them over, so nothing is lost by starting late. Vercel Speed Insights was
removed on 25 Dec 2026, because its script exists only on Vercel and the site runs on Hostinger.

Checks: `npm test` (analytics, usa-landing, conversion-events). `scripts/analytics-install-smoke.mjs`
only loads tags on the live host, so run it against production after a deploy.
