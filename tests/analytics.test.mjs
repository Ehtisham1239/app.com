import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyticsConfig, analyticsSettingsError, publicAnalyticsUrl, createAnalyticsController, saveAnalyticsConsent, readAnalyticsConsent, cookielessAnalyticsConfig, shieldAnalyticsCookies, pageClientId, googlePageLocation, ANALYTICS_CONSENT_KEY, isAnalyticsHost } from "../src/lib/analytics.js";
import { campaignQuery } from "../public/assets/google-consent.js";

// Test-only IDs. The fake document records script loads; no network requests occur.
const ga4Id = "G-TEST123456", gtmId = "GTM-TEST123";
// The base tests check the container behaviour; the Ads tag has its own tests below.
const noExtras = { google_ads_id: "" };
function fakeBrowser() {
  const win = new EventTarget(), document = new EventTarget(), scripts = [], storage = new Map();
  document.title = "Online Quran College";
  document.head = { appendChild: script => scripts.push(script) };
  document.getElementById = id => scripts.find(script => script.id === id);
  document.createElement = () => ({});
  Object.assign(win, { document, location: new URL("https://college.test/contact?email=private@example.test#secret"), Event, localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) } });
  return { win, scripts, storage };
}
const leadEvent = detail => new CustomEvent("oqc:lead-saved", { detail });

test("analytics cannot activate without a real-shaped ID and GTM owns dual-ID mode", () => {
  assert.equal(analyticsConfig({ enabled: true }).enabled, false);
  assert.equal(analyticsConfig({ enabled: true, ga4_measurement_id: '<script>alert(1)</script>' }).enabled, false);
  assert.ok(analyticsSettingsError({ enabled: true }));
  assert.ok(analyticsSettingsError({ gtm_container_id: "GTM-bad<script>" }));
  assert.equal(analyticsConfig({ ...noExtras, enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: gtmId }).mode, "gtm");
});

test("analytics URLs strip query/fragment values and reject private or unsafe paths", () => {
  const origin = "https://college.test";
  assert.equal(publicAnalyticsUrl("/contact?email=private@example.test#note", origin), origin + "/contact");
  for (const path of ["/admin", "/auth/callback", "/api/leads", "/verify-certificate?number=private", "/private@example.test", "/person%40example.test", "https://outside.test/"]) assert.equal(publicAnalyticsUrl(path, origin), null);
});

test("Google loads only after consent and GA4 receives one page view per actual path transition", () => {
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, analyticsConfig({ ...noExtras, enabled: true, ga4_measurement_id: ga4Id }));
  adapter.pageView("/contact"); assert.equal(scripts.length, 0);
  adapter.setConsent(false); assert.equal(scripts.length, 0);
  adapter.setConsent(true); adapter.pageView(win.location.href); adapter.pageView("/contact?private=value");
  adapter.pageView("/courses");
  assert.equal(scripts.length, 1); assert.ok(scripts[0].src.includes("/gtag/js?"));
  const events = win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "event" && item[1] === "page_view");
  assert.equal(events.length, 2);
  assert.equal(events[0][2].page_location, "https://college.test/contact");
  assert.equal(events[1][2].page_referrer, "https://college.test/contact");
  assert.ok(!JSON.stringify(win.dataLayer).includes("private@example.test"));
  adapter.setConsent(false); assert.equal(adapter.pageView("/blog"), false); adapter.destroy();
});

test("GTM mode never loads direct GA4 and lead events contain only allowlisted fields", () => {
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, analyticsConfig({ ...noExtras, enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: gtmId }));
  const detail = { event: "generate_lead", form_type: "contact", market: "USA", email: "private@example.test", reference: "MSG-123" };
  win.dispatchEvent(leadEvent(detail));
  assert.equal(win.dataLayer.filter(item => item.event === "oqc_generate_lead").length, 0);
  adapter.setConsent(true); adapter.pageView("/contact"); win.dispatchEvent(leadEvent(detail));
  assert.equal(scripts.length, 1); assert.ok(scripts[0].src.includes("/gtm.js?"));
  assert.equal(win.dataLayer.filter(item => item.event === "oqc_generate_lead").length, 0);
  win.dispatchEvent(leadEvent({ ...detail, form_type: "trial" }));
  const leads = win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "event" && item[1] === "generate_lead");
  assert.deepEqual(leads, [
    ["event", "generate_lead", { form_type: "contact", market: "USA", send_to: ga4Id }],
    ["event", "generate_lead", { form_type: "free_trial", market: "USA", send_to: ga4Id }],
  ]);
  assert.ok(!JSON.stringify(win.dataLayer).includes("private@example.test"));
  const count = win.dataLayer.length; adapter.destroy(); win.dispatchEvent(leadEvent(detail)); assert.equal(win.dataLayer.length, count + 1);
});

test("analytics preference expires and a choice still applies when browser storage is blocked", () => {
  const { win, storage } = fakeBrowser();
  storage.set(ANALYTICS_CONSENT_KEY, JSON.stringify({ value: "granted", expires: Date.now() - 1 }));
  assert.equal(readAnalyticsConsent(win), null);
  saveAnalyticsConsent(win, "denied"); assert.equal(readAnalyticsConsent(win), "denied");
  win.localStorage.setItem = () => { throw Error("storage blocked"); };
  saveAnalyticsConsent(win, "granted"); assert.equal(readAnalyticsConsent(win), "granted");
});

test("cookieless mode uses direct GA4 with no device storage", () => {
  const gtmOnly = cookielessAnalyticsConfig(analyticsConfig({ ...noExtras, enabled: true, gtm_container_id: gtmId }));
  assert.equal(gtmOnly.enabled, true); assert.equal(gtmOnly.mode, "gtm");
  const config = cookielessAnalyticsConfig(analyticsConfig({ ...noExtras, enabled: true, ga4_measurement_id: ga4Id }));
  assert.equal(config.mode, "ga4");
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, config);
  adapter.setConsent(true); adapter.pageView("/courses");
  assert.equal(scripts.length, 1); assert.ok(scripts[0].src.includes("/gtag/js?id=" + ga4Id));
  const setup = win.dataLayer.map(item => Array.from(item)).find(item => item[0] === "config");
  assert.equal(setup[2].client_storage, "none");
  assert.equal(setup[2].allow_google_signals, false);
  // Owner decision (26 Oct 2026): reports must receive hits, so analytics
  // storage is granted while client_storage "none" keeps the device clean.
  const updates = win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "consent");
  assert.equal(updates.at(-1)[1], "update");
  assert.equal(updates.at(-1)[2].analytics_storage, "granted");
  for (const update of updates) {
    assert.equal(update[2].ad_storage, "denied");
    assert.equal(update[2].ad_user_data, "denied");
    assert.equal(update[2].ad_personalization, "denied");
  }
  adapter.destroy();
});

test("web vitals reach GA4 as named events with only the metric and public path", () => {
  const config = cookielessAnalyticsConfig(analyticsConfig({ ...noExtras, enabled: true, ga4_measurement_id: ga4Id }));
  const { win } = fakeBrowser();
  const adapter = createAnalyticsController(win, config);
  assert.equal(adapter.webVital({ name: "LCP", value: 1800, delta: 1800, id: "v1", rating: "good" }), false); // nothing before load
  adapter.setConsent(true);
  assert.equal(adapter.webVital({ name: "LCP", value: 1834.6, delta: 1834.6, id: "v1-lcp", rating: "good" }), true);
  assert.equal(adapter.webVital({ name: "CLS", value: 0.042, delta: 0.042, id: "v1-cls", rating: "good" }), true);
  assert.equal(adapter.webVital({ name: "Next.js-hydration", value: 20, id: "x" }), false);
  const events = win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "event" && ["LCP", "CLS"].includes(item[1]));
  assert.equal(events[0][2].value, 1835); assert.equal(events[1][2].value, 42);
  assert.equal(events[0][2].page_path, "/contact");
  assert.ok(!JSON.stringify(events).includes("private@example.test"));
  adapter.destroy();
});

test("with a GTM container set, GTM owns GA4: no direct gtag, same cookieless consent", () => {
  const config = cookielessAnalyticsConfig(analyticsConfig({ ...noExtras, enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: gtmId }));
  assert.equal(config.mode, "gtm");
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, config);
  adapter.setConsent(true);
  assert.deepEqual(scripts.map(s => s.src), ["https://www.googletagmanager.com/gtm.js?id=" + gtmId]);
  const consents = win.dataLayer.map(item => Array.from(item ?? [])).filter(item => item[0] === "consent");
    assert.equal(consents.at(-1)[2].analytics_storage, "granted"); assert.equal(consents.at(-1)[2].ad_storage, "denied");
  adapter.destroy();
});

// GA4 ignores client_storage "none", so its cookies are held in page memory only.
class FakeDocument { constructor() { this.stored = new Map(); } }
Object.defineProperty(FakeDocument.prototype, "cookie", {
  configurable: true,
  get() { return [...this.stored].map(([k, v]) => `${k}=${v}`).join("; "); },
  set(text) { const [pair] = String(text).split(";"); const at = pair.indexOf("="); const k = pair.slice(0, at).trim(); if (/max-age=0/i.test(text)) this.stored.delete(k); else this.stored.set(k, pair.slice(at + 1)); },
});

test("Google Analytics cookies never reach the device but GA can still read them in the page", () => {
  const doc = new FakeDocument();
  assert.equal(shieldAnalyticsCookies(doc), true);
  assert.equal(shieldAnalyticsCookies(doc), false, "installs once");
  doc.cookie = "_ga=GA1.1.123.456; path=/; domain=.college.test; max-age=63072000";
  doc.cookie = "_ga_TEST123=GS2.1.s1$o1; path=/";
  doc.cookie = "site_pref=1; path=/";
  assert.deepEqual([...doc.stored.keys()], ["site_pref"], "only non-Google cookies are stored");
  assert.match(doc.cookie, /_ga=GA1\.1\.123\.456/);
  assert.match(doc.cookie, /site_pref=1/);
  doc.cookie = "_ga=; Max-Age=0; path=/";
  assert.doesNotMatch(doc.cookie, /_ga=GA1/);
});

test("cookieless analytics sends a fresh page-level client id in both transports", () => {
  assert.match(pageClientId(() => 0.5, () => 1_700_000_000_000), /^\d+\.1700000000$/);
  for (const ids of [{ ga4_measurement_id: ga4Id }, { ga4_measurement_id: ga4Id, gtm_container_id: gtmId }]) {
    const { win } = fakeBrowser();
    const adapter = createAnalyticsController(win, cookielessAnalyticsConfig(analyticsConfig({ enabled: true, ...ids })));
    adapter.setConsent(true);
    const settings = win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "set" || item[0] === "config").map(item => item.at(-1));
    assert.ok(settings.some(s => s.client_storage === "none" && /^\d+\.\d+$/.test(s.client_id)), JSON.stringify(settings));
    adapter.destroy();
  }
});

test("only the production host reports to GA4", () => {
  assert.equal(isAnalyticsHost("www.onlinequrancollege.com"), true);
  assert.equal(isAnalyticsHost("WWW.OnlineQuranCollege.com"), true);
  for (const host of ["onlinequrancollege.com", "appcom-online-quran-college.vercel.app", "project-umber-three-93.vercel.app", "localhost", "", undefined]) {
    assert.equal(isAnalyticsHost(host), false, String(host));
  }
});

test("the analytics component does not start GA4 on preview or other hosts", () => {
  const src = readFileSync(new URL("../src/components/site/analytics.jsx", import.meta.url), "utf8");
  assert.match(src, /!isAnalyticsHost\(window\.location\.hostname\)\) return;/);
});

test("one container and the Google Ads tag load site-wide under denied ad consent; the second container is gone (4 Dec 2026)", () => {
  const config = cookielessAnalyticsConfig(analyticsConfig({ enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: gtmId, gtm_secondary_container_id: "GTM-52PTXDRF" }));
  assert.equal(config.gtm2Id, undefined, "a stored second container ID is ignored"); assert.equal(config.adsId, "AW-16564445897");
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, config);
  adapter.setConsent(true);
  assert.deepEqual(scripts.map(s => s.src), ["https://www.googletagmanager.com/gtm.js?id=" + gtmId], "one loader: no second container, no separate Ads gtag.js");
  assert.equal(win.dataLayer.filter(item => item.event === "gtm.js").length, 1);
  // The container's Google tag owns the Ads ID. A second `config` from the site made Google drop every
  // conversion fired after page load (website forms, phone clicks), so the site must not push one.
  const commands = win.dataLayer.map(item => Array.from(item ?? []));
  assert.deepEqual(commands.filter(item => item[0] === "config" || item[0] === "js"), [], "no second Ads tag set-up beside the container");
  assert.equal(commands.find(item => item[0] === "set" && item[1]?.client_storage)[1].allow_ad_personalization_signals, false);
  const consents = win.dataLayer.map(item => Array.from(item ?? [])).filter(item => item[0] === "consent");
  assert.equal(consents.at(-1)[2].ad_storage, "denied");
  assert.equal(win["ga-disable-G-Y7XQGEXTN4"], true, "the second GA4 stream attached to the Ads tag is switched off");
  assert.notEqual(win[`ga-disable-${ga4Id}`], true);
  adapter.destroy();
  for (const page of ["../public/usa-quran-classes/index.html", "../public/usa-quran-classes/thank-you/index.html", "../src/lib/analytics.js"]) {
    assert.doesNotMatch(readFileSync(new URL(page, import.meta.url), "utf8"), /gtmId2|gtm2Id|id=GTM-52PTXDRF/, page);
  }
});

test("the Ads ID can be changed or switched off from settings and is validated", () => {
  const off = analyticsConfig({ enabled: true, gtm_container_id: gtmId, google_ads_id: "" });
  assert.equal(off.adsId, "");
  assert.ok(analyticsSettingsError({ google_ads_id: "AW-1<script>" }));
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, cookielessAnalyticsConfig(off));
  adapter.setConsent(true, true);
  assert.equal(scripts.length, 1);
  assert.ok(!win.dataLayer.map(item => Array.from(item ?? [])).some(item => item[0] === "config"));
  adapter.destroy();
});

const sessionStore = () => { const m = new Map(); return { getItem: k => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
const commandsOf = win => win.dataLayer.map(item => Array.from(item ?? []));
// One browser page with the live set-up: GTM container, GA4 through it, Ads tag.
function leadPage({ analytics, advertising, store = sessionStore(), path = "/free-trial", settings = {} }) {
  const { win, scripts } = fakeBrowser(); win.location = new URL("https://college.test" + path); win.sessionStorage = store;
  const adapter = createAnalyticsController(win, cookielessAnalyticsConfig(analyticsConfig({ enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: gtmId, ...settings })));
  adapter.setConsent(analytics, advertising); adapter.pageView(win.location.href);
  return {
    win, scripts, adapter,
    ga4Leads: () => commandsOf(win).filter(i => i[0] === "event" && i[1] === "generate_lead").map(i => i[2]),
    adsEvents: () => win.dataLayer.filter(i => i.event === "oqc_lead_saved"),
    directConversions: () => commandsOf(win).filter(i => i[0] === "event" && i[1] === "conversion"),
  };
}
const saved = (form_type, lead_ref, extra = {}) => leadEvent({ event: "generate_lead", form_type, market: "UK", lead_ref, ...extra });

test("a saved lead is counted exactly once, in each product the visitor allowed", () => {
  for (const [analytics, advertising, ga4, ads] of [[true, true, 1, 1], [true, false, 1, 0], [false, true, 0, 1], [false, false, 0, 0]]) {
    for (const [form, ref, type] of [["trial", "TR-2026-00001", "free_trial"], ["contact", "MSG-2026-00001", "contact"]]) {
      const page = leadPage({ analytics, advertising });
      page.win.dispatchEvent(saved(form, ref, { email: "private@example.test" }));
      page.win.dispatchEvent(saved(form, ref));
      const label = `${form} analytics=${analytics} advertising=${advertising}`;
      assert.deepEqual(page.ga4Leads(), ga4 ? [{ form_type: type, market: "UK", send_to: ga4Id }] : [], label);
      assert.deepEqual(page.adsEvents(), ads ? [{ event: "oqc_lead_saved", form_type: type, market: "UK", lead_ref: ref }] : [], label);
      assert.equal(page.directConversions().length, 0, label);
      assert.ok(!JSON.stringify(page.win.dataLayer).includes("private@example.test"), label);
      page.adapter.destroy();
    }
  }
});

test("the same reference is not counted again after a reload of the tab", () => {
  const store = sessionStore();
  const first = leadPage({ analytics: true, advertising: true, store });
  first.win.dispatchEvent(saved("trial", "TR-2026-00002"));
  first.adapter.destroy();
  const second = leadPage({ analytics: true, advertising: true, store });
  second.win.dispatchEvent(saved("trial", "TR-2026-00002"));
  assert.equal(second.ga4Leads().length, 0); assert.equal(second.adsEvents().length, 0);
  second.win.dispatchEvent(saved("trial", "TR-2026-00003"));
  assert.equal(second.ga4Leads().length, 1); assert.equal(second.adsEvents().length, 1);
});

test("opening or reloading a thank-you page never records a conversion", () => {
  for (const path of ["/free-trial/thank-you?ref=TR-ABCD1234", "/free-trial/thank-you?ref=TR-FAKE0000", "/free-trial/thank-you", "/contact/thank-you?ref=MSG-ABCD1234", "/contact/thank-you"]) {
    const page = leadPage({ analytics: true, advertising: true, path });
    page.adapter.pageView(page.win.location.href);
    assert.equal(page.ga4Leads().length, 0, path); assert.equal(page.adsEvents().length, 0, path);
    assert.ok(!page.win.dataLayer.some(i => i.event === "thanku_generate_lead"), path);
    assert.equal(page.win.dataLayer.filter(i => i.event === "oqc_thank_you_view").length, 1, path);
    assert.ok(!JSON.stringify(page.win.dataLayer).includes("ref="), `${path}: the lead reference never reaches Google`);
    page.adapter.destroy();
  }
});

test("without a container the site sends the Ads conversion itself, only with a label; with a container it never does", () => {
  const label = { google_ads_conversion_label: "AbC_123-xyz" };
  assert.ok(analyticsSettingsError({ enabled: true, gtm_container_id: gtmId, google_ads_conversion_label: "bad<script>" }));
  const direct = leadPage({ analytics: false, advertising: true, settings: { gtm_container_id: "", ...label } });
  direct.win.dispatchEvent(saved("trial", "TR-2026-00004"));
  assert.deepEqual(direct.directConversions().map(c => c[2]), [{ send_to: "AW-16564445897/AbC_123-xyz" }]);
  assert.equal(direct.adsEvents().length, 0);
  const container = leadPage({ analytics: false, advertising: true, settings: label });
  container.win.dispatchEvent(saved("trial", "TR-2026-00005"));
  assert.equal(container.directConversions().length, 0, "the container owns Ads conversions: no second one");
  assert.equal(container.adsEvents().length, 1);
});

test("Google receives campaign parameters and click IDs, never any other address value", () => {
  assert.equal(campaignQuery("?utm_source=google&utm_medium=cpc&utm_campaign=Spring+UK&gclid=Abc_123-x&ref=TR-1&email=a%40b.test"), "?utm_source=google&utm_medium=cpc&utm_campaign=Spring+UK&gclid=Abc_123-x");
  assert.equal(campaignQuery("?utm_term=person%40example.test&gclid=%3Cscript%3E"), "");
  assert.equal(campaignQuery("?ref=TR-2026-00001&type=careers&market=AU"), "");
  assert.equal(googlePageLocation("/admin?gclid=x", "https://college.test"), null);
  const page = leadPage({ analytics: true, advertising: true, path: "/free-trial?gclid=CLICK123&utm_source=google&email=private@example.test" });
  const address = "https://college.test/free-trial?utm_source=google&gclid=CLICK123";
  page.adapter.pageView("/free-trial");
  const views = page.win.dataLayer.filter(i => i.event === "oqc_page_view");
  assert.equal(views.length, 1, "the route and the full address are the same page");
  assert.equal(views[0].page_location, address);
  assert.equal(page.win.dataLayer.find(i => i.event === "gtm.js").page_location, address);
  const settings = commandsOf(page.win).filter(i => i[0] === "set" && i[1]?.page_location);
  assert.deepEqual(settings.map(i => i[1].page_location), [address]);
  assert.ok(page.win.dataLayer.indexOf(page.win.dataLayer.find(i => i[0] === "set" && i[1]?.page_location)) < page.win.dataLayer.findIndex(i => i.event === "gtm.js"), "set before the container loads");
  assert.ok(!JSON.stringify(page.win.dataLayer).includes("private@example.test"));
  page.win.location = new URL("https://college.test/free-trial/thank-you?ref=TR-2026-00006");
  page.adapter.pageView("/free-trial/thank-you");
  const latest = commandsOf(page.win).filter(i => i[0] === "set" && i[1]?.page_location).at(-1)[1];
  assert.deepEqual(latest, { page_location: "https://college.test/free-trial/thank-you", page_referrer: "https://college.test/free-trial" });
  assert.ok(!JSON.stringify(page.win.dataLayer).includes("TR-2026-00006"));
});

test("job applications are not counted as leads", () => {
  const form = readFileSync(new URL("../src/components/site/contact-form.jsx", import.meta.url), "utf8");
  assert.match(form, /if \(!careerSubject\) announceLeadSaved\(/);
});

test("Google Consent Mode v2 mirrors independent opt-ins and withdrawal", () => {
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, analyticsConfig({
    enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: gtmId,
  }));
  const states = () => win.dataLayer.map(item => Array.from(item)).filter(item => item[0] === "consent");
  const denied = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
  assert.deepEqual(states()[0], ["consent", "default", denied]);
  adapter.setConsent(false, false);
  assert.equal(scripts.length, 0);
  assert.deepEqual(states().at(-1)[2], denied);
  adapter.setConsent(false, true);
  assert.deepEqual(states().at(-1)[2], { ...denied, ad_storage: "granted", ad_user_data: "granted" });
  assert.equal(adapter.pageView("/contact"), false);
  const count = scripts.length;
  adapter.setConsent(true, false);
  assert.deepEqual(states().at(-1)[2], { ...denied, analytics_storage: "granted" });
  assert.equal(scripts.length, count);
  adapter.setConsent(true, true);
  assert.deepEqual(states().at(-1)[2], { ...denied, analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted" });
  adapter.setConsent(false, false);
  assert.deepEqual(states().at(-1)[2], denied);
  assert.equal(adapter.pageView("/contact"), false);
});

test("Ads gtag.js loads only when no Tag Manager container carries the Ads tag (owner, 19 Nov 2026)", () => {
  const config = cookielessAnalyticsConfig(analyticsConfig({ enabled: true, ga4_measurement_id: ga4Id, gtm_container_id: "", google_ads_id: "AW-16564445897" }));
  assert.equal(config.mode, "ga4");
  const { win, scripts } = fakeBrowser();
  const adapter = createAnalyticsController(win, config);
  adapter.setConsent(true);
  assert.ok(scripts.some(s => s.src === "https://www.googletagmanager.com/gtag/js?id=AW-16564445897"), "GA4-only set-up still loads the Ads tag itself");
  const ads = win.dataLayer.map(item => Array.from(item ?? [])).find(item => item[0] === "config" && item[1] === "AW-16564445897");
  assert.equal(ads[2].allow_ad_personalization_signals, false, "without a container the site configures the Ads tag once");
  adapter.destroy();
  for (const page of ["../public/usa-quran-classes/index.html", "../public/usa-quran-classes/thank-you/index.html"]) {
    assert.doesNotMatch(readFileSync(new URL(page, import.meta.url), "utf8"), /gtag\/js\?id=' \+ c\.adsId/, page);
  }
});
