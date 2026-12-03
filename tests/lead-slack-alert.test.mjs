// Internal Slack alert: routing by original PKT submission time, message content, one post per lead.
// Synthetic data only; Slack is replaced by a local fake.
import { before, after, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { pgcrypto } from "@electric-sql/pglite/contrib/pgcrypto";
import { buildSlackAlert, deliverSlackAlert, routeForSubmission, sendSlackAlert, slackConfig } from "../src/lib/lead-slack-alert.js";

const env = { SLACK_BOT_TOKEN: "xoxb-1234567890-abcdefghij", SLACK_LEADS_CHANNEL_ID: "C0ADMISSION", SLACK_DAY_USER_ID: "U0DAYPERSON", SLACK_NIGHT_USER_ID: "U0NIGHTPERS", SLACK_COVER_USER_ID: "U0COVERPERS", SLACK_NIGHT_START_HOUR: "16" };
const config = slackConfig(env);
// PKT = UTC+5
const at = (pkt) => `${pkt}+05:00`;
const trial = (created = at("2026-12-02T23:26:56"), extra = {}) => ({ lead_type: "trial", id: "11111111-1111-1111-1111-111111111111", reference: "TR-2026-00076", created_at: created, course: "Noorani Qaida", phone: "+15550001111", email: "p@example.test", ...extra });

test("config is off without token and shared channel; bad ids are ignored", () => {
  assert.equal(slackConfig({}), null);
  assert.equal(slackConfig({ ...env, SLACK_BOT_TOKEN: "nope" }), null);
  assert.equal(slackConfig({ ...env, SLACK_LEADS_CHANNEL_ID: "general" }), null);
  const c = slackConfig({ ...env, SLACK_DAY_USER_ID: "not-an-id", SLACK_NIGHT_START_HOUR: "3" });
  assert.equal(c.dayUser, "");
  assert.equal(c.nightStartHour, null);
});

test("routing uses the PKT submission time, including late-night and early-morning boundaries", () => {
  const w = (pkt, cfg = config) => routeForSubmission(at(pkt), cfg).window;
  assert.equal(w("2026-12-02T08:00:00"), "day");
  assert.equal(w("2026-12-02T15:59:59"), "day");
  assert.equal(w("2026-12-02T16:00:00"), "evening");
  assert.equal(w("2026-12-02T23:59:59"), "evening");
  assert.equal(w("2026-12-03T00:05:00"), "evening", "after midnight still the evening shift");
  assert.equal(w("2026-12-03T06:59:59"), "evening");
  assert.equal(w("2026-12-03T07:30:00"), "cover", "07:00–08:00 goes to the cover person");
  assert.equal(routeForSubmission(at("2026-12-02T10:00:00"), config).user, "U0DAYPERSON");
  assert.equal(routeForSubmission(at("2026-12-02T23:00:00"), config).user, "U0NIGHTPERS");
  assert.equal(routeForSubmission(at("2026-12-03T07:30:00"), config).user, "U0COVERPERS");
});

test("routing does not depend on the server's clock or zone: a UTC timestamp is read as PKT", () => {
  // 18:30 UTC on 2 Dec is 23:30 PKT -> evening; 04:00 UTC is 09:00 PKT -> day
  assert.equal(routeForSubmission("2026-12-02T18:30:00Z", config).window, "evening");
  assert.equal(routeForSubmission("2026-12-02T04:00:00Z", config).window, "day");
});

test("until the evening start is confirmed there is no night mention; day window ends at 16:00", () => {
  const c = slackConfig({ ...env, SLACK_NIGHT_START_HOUR: "" });
  assert.equal(routeForSubmission(at("2026-12-02T10:00:00"), c).user, "U0DAYPERSON");
  assert.equal(routeForSubmission(at("2026-12-02T22:00:00"), c).user, "");
  assert.equal(routeForSubmission(at("2026-12-02T22:00:00"), c).channel, "C0ADMISSION");
});

test("message shows form, PKT time, course, reference and an admin link; no phone or email", () => {
  const route = routeForSubmission(trial().created_at, config);
  const body = buildSlackAlert(trial(), { siteUrl: "https://www.onlinequrancollege.com", route });
  assert.equal(body.channel, "C0ADMISSION");
  assert.match(body.text, /^<@U0NIGHTPERS> New free trial request/);
  assert.match(body.text, /Submitted: .*11:26 pm PKT/i);
  assert.match(body.text, /Course: Noorani Qaida/);
  assert.match(body.text, /https:\/\/www\.onlinequrancollege\.com\/admin\/trials\/11111111-1111-1111-1111-111111111111/);
  assert.ok(!/\+1555|@example\.test/.test(body.text));
  const contact = buildSlackAlert({ lead_type: "contact", id: "22222222-2222-2222-2222-222222222222", reference: "MSG-2026-00030", created_at: at("2026-12-02T10:00:00"), subject: "Fees" }, { route: routeForSubmission(at("2026-12-02T10:00:00"), config) });
  assert.match(contact.text, /Form: Contact message/);
  assert.match(contact.text, /\/admin\/contacts\/2222/);
});

test("a Slack API error, HTTP error and timeout are reported as reasons and never throw", async () => {
  const reply = (status, json) => async () => ({ ok: status < 400, status, json: async () => json });
  assert.deepEqual((await sendSlackAlert({ config, lead: trial(), fetchImpl: reply(200, { ok: true, ts: "1.2", channel: "C0ADMISSION" }) })).ts, "1.2");
  assert.equal((await sendSlackAlert({ config, lead: trial(), fetchImpl: reply(200, { ok: false, error: "channel_not_found" }) })).reason, "slack_channel_not_found");
  assert.equal((await sendSlackAlert({ config, lead: trial(), fetchImpl: reply(500, null) })).reason, "slack_500");
  const timeout = async () => { throw Object.assign(new Error("t"), { name: "TimeoutError" }); };
  assert.equal((await sendSlackAlert({ config, lead: trial(), fetchImpl: timeout })).reason, "slack_timeout");
  assert.equal((await sendSlackAlert({ config: null, lead: trial() })).skipped, true);
});

test("one post per lead: a second claim is refused and nothing is posted", async () => {
  let claimed = false;
  let posts = 0;
  const fetchImpl = async () => { posts += 1; return { ok: true, status: 200, json: async () => ({ ok: true, ts: "9.9", channel: "C0ADMISSION" }) }; };
  const args = { config, lead: trial(), fetchImpl, claim: async () => { if (claimed) return false; claimed = true; return true; }, record: async () => {} };
  assert.equal((await deliverSlackAlert(args)).ok, true);
  assert.equal((await deliverSlackAlert(args)).alreadySent, true);
  assert.equal(posts, 1);
});

// ---- database contract (real migration on PGlite) ----
const db = new PGlite({ extensions: { pgcrypto } });
const root = new URL("../", import.meta.url);
const sql = (file) => readFileSync(new URL(file, root), "utf8");
const as = async (name) => db.exec(`reset role; set role ${name};`);
const one = async (text, params = []) => (await db.query(text, params)).rows[0];

before(async () => {
  await db.exec(sql("supabase/tests/local_shim.sql"));
  await db.exec("alter default privileges in schema public grant all on tables to anon, authenticated, service_role;");
  for (const file of readdirSync(new URL("supabase/migrations", root)).sort()) {
    if (/20261013000800|20261013001400/.test(file)) continue;
    await db.exec(sql(`supabase/migrations/${file}`));
  }
});
after(async () => { await db.close(); });

test("claim is once per reference; failed and stale claims can be retried; anon cannot read or claim by reference alone", async () => {
  await as("service_role");
  assert.equal((await one("select public.claim_lead_slack_alert_service('TR-2026-90001') as ok")).ok, true);
  assert.equal((await one("select public.claim_lead_slack_alert_service('TR-2026-90001') as ok")).ok, false, "second call refused");
  await db.query("select public.record_lead_slack_alert_service('TR-2026-90001', false, 'C0ADMISSION', null, 'slack_500')");
  assert.equal((await one("select public.claim_lead_slack_alert_service('TR-2026-90001') as ok")).ok, true, "failed row is retried");
  await db.query("select public.record_lead_slack_alert_service('TR-2026-90001', true, 'C0ADMISSION', '1.2')");
  assert.equal((await one("select public.claim_lead_slack_alert_service('TR-2026-90001') as ok")).ok, false, "sent row is final");
  await as("postgres");
  await db.query("update public.lead_slack_alerts set status='claimed', claimed_at = now() - interval '10 minutes' where reference='TR-2026-90001'");
  await as("service_role");
  assert.equal((await one("select public.claim_lead_slack_alert_service('TR-2026-90001') as ok")).ok, true, "stale claim is retried");
  await as("anon");
  await assert.rejects(() => db.query("select public.claim_lead_slack_alert_service('TR-2026-90002')"));
  await assert.rejects(() => db.query("select * from public.lead_slack_alerts"));
  assert.equal((await one("select public.claim_lead_slack_alert('TR-2026-90003', 'a@example.test', repeat('0', 64)) as ok")).ok, false, "no valid proof token, no claim");
});

test("owner roster 3 Dec 2026: day to 16:00, cover 16:00-17:00, evening 17:00-07:00, cover 07:00-08:00", () => {
  const c = slackConfig({ ...env, SLACK_NIGHT_START_HOUR: "17" });
  const r = (pkt) => routeForSubmission(at(pkt), c);
  assert.deepEqual([r("2026-12-02T15:59:59").window, r("2026-12-02T15:59:59").user], ["day", "U0DAYPERSON"]);
  assert.deepEqual([r("2026-12-02T16:00:00").window, r("2026-12-02T16:00:00").user], ["cover", "U0COVERPERS"]);
  assert.deepEqual([r("2026-12-02T16:59:59").window, r("2026-12-02T16:59:59").user], ["cover", "U0COVERPERS"]);
  assert.deepEqual([r("2026-12-02T17:00:00").window, r("2026-12-02T17:00:00").user], ["evening", "U0NIGHTPERS"]);
  assert.deepEqual([r("2026-12-03T00:30:00").window, r("2026-12-03T00:30:00").user], ["evening", "U0NIGHTPERS"]);
  assert.deepEqual([r("2026-12-03T06:59:59").window, r("2026-12-03T06:59:59").user], ["evening", "U0NIGHTPERS"]);
  assert.deepEqual([r("2026-12-03T07:00:00").window, r("2026-12-03T07:00:00").user], ["cover", "U0COVERPERS"]);
  assert.deepEqual([r("2026-12-03T07:59:59").window, r("2026-12-03T07:59:59").user], ["cover", "U0COVERPERS"]);
  assert.deepEqual([r("2026-12-03T08:00:00").window, r("2026-12-03T08:00:00").user], ["day", "U0DAYPERSON"]);
});
