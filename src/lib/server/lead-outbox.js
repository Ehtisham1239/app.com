// Worker for the durable lead delivery queue (public.lead_sync_jobs).
// Server-only. The database and providers are injected so the retry rules can
// be tested without network access. Every step is idempotent: HighLevel
// upserts by email and the admissions email carries an Idempotency-Key tied to
// the lead reference, so a retry or an overlapping browser call cannot create a
// duplicate contact or a second email.
import { syncHighLevelAdmission } from "./highlevel.js";
import { contactFormKey } from "../careers.js";
import { sendAutoReply } from "../lead-auto-reply.js";
import { deliverSlackAlertFromService, slackConfig } from "../lead-slack-alert.js";
import { buildContactEmail, buildLeadEmail, sendLeadEmail } from "../usa-lead-notification.js";

const USA_LANDING = "/usa-quran-classes";
const code = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 80) || "unknown";

// LEAD_SYNC_SINCE (an ISO date such as 2026-11-21T00:00:00Z) keeps leads that were submitted before
// it out of HighLevel and out of the admissions inbox, so switching the connector on does not message
// a backlog. Such a lead is closed without delivery: no CRM status row is written for it.
export function parseSyncSince(value) {
  const text = String(value ?? "").trim();
  if (!text) return { since: null, valid: true };
  const time = Date.parse(text);
  return Number.isNaN(time) ? { since: null, valid: false } : { since: time, valid: true };
}

// A lead older than this is closed without any outbound call. The worker exists to catch leads the browser did not
// report within minutes; by a day later the email provider's duplicate guard (Idempotency-Key) has expired and the
// acknowledgement ("what time today suits you?") would reach the family late or twice. Such a lead is already in the
// admin panel and the shift follow-up queue. (26 Dec 2026: 99 jobs had waited since 13 Nov because the schedule
// never ran; this keeps a future stall from emailing a backlog.)
export const LEAD_SYNC_MAX_AGE_MS = 24 * 60 * 60 * 1000;

async function deliver(job, lead, { db, highLevel, emailConfig, siteUrl, fetchImpl, since, now }) {
  const created = Date.parse(lead.created_at);
  if (Number.isNaN(created) || now - created > LEAD_SYNC_MAX_AGE_MS) return { crmOk: null, emailOk: true, error: null, stale: true };
  if (since !== null && since !== undefined) {
    if (created < since) return { crmOk: null, emailOk: true, error: null, skipped: true };
  }
  const usa = lead.utm?.landing_page === USA_LANDING;
  const result = { crmOk: null, emailOk: job.email_done, error: null };

  if (!highLevel) {
    result.crmOk = null;
  } else if (!job.crm_done) {
    const options = lead.lead_type === "contact" ? { form: contactFormKey(lead) } : usa ? { form: "usa" } : { trialSiteUrl: siteUrl };
    const crm = await syncHighLevelAdmission(lead, lead.lead_type === "contact" ? "contact" : "trial", { config: highLevel, fetchImpl, ...options });
    result.crmOk = crm.ok === true;
    if (!crm.ok) result.error = `highlevel_${crm.reason}${crm.status ? `_${crm.status}` : ""}`;
  } else {
    result.crmOk = true;
  }

  // Slack alert for leads the browser never reported (page closed early). The claim makes it once per lead.
  const alert = await deliverSlackAlertFromService({ config: slackConfig(), db, lead, siteUrl, fetchImpl });
  if (!alert.ok) result.error ||= alert.reason;

  if (!job.email_done) {
    if (!emailConfig) {
      result.emailOk = false;
      result.error ||= "email_not_configured";
    } else {
      const message = lead.lead_type === "contact"
        ? buildContactEmail(lead, { siteUrl })
        : buildLeadEmail(lead, { siteUrl, sourceLabel: usa ? "USA landing page" : "website form" });
      const sent = await sendLeadEmail({
        config: emailConfig, message, reference: lead.reference, fetchImpl,
        source: lead.lead_type === "contact" ? "website_contact" : usa ? "usa_landing_page" : "website_trial",
      });
      result.emailOk = sent.ok === true;
      if (!sent.ok) {
        result.error ||= sent.reason;
      } else {
        // Automatic acknowledgement to the person who submitted; best effort, never fails the job.
        await sendAutoReply({ config: emailConfig, lead, siteUrl, fetchImpl });
      }
    }
  }
  return result;
}

export async function processLeadSyncBatch({ db, highLevel, emailConfig, siteUrl, limit = 10, fetchImpl = fetch, log = () => {}, since = null, now = Date.now() }) {
  const summary = { claimed: 0, done: 0, retry: 0, dead: 0, failed_lookup: 0, skipped_before_since: 0, skipped_stale: 0 };
  const { data: jobs, error, status: rpcStatus } = await db.rpc("claim_lead_sync_jobs", { p_limit: limit });
  if (error) {
    log("error", { event: "lead_sync", outcome: "claim_failed", rpc_error_code: code(error.code), rpc_http_status: rpcStatus });
    throw new Error("claim_failed");
  }
  for (const job of jobs || []) {
    summary.claimed += 1;
    let outcome;
    try {
      const { data: lead, error: leadError } = await db.rpc("lead_for_outbox", { p_reference: job.reference });
      if (leadError || !lead || lead.reference !== job.reference) {
        summary.failed_lookup += 1;
        outcome = { crmOk: null, emailOk: false, error: "lead_lookup_failed" };
      } else {
        outcome = await deliver(job, lead, { db, highLevel, emailConfig, siteUrl, fetchImpl, since, now });
        if (outcome.skipped) summary.skipped_before_since += 1;
        if (outcome.stale) summary.skipped_stale += 1;
      }
    } catch (caught) {
      outcome = { crmOk: null, emailOk: false, error: code(caught?.name || "worker_error") };
    }
    const { data: status } = await db.rpc("complete_lead_sync_job", {
      p_reference: job.reference, p_crm_ok: outcome.crmOk, p_email_ok: outcome.emailOk, p_error: outcome.error ? code(outcome.error) : null,
    });
    if (status === "done") summary.done += 1;
    else if (status === "dead") summary.dead += 1;
    else summary.retry += 1;
    log(status === "done" ? "info" : "error", { event: "lead_sync", reference: job.reference, status, error: outcome.error || null });
  }
  return summary;
}
