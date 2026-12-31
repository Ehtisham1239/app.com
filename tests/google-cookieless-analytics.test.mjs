import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { COOKIELESS_GOOGLE_ANALYTICS, COOKIELESS_GOOGLE_CHOICE, googleConsentSignals, mountGooglePreferences, whenIdle } from "../public/assets/google-consent.js";
import { analyticsConfig, createAnalyticsController, ENGAGED_START_MS, whenEngaged } from "../src/lib/analytics.js";

// Owner decision, 7 Dec 2026: no Google preference control; GA4 measures every visitor without cookies;
// Google Ads storage, user data and personalization stay denied; tags start when the page is idle.
function fakeWindow({ idle = true, readyState = "complete", timers = false } = {}) {
  const win = new EventTarget(), doc = new EventTarget(), scripts = [], queue = [], timeouts = [];
  Object.assign(doc, { readyState, visibilityState: "visible", title: "T", referrer: "", cookie: "", head: { appendChild: s => scripts.push(s) }, body: { append() { throw new Error("no banner may be mounted"); } } });
  doc.getElementById = id => scripts.find(s => s.id === id);
  doc.createElement = () => ({});
  Object.assign(win, { CustomEvent, document: doc, location: new URL("https://college.test/contact"), Event, localStorage: { getItem: () => null, setItem() {} } });
  if (idle) win.requestIdleCallback = fn => { queue.push(fn); return queue.length; };
  if (timers) { win.setTimeout = (fn, ms) => timeouts.push({ fn, ms }); win.clearTimeout = id => { if (timeouts[id - 1]) timeouts[id - 1].cleared = true; }; }
  return { win, doc, scripts, queue, timeouts };
}

test("analytics is granted for everyone, advertising and personalization stay denied", () => {
  assert.equal(COOKIELESS_GOOGLE_ANALYTICS, true);
  assert.deepEqual(googleConsentSignals(COOKIELESS_GOOGLE_CHOICE), { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
});

test("no preference control is mounted and the choice applies at once", () => {
  const { win } = fakeWindow();
  const choices = [];
  const cleanup = mountGooglePreferences(win, choice => choices.push(choice));
  assert.deepEqual(choices, [{ analytics: true, advertising: false, conversions: true }]);
  cleanup();
});

test("whenIdle waits for load and an idle moment, and runs once", () => {
  const { win, queue } = fakeWindow({ readyState: "loading" });
  let runs = 0;
  whenIdle(win, () => runs++);
  win.dispatchEvent(new Event("load"));
  assert.equal(runs, 0); assert.equal(queue.length, 1);
  queue[0](); queue[0]();
  assert.equal(runs, 1);
});

test("whenIdle runs at once when the visitor leaves first, and immediately without idle scheduling", () => {
  const first = fakeWindow({ readyState: "loading" });
  let runs = 0;
  whenIdle(first.win, () => runs++);
  first.win.dispatchEvent(new Event("pagehide"));
  assert.equal(runs, 1);
  const bare = fakeWindow({ idle: false });
  bare.win.setTimeout = undefined;
  whenIdle(bare.win, () => runs++);
  assert.equal(runs, 2);
});

test("the container loads at the first interaction, not during load; consent grants analytics, denies ads", () => {
  const { win, scripts, timeouts } = fakeWindow({ timers: true });
  const adapter = createAnalyticsController(win, analyticsConfig({ enabled: true, gtm_container_id: "GTM-TEST123", google_ads_id: "" }));
  adapter.setConsent(COOKIELESS_GOOGLE_CHOICE.analytics, COOKIELESS_GOOGLE_CHOICE.advertising);
  assert.equal(scripts.length, 0, "nothing is requested during load");
  const updates = win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "consent" && item[1] === "update");
  assert.equal(updates.at(-1)[2].analytics_storage, "granted");
  assert.equal(updates.at(-1)[2].ad_storage, "denied");
  assert.equal(updates.at(-1)[2].ad_personalization, "denied");
  assert.ok(win.dataLayer.some(item => item.event === "gtm.js"));
  assert.equal(timeouts.length, 1, "a fallback timer is set");
  win.dispatchEvent(new Event("scroll"));
  assert.equal(scripts.length, 1);
  win.dispatchEvent(new Event("pointerdown")); timeouts[0].fn();
  assert.equal(scripts.length, 1, "it loads once");
  assert.ok(scripts[0].src.includes("/gtm.js?id=GTM-TEST123"));
  adapter.destroy();
});

test("both US pages use the idle start and the bumped asset version", () => {
  for (const file of ["public/usa-quran-classes/index.html", "public/usa-quran-classes/thank-you/index.html"]) {
    const html = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
    assert.match(html, /google-consent\.js\?v=20261207/);
    assert.match(html, /idle = preferences\.whenIdle;/);
    assert.match(html, /idle\(window, function \(\) \{ document\.head\.appendChild\(s\); \}\);/);
  }
});

test("a saved lead is still counted once in GA4 and once for Google Ads while ad storage stays denied", () => {
  const { win } = fakeWindow();
  const store = new Map(); win.sessionStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  const adapter = createAnalyticsController(win, analyticsConfig({ enabled: true, ga4_measurement_id: "G-TEST123456", gtm_container_id: "GTM-TEST123", google_ads_id: "AW-123456789" }));
  adapter.setConsent(COOKIELESS_GOOGLE_CHOICE.analytics, COOKIELESS_GOOGLE_CHOICE.advertising, COOKIELESS_GOOGLE_CHOICE.conversions);
  const lead = () => win.dispatchEvent(new CustomEvent("oqc:lead-saved", { detail: { event: "generate_lead", form_type: "trial", market: "UK", lead_ref: "TR-2026-00001" } }));
  const names = () => win.dataLayer.map(item => Array.from(item ?? []));
  lead(); lead();
  assert.equal(win.dataLayer.filter(item => item?.event === "oqc_lead_saved").length, 1);
  assert.equal(names().filter(item => item[0] === "event" && item[1] === "generate_lead").length, 1);
  const updates = names().filter(item => item[0] === "consent" && item[1] === "update");
  assert.equal(updates.at(-1)[2].ad_storage, "denied");
  assert.equal(updates.at(-1)[2].ad_user_data, "denied");
  adapter.destroy();
});

// Owner decision, 31 Dec 2026: on the website the container starts at the first interaction or 5 s after load.
test("whenEngaged runs once: at the first tap, key or scroll, after 5 s, or when the visitor leaves", () => {
  for (const type of ["pointerdown", "keydown", "touchstart", "scroll"]) {
    const { win, timeouts } = fakeWindow({ timers: true });
    let runs = 0;
    whenEngaged(win, () => runs++);
    assert.equal(runs, 0); assert.equal(timeouts[0].ms, ENGAGED_START_MS);
    win.dispatchEvent(new Event(type)); win.dispatchEvent(new Event(type)); timeouts[0].fn();
    assert.equal(runs, 1, type);
  }
  const timer = fakeWindow({ timers: true, readyState: "loading" });
  let runs = 0;
  whenEngaged(timer.win, () => runs++);
  assert.equal(timer.timeouts.length, 0, "the 5 s start counts from load");
  timer.win.dispatchEvent(new Event("load"));
  timer.timeouts[0].fn();
  assert.equal(runs, 1);
  const leaving = fakeWindow({ timers: true });
  whenEngaged(leaving.win, () => runs++);
  leaving.win.dispatchEvent(new Event("pagehide"));
  assert.equal(runs, 2);
});

test("the website loads the container through whenEngaged; the US pages keep their idle start", () => {
  const source = readFileSync(new URL("../src/lib/analytics.js", import.meta.url), "utf8");
  assert.match(source, /whenEngaged\(win, \(\) => \{\n\s+if \(doc\.getElementById\(id\)\) return;/);
  assert.doesNotMatch(source, /whenIdle\(win/);
  assert.equal(ENGAGED_START_MS, 5000);
});
