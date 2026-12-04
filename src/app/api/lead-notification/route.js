import { NextResponse } from "next/server";
import { crmFailureDetail, enabledHighLevelConfig, syncHighLevelAdmission } from "@/lib/server/highlevel";
import { publicDb } from "@/lib/supabase/public";
import { permitsMutation } from "@/lib/request-origin";
import { readBoundedText } from "@/lib/site-health-fetch";
import { SITE_URL } from "@/lib/config";
import { contactFormKey } from "@/lib/careers";
import { sendAutoReply } from "@/lib/lead-auto-reply";
import { deliverSlackAlert, slackConfig } from "@/lib/lead-slack-alert";
import { buildContactEmail, buildLeadEmail, buildReviewEmail, notificationConfig, notificationConfigIssues, sendLeadEmail } from "@/lib/usa-lead-notification";

export const dynamic = "force-dynamic";
const MAX_BODY_BYTES = 2048;
const EMAIL = /^[^@\s<>"',;]+@[^@\s<>"',;]+\.[^@\s<>"',;]+$/;
const reply = (body, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" } });
const log = (level, outcome, reference, detail) => console[level](JSON.stringify({ event: "lead_notification", outcome, reference: reference || null, ...(detail ? { detail } : {}) }));

function parseRequest(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const reference = typeof body.reference === "string" ? body.reference.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!/^(?:TR|MSG|REV)-\d{4}-\d{5,7}$/.test(reference) || !email || email.length > 254 || !EMAIL.test(email)) return null;
  const token = typeof body.notification_token === "string" ? body.notification_token : "";
  if (!/^[0-9a-f]{64}$/.test(token)) return null;
  return { reference, email, token };
}

// Staff see the outcome in Admin. Recording is best effort: a failure here
// never changes the visitor's response or retries the CRM.
async function recordCrmSync(reference, email, token, crm) {
  try {
    await publicDb.rpc("record_lead_crm_sync", { p_reference: reference, p_email: email, p_token: token, p_ok: crm.ok === true, p_detail: crm.ok ? null : crmFailureDetail(crm) });
  } catch { /* best effort */ }
}

async function sendStaffEmail(lead, config) {
  const isContact = lead.lead_type === "contact";
  const isReview = lead.lead_type === "review";
  const message = isContact
    ? buildContactEmail(lead, { siteUrl: SITE_URL })
    : isReview
      ? buildReviewEmail(lead, { siteUrl: SITE_URL })
      : buildLeadEmail(lead, { siteUrl: SITE_URL, sourceLabel: "website form" });
  const sent = await sendLeadEmail({
    config, message, reference: lead.reference,
    source: isContact ? "website_contact" : isReview ? "website_review" : "website_trial",
  });
  if (!sent.ok) log("error", sent.reason, lead.reference);
  else if (sent.pending) log("info", "staff_email_in_progress", lead.reference);
  else log("info", "staff_email_accepted", lead.reference, sent.id);
  return sent;
}

export async function POST(request) {
  if (!permitsMutation(request)) return reply({ ok: false, error: "forbidden" }, 403);
  if (!/^application\/json\b/i.test(request.headers.get("content-type") || "")) return reply({ ok: false, error: "bad_request" }, 415);
  if (Number(request.headers.get("content-length") || 0) > MAX_BODY_BYTES) return reply({ ok: false, error: "bad_request" }, 413);
  let parsed = null;
  try {
    parsed = parseRequest(JSON.parse(await readBoundedText(request, MAX_BODY_BYTES)));
  } catch (error) {
    if (error instanceof RangeError) return reply({ ok: false, error: "bad_request" }, 413);
  }
  if (!parsed) return reply({ ok: false, error: "bad_request" }, 400);

  const config = notificationConfig();
  const highLevel = enabledHighLevelConfig();
  // The lookup is bound to the one-time proof token returned only to the
  // submitter (see public.lead_for_notification), so it runs with the public
  // key like the USA route; no server database secret is needed here.
  if ((!config && !highLevel) || !publicDb) {
    // Setting names only, never values, so the owner can see which Hostinger variable to fix.
    log("error", "not_configured", parsed.reference, [...notificationConfigIssues(), ...(publicDb ? [] : ["Supabase URL/key missing"])]);
    return reply({ ok: false, error: "not_configured" }, 503);
  }
  let lead = null;
  try {
    const { data, error } = await publicDb.rpc("lead_for_notification", { p_reference: parsed.reference, p_email: parsed.email, p_token: parsed.token });
    if (error) throw error;
    lead = data;
  } catch {
    log("error", "lookup_failed", parsed.reference);
    return reply({ ok: false, error: "unavailable" }, 503);
  }
  if (!lead || lead.reference !== parsed.reference || !["trial", "contact", "review"].includes(lead.lead_type)) return reply({ ok: false, error: "not_found" }, 404);

  // Start internal email as soon as the saved lead is verified, even if CRM or Slack is slow.
  const staffEmail = config ? sendStaffEmail(lead, config) : null;
  if (!config) log("error", "staff_email_not_configured", lead.reference, notificationConfigIssues());

  let crm = null;
  if (highLevel && lead.lead_type !== "review") {
    crm = await syncHighLevelAdmission(lead, lead.lead_type, { config: highLevel, trialSiteUrl: SITE_URL, form: lead.lead_type === "contact" ? contactFormKey(lead) : undefined });
    log(crm.ok ? "info" : "error", crm.ok ? "highlevel_synced" : `highlevel_${crmFailureDetail(crm)}`, lead.reference);
    await recordCrmSync(parsed.reference, parsed.email, parsed.token, crm);
  }
  // Internal Slack alert: independent of CRM and email results, once per lead (claimed in the database).
  const slack = slackConfig();
  if (slack && lead.lead_type !== "review") {
    const args = [parsed.reference, parsed.email, parsed.token];
    const alert = await deliverSlackAlert({
      config: slack, lead, siteUrl: SITE_URL,
      claim: async () => { const { data, error } = await publicDb.rpc("claim_lead_slack_alert", { p_reference: args[0], p_email: args[1], p_token: args[2] }); if (error) throw error; return data === true; },
      record: async (sent) => { await publicDb.rpc("record_lead_slack_alert", { p_reference: args[0], p_email: args[1], p_token: args[2], p_ok: sent.ok === true, p_channel: sent.channel || null, p_ts: sent.ts || null, p_error: sent.ok ? null : sent.reason }); },
    });
    if (!alert.ok) log("error", alert.reason || "slack_failed", lead.reference);
    else if (!alert.skipped) log("info", alert.alreadySent ? "slack_already_sent" : "slack_sent", lead.reference);
  }
  if (!config) {
    if (!crm) return reply({ ok: false, error: "not_configured" }, 503);
    return crm.ok ? reply({ ok: true }) : reply({ ok: false, error: "notification_failed" }, 502);
  }

  const sent = await staffEmail;
  if (!sent.ok) return reply({ ok: false, error: "email_failed" }, 502);
  // Automatic acknowledgement to the person who submitted (trial and contact only); best effort.
  if (lead.lead_type !== "review") {
    const auto = await sendAutoReply({ config, lead, siteUrl: SITE_URL });
    if (!auto.ok) log("error", `auto_reply_${auto.reason}`, lead.reference);
  }
  return reply({ ok: true });
}
