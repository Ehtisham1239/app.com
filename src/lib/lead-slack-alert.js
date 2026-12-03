// Internal Slack alert for each saved free-trial request and contact message
// (owner request, 3 Dec 2026). Server-only: reads the Slack bot token from the environment.
//
// Rules:
//  - the message is built from the database row, never from browser input;
//  - it carries form name, submission time in Pakistan time, course/subject, reference and an admin link;
//    no phone number, email or free text;
//  - routing uses the ORIGINAL submission time in Asia/Karachi, so a retry after midnight still routes
//    to the shift the lead was submitted in;
//  - every alert goes to the shared channel; a person is mentioned only when their Slack member id is
//    configured and the time falls in a window the owner has confirmed (see routeForSubmission);
//  - one post per lead: callers claim the lead first (public.claim_lead_slack_alert*);
//  - off unless SLACK_BOT_TOKEN and SLACK_LEADS_CHANNEL_ID are both set. Best effort: never throws.
import { SHIFT_TIME_ZONE } from "./lead-shift.js";
import { formatLeadTime, oneLine } from "./usa-lead-notification.js";

export const SLACK_POST_URL = "https://slack.com/api/chat.postMessage";
const TOKEN = /^xox[bp]-[A-Za-z0-9-]{10,}$/;
const CHANNEL = /^[CG][A-Z0-9]{8,}$/;
const MEMBER = /^[UW][A-Z0-9]{8,}$/;

const clean = (value) => {
  const text = String(value ?? "").trim();
  return /^(["']).*\1$/s.test(text) && text.length >= 2 ? text.slice(1, -1).trim() : text;
};

// Env: SLACK_BOT_TOKEN, SLACK_LEADS_CHANNEL_ID (shared channel), SLACK_DAY_USER_ID, SLACK_NIGHT_USER_ID,
// SLACK_COVER_USER_ID (07:00–08:00 and the gap before the evening start), SLACK_NIGHT_START_HOUR (PKT hour the
// evening person starts, 16 or 17; unset = no night/cover mention except 07:00–08:00).
export function slackConfig(env = process.env) {
  const token = clean(env.SLACK_BOT_TOKEN);
  const channel = clean(env.SLACK_LEADS_CHANNEL_ID);
  if (!TOKEN.test(token) || !CHANNEL.test(channel)) return null;
  const member = (value) => (MEMBER.test(clean(value)) ? clean(value) : "");
  const hour = Number(clean(env.SLACK_NIGHT_START_HOUR));
  return {
    token, channel,
    dayUser: member(env.SLACK_DAY_USER_ID),
    nightUser: member(env.SLACK_NIGHT_USER_ID),
    coverUser: member(env.SLACK_COVER_USER_ID),
    nightStartHour: Number.isInteger(hour) && hour >= 12 && hour <= 20 ? hour : null,
  };
}

const hourFormat = new Intl.DateTimeFormat("en-GB", { timeZone: SHIFT_TIME_ZONE, hour: "2-digit", hourCycle: "h23" });
export const pktHour = (value) => Number(hourFormat.format(new Date(value)));

// Day recipient 08:00–16:00; cover recipient 16:00 until the evening start (when it is after 16:00) and 07:00–08:00;
// evening recipient from the evening start until 07:00 the next morning. A window with no configured person goes
// to the shared channel with no mention. Owner decision 3 Dec 2026: 16:00–17:00 and 07:00–08:00 are covered by Ehtisham.
export function routeForSubmission(createdAt, config) {
  const hour = pktHour(createdAt);
  const evening = config.nightStartHour;
  let window = "unassigned";
  let user = "";
  if (hour >= 8 && hour < 16) { window = "day"; user = config.dayUser; }
  else if (evening !== null && (hour >= evening || hour < 7)) { window = "evening"; user = config.nightUser; }
  else if ((hour === 7) || (evening !== null && hour >= 16 && hour < evening)) { window = "cover"; user = config.coverUser; }
  return { channel: config.channel, window, user };
}

export function buildSlackAlert(lead, { siteUrl = "https://www.onlinequrancollege.com", route }) {
  const contact = lead.lead_type === "contact";
  const site = String(siteUrl).replace(/\/$/, "");
  const usa = lead.utm?.landing_page === "/usa-quran-classes";
  const form = contact ? "Contact message" : usa ? "USA landing page trial request" : "Free trial request";
  const topic = contact ? oneLine(lead.subject, 120) || "General enquiry" : oneLine(lead.course, 120) || "Not sure yet";
  const when = formatLeadTime(lead.created_at, SHIFT_TIME_ZONE);
  const url = `${site}/admin/${contact ? "contacts" : "trials"}/${encodeURIComponent(oneLine(lead.id, 64))}`;
  const mention = route.user ? `<@${route.user}> ` : "";
  const repeat = lead.repeat_of ? " (repeat request)" : "";
  const text = [
    `${mention}New ${form.toLowerCase()}${repeat}`,
    `Form: ${form}`,
    `Submitted: ${when} PKT`,
    `${contact ? "Subject" : "Course"}: ${topic}`,
    `Reference: ${oneLine(lead.reference, 20)}`,
    `Open in admin: <${url}|${oneLine(lead.reference, 20)}>`,
  ].join("\n");
  return { channel: route.channel, text, unfurl_links: false, unfurl_media: false };
}

// Never throws. Returns { ok, ts?, channel?, reason? }.
export async function sendSlackAlert({ config, lead, siteUrl, fetchImpl = fetch, timeoutMs = 8000 }) {
  if (!config || !lead || !["trial", "contact"].includes(lead.lead_type)) return { ok: true, skipped: true };
  const route = routeForSubmission(lead.created_at, config);
  const body = buildSlackAlert(lead, { siteUrl, route });
  try {
    const response = await fetchImpl(SLACK_POST_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${config.token}`, "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.ok) return { ok: false, reason: `slack_${String(data?.error || response.status).toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 40)}`, channel: route.channel };
    return { ok: true, ts: String(data.ts || ""), channel: String(data.channel || route.channel), window: route.window };
  } catch (caught) {
    return { ok: false, reason: caught?.name === "TimeoutError" ? "slack_timeout" : "slack_error", channel: route.channel };
  }
}

// Claim, post, record. `claim` and `record` are injected (browser RPCs or worker RPCs).
export async function deliverSlackAlert({ config, lead, siteUrl, claim, record, fetchImpl }) {
  if (!config) return { ok: true, skipped: true };
  try {
    if (!(await claim())) return { ok: true, alreadySent: true };
    const sent = await sendSlackAlert({ config, lead, siteUrl, fetchImpl });
    await record(sent).catch(() => {});
    return sent;
  } catch {
    return { ok: false, reason: "slack_claim_error" };
  }
}

export async function deliverSlackAlertFromService({ config, db, lead, siteUrl, fetchImpl }) {
  if (!config) return { ok: true, skipped: true };
  if (!db) return { ok: false, reason: "slack_database_not_configured" };
  return deliverSlackAlert({
    config,
    lead,
    siteUrl,
    fetchImpl,
    claim: async () => {
      const { data, error } = await db.rpc("claim_lead_slack_alert_service", { p_reference: lead.reference });
      if (error) throw error;
      return data === true;
    },
    record: async (sent) => {
      const { error } = await db.rpc("record_lead_slack_alert_service", {
        p_reference: lead.reference,
        p_ok: sent.ok === true,
        p_channel: sent.channel || null,
        p_ts: sent.ts || null,
        p_error: sent.ok ? null : sent.reason,
      });
      if (error) throw error;
    },
  });
}
