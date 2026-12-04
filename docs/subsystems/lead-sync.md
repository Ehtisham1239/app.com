---
title: Lead sync (HighLevel + admissions email outbox)
type: subsystem
created: 2026-11-20
updated: 2026-12-04
sources:
  - code: src/lib/server/lead-outbox.js
  - code: src/lib/lead-slack-alert.js
  - code: src/app/api/lead-notification/route.js
  - code: supabase/migrations/20261203050000_lead_slack_alerts.sql
  - code: src/app/api/cron/lead-sync/route.js
  - code: supabase/migrations/20261112140000_lead_sync_outbox.sql
  - code: .env.example
  - code: src/lib/careers.js
  - code: src/lib/server/highlevel-trial.js
  - code: src/lib/server/highlevel.js
verified_at: 6cf2d31
---

# Lead sync

Every saved free-trial request and contact message gets a row in `lead_sync_jobs`. A worker
(`processLeadSyncBatch`, `src/lib/server/lead-outbox.js`) delivers each lead to HighLevel (upsert by
email) and sends one internal email to admissions through Resend. Retries are safe: HighLevel upserts
by email and the email carries an idempotency key tied to the lead reference.

The worker runs only when something calls `POST /api/cron/lead-sync` with
`Authorization: Bearer <CRON_SECRET>` (`src/app/api/cron/lead-sync/route.js`). Nothing schedules that
call by itself; a Hostinger account cron has to.

## Switching it on

Env vars (Hostinger Node.js environment, then rebuild): `GHL_LOCATION_ID`, `GHL_PRIVATE_INTEGRATION_TOKEN`,
`GHL_ADMISSIONS_SYNC=true`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`, optional `LEAD_SYNC_SINCE`.
The route answers 503 `not_configured` until they exist.

> ⚠️ Leads queued while the connector was off stay pending. Turning it on sends all of them to HighLevel
> and admissions, and a HighLevel workflow may message those contacts. Set `LEAD_SYNC_SINCE` (ISO date)
> first to close older leads without delivery; an unreadable value makes the route return 503
> `bad_lead_sync_since` instead of delivering.

> ⚠️ A lead closed by `LEAD_SYNC_SINCE` writes no CRM status row, so it can never show up in HighLevel
> later without resetting its job row.

> ⚠️ Never paste the HighLevel token into chat or commit it; the Hostinger env-replace API overwrites all
> variables and masks values on read, so set variables in hPanel, not through the API.

Related: owner decision "USA landing page" in `AGENTS.md` (one admissions email per saved lead).

## Slack alert (3 Dec 2026)

Each saved trial request and contact message posts one internal Slack alert from the website
(`src/lib/lead-slack-alert.js`), from both `/api/lead-notification` and the worker. `lead_slack_alerts` is the
dedupe record (claim, then post, then record). Off unless `SLACK_BOT_TOKEN` and `SLACK_LEADS_CHANNEL_ID` are set;
`SLACK_DAY_USER_ID`, `SLACK_NIGHT_USER_ID`, `SLACK_COVER_USER_ID` (07:00–08:00 and 16:00 until the evening start) and `SLACK_NIGHT_START_HOUR` add mentions. Routing reads the original
submission time in Asia/Karachi.

> ⚠️ The GoHighLevel workflow "OQC Join Form" starts on "tag added: form: free trial". A returning contact already
> has the tag, so GoHighLevel never starts the workflow again (TR-2026-00076, 2 Dec 23:26 PKT). Do not rely on that
> trigger for per-submission alerts.

> ⚠️ `/api/cron/lead-sync` was not scheduled in production: every `lead_sync_jobs` row was `pending` with 0 attempts on 3 Dec.

## Careers applications (3 Dec 2026)

A contact message whose subject is "Careers & Opportunities" (the careers page form) is a job application, not an admissions lead. `contactFormKey` in `src/lib/careers.js` routes it to HighLevel as form `careers`: source "Website: Careers Form", tags `website job applicant` (trigger, removed and re-added so every application fires once), `form: careers` and country/region. It never gets the `website lead` tag, so it does not start the Student Acquisition workflow, and no Student Acquisition opportunity is created. The HighLevel workflow "0 - Website Job Applicant" starts on that tag and sends the applicant the hiring application form link. `tests/highlevel.test.mjs` pins this.

⚠️ The admissions acknowledgement email (`src/lib/lead-auto-reply.js`) still treats a careers message as a contact message (owner decision 21 Nov 2026); changing its wording for applicants needs the owner's written approval.

> ⚠️ Trial leads also create a "Student Acquisition" opportunity (since #479), so a contact can reach HighLevel
> while the lead still shows "GHL failed". Since 4 December 2026 the stored detail names the rejecting call,
> for example `provider_rejected_opportunity_unauthorized` (`crmFailureDetail` in `highlevel.js`; letters and
> underscores only, the database rejects digits). Check the private integration's opportunity scopes for
> `unauthorized`/`forbidden`. The retry worker does nothing without `CRON_SECRET` (host and GitHub) and
> `SUPABASE_SERVICE_ROLE_KEY` on the host.

