import { campaignQuery, googleConsentSignals } from "../../public/assets/google-consent.js";

export const ANALYTICS_CONSENT_KEY = "oqc-analytics-consent-v1";
export const ANALYTICS_CONSENT_EVENT = "oqc:analytics-consent";
export const CONSENT_DENIED = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

// The Google Ads tag runs site-wide through the same opt-in loader as GTM-W7CMZS53; the CMS
// setting can override the ID (an explicit empty value turns it off). The second container
// GTM-52PTXDRF was removed on 4 Dec 2026 (owner approval): it only repeated the Ads tag and
// sent a duplicate GA4 stream, with unfiltered page addresses.
// The Ads tag's own Google settings also attach that second GA4 stream, so removing the container
// is not enough: Google's per-property opt-out switch keeps this site from sending to it.
export const BLOCKED_GA4_IDS = ["G-Y7XQGEXTN4"];
export const DEFAULT_GOOGLE_ADS_ID = "AW-16564445897";

export function analyticsConfig(value = {}) {
  value = value && typeof value === "object" ? value : {};
  const pick = (key, fallback) => (typeof value[key] === "string" ? value[key].trim() : fallback);
  const ads = pick("google_ads_id", DEFAULT_GOOGLE_ADS_ID);
  const label = pick("google_ads_conversion_label", "");
  const ga4 = typeof value.ga4_measurement_id === "string" ? value.ga4_measurement_id.trim() : "";
  const gtm = typeof value.gtm_container_id === "string" ? value.gtm_container_id.trim() : "";
  const ga4Id = /^G-[A-Z0-9]{6,20}$/.test(ga4) ? ga4 : "";
  const gtmId = /^GTM-[A-Z0-9]{5,12}$/.test(gtm) ? gtm : "";
  const adsId = /^AW-[0-9]{6,15}$/.test(ads) ? ads : "";
  const adsLabel = adsId && /^[A-Za-z0-9_-]{6,40}$/.test(label) ? label : "";
  return { enabled: value.enabled === true && Boolean(gtmId || ga4Id), mode: gtmId ? "gtm" : ga4Id ? "ga4" : "off", ga4Id, gtmId, adsId, adsLabel };
}

// When a GTM container is set it owns GA4 (the live container
// already holds the G- tag), so the direct gtag script is not loaded: loading
// both double-counts, and the standalone G- tag currently answers 404.
// Cookieless: Google analytics cookies live only in page memory (see shieldAnalyticsCookies).
export function cookielessAnalyticsConfig(config) {
  const ga4Id = config?.ga4Id || "", gtmId = config?.gtmId || "";
  const mode = gtmId ? "gtm" : ga4Id ? "ga4" : "off";
  return { ...config, enabled: Boolean(config?.enabled && mode !== "off"), mode, ga4Id, gtmId, adsId: config?.adsId || "", adsLabel: config?.adsLabel || "", cookieless: true };
}

export function analyticsSettingsError(value = {}) {
  const config = analyticsConfig(value);
  if (value.ga4_measurement_id && !config.ga4Id) return "Enter only a valid GA4 Measurement ID beginning G-, without script code.";
  if (value.gtm_container_id && !config.gtmId) return "Enter only a valid Google Tag Manager Container ID beginning GTM-, without script code.";
  if (value.google_ads_id && !config.adsId) return "Enter only a valid Google Ads ID beginning AW- followed by digits, without script code.";
  if (value.google_ads_conversion_label && !config.adsLabel) return "Enter only the conversion label (letters, digits, - or _) and set a valid Google Ads ID first, without script code.";
  if (value.enabled && !config.enabled) return "Add your actual GA4 or GTM ID before enabling analytics.";
  return "";
}

// Only the production site reports to GA4. Vercel preview and other project
// hosts load the same tag and otherwise mix test visits into the reports
// (GA4, 28 days to 3 Nov 2026: 15 of 323 sessions came from *.vercel.app hosts).
export const ANALYTICS_HOSTS = ["www.onlinequrancollege.com"];
export function isAnalyticsHost(hostname) {
  return ANALYTICS_HOSTS.includes(String(hostname || "").toLowerCase());
}

export function publicAnalyticsUrl(input, origin) {
  try {
    const url = new URL(input, origin);
    if (url.origin !== origin || !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/?)*$/.test(url.pathname) || /^\/(admin|auth|api|verify-certificate)(\/|$)/.test(url.pathname)) return null;
    return url.origin + url.pathname; // Never include query strings, form values or certificate numbers.
  } catch { return null; }
}

// The address Google receives: the public path plus campaign parameters only.
export function googlePageLocation(input, origin) {
  const base = publicAnalyticsUrl(input, origin);
  return base ? base + campaignQuery(new URL(input, origin).search) : null;
}

export function readAnalyticsConsent(win) {
  try {
    if (win.__oqcAnalyticsConsent) return win.__oqcAnalyticsConsent;
    const saved = JSON.parse(win.localStorage.getItem(ANALYTICS_CONSENT_KEY) || "null");
    return saved?.expires > Date.now() && ["granted", "denied"].includes(saved?.value) ? saved.value : null;
  } catch { return null; }
}

export function saveAnalyticsConsent(win, value) {
  if (!["granted", "denied"].includes(value)) return;
  win.__oqcAnalyticsConsent = value;
  try { win.localStorage.setItem(ANALYTICS_CONSENT_KEY, JSON.stringify({ value, expires: Date.now() + 180 * 86400000 })); } catch { /* Choice still works for this page when storage is blocked. */ }
  win.dispatchEvent(new win.Event(ANALYTICS_CONSENT_EVENT));
}

export function clearAnalyticsCookies(win) {
  try {
  const names = win.document.cookie.split(";").map(cookie => cookie.split("=")[0].trim()).filter(name => /^_ga(?:_|$)/.test(name));
  const domains = win.location.hostname.split(".").map((_, i, parts) => parts.slice(i).join(".")).filter(domain => domain.includes("."));
  for (const name of names) {
    win.document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    for (const domain of domains) win.document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax`;
  }
  } catch { /* Analytics remains denied even when the browser blocks cookie access. */ }
}

// GA4 ignores client_storage "none" (it still writes _ga cookies), and it sends
// nothing when it cannot read its own cookie back. So Google's analytics
// cookies are kept in page memory only: GA can read them while the page is
// open, nothing is written to the visitor's device, and each page load gets a
// fresh random client ID. Other cookies pass through untouched.
const GOOGLE_COOKIE = /^\s*(?:_ga|_gid|_gat)/;
export function shieldAnalyticsCookies(doc) {
  if (!doc || doc.__oqcCookieShield) return false;
  let proto = Object.getPrototypeOf(doc), native = null;
  while (proto && !native) { native = Object.getOwnPropertyDescriptor(proto, "cookie"); proto = Object.getPrototypeOf(proto); }
  if (!native?.get || !native?.set) return false;
  const jar = new Map();
  try {
    Object.defineProperty(doc, "cookie", {
      configurable: true,
      get() {
        const stored = native.get.call(doc);
        const memory = [...jar].map(([name, value]) => `${name}=${value}`).join("; ");
        return [stored, memory].filter(Boolean).join("; ");
      },
      set(value) {
        const text = String(value);
        if (!GOOGLE_COOKIE.test(text)) { native.set.call(doc, text); return; }
        const pair = text.split(";")[0], at = pair.indexOf("=");
        const name = pair.slice(0, at).trim();
        if (/max-age=0|expires=thu, 01 jan 1970/i.test(text)) jar.delete(name); else jar.set(name, pair.slice(at + 1));
      },
    });
    Object.defineProperty(doc, "__oqcCookieShield", { value: true });
    return true;
  } catch { return false; }
}

// Content grouping for GA4/GTM reports: one stable label per kind of page, no query strings.
export function pageTypeFor(pathname = "") {
  const path = String(pathname).replace(/\/+$/, "") || "/";
  if (/\/thank-you$/.test(path)) return "thank_you";
  if (path === "/") return "home";
  if (path === "/blog") return "blog_index";
  if (/^\/blog\/[^/]+$/.test(path)) return "blog_article";
  if (/^\/courses(\/|$)/.test(path)) return "course";
  if (/^\/locations(\/|$)/.test(path)) return "location";
  if (/^\/learn(\/|$)/.test(path)) return "learn";
  if (["/pricing", "/free-trial", "/contact", "/reviews", "/usa-quran-classes"].includes(path)) return path.slice(1);
  return "other";
}
export const SCROLL_MILESTONES = [25, 50, 75, 100];
export const BLOG_READ_MIN_SECONDS = 20;

export const LEAD_MARKETS = ["UK", "USA", "Canada", "Australia", "UAE", "Other"];
// The saved-lead reference (never a form value): the once-per-lead key and the Google Ads order ID.
function leadReference(value, formType) {
  const pattern = formType === "trial" ? /^TR-[A-Z0-9-]{4,32}$/ : /^MSG-[A-Z0-9-]{4,32}$/;
  return typeof value === "string" && pattern.test(value) && !value.endsWith("-RECEIVED") ? value : "";
}
const countedLeads = new Set();
function leadAlreadyCounted(win, ref) {
  const key = `lead_sent_${ref}`;
  try { if (win.sessionStorage.getItem(key)) return true; win.sessionStorage.setItem(key, "1"); return false; }
  catch { if (countedLeads.has(key)) return true; countedLeads.add(key); return false; } // Storage blocked: once per page session.
}

// Owner decision, 31 Dec 2026 (answered in chat, "Pehli interaction ya 5 sec"): on the website the container starts at
// the visitor's first tap, click, key or scroll, or 5 s after the page has loaded, whichever comes first; at once when
// the visitor leaves first. Started at idle (at most 2 s after load) it was 355 KB and ~400 ms of main-thread work
// inside the first seconds on a phone (PageSpeed mobile, 31 Dec 2026: Total Blocking Time 430 ms on /locations/united-states).
// A saved lead always follows a tap, so lead counting is not delayed. The static US pages keep whenIdle.
export const ENGAGED_START_MS = 5000;
const ENGAGE_EVENTS = ["pointerdown", "keydown", "touchstart", "scroll"];
export function whenEngaged(win, fn, wait = ENGAGED_START_MS) {
  const doc = win.document;
  // Without timers (not a browser) it runs now, as whenIdle does.
  if (typeof win.setTimeout !== "function") { fn(); return; }
  let done = false, timer = null;
  const onHide = () => { if (doc.visibilityState === "hidden") run(); };
  const start = () => { if (!done) timer = win.setTimeout(run, wait); };
  function run() {
    if (done) return;
    done = true;
    if (timer !== null && typeof win.clearTimeout === "function") win.clearTimeout(timer);
    for (const type of ENGAGE_EVENTS) win.removeEventListener(type, run);
    win.removeEventListener("pagehide", run);
    win.removeEventListener("load", start);
    doc.removeEventListener("visibilitychange", onHide);
    fn();
  }
  for (const type of ENGAGE_EVENTS) win.addEventListener(type, run, { passive: true });
  win.addEventListener("pagehide", run);
  doc.addEventListener("visibilitychange", onHide);
  if (doc.readyState === "complete") start(); else win.addEventListener("load", start, { once: true });
}

export function pageClientId(random = Math.random, now = Date.now) {
  return `${Math.floor(random() * 2147483647) + 1}.${Math.floor(now() / 1000)}`;
}

// Load one Google transport after an explicit measurement choice.
export function createAnalyticsController(win, config) {
  let consent = false, advertising = false, adsConversions = false, initialized = false, lastPage = "", previousPage = "", contextPage = "";
  const doc = win.document, origin = win.location.origin;
  try { const referrer = new URL(doc.referrer); previousPage = referrer.origin === origin ? publicAnalyticsUrl(referrer.href, origin) || "" : referrer.origin + "/"; } catch { /* Direct visit or unavailable referrer. */ }
  win.dataLayer = win.dataLayer || [];
  function command() { win.dataLayer.push(arguments); }
  const allowed = () => config.enabled && consent && Boolean(publicAnalyticsUrl(win.location.href, origin));
  const emit = (name, params) => {
    if (!allowed()) return false;
    if (config.mode === "gtm") win.dataLayer.push({ event: `oqc_${name}`, ...params });
    else command("event", name, { ...params, send_to: config.ga4Id });
    return true;
  };
  // Campaign parameters come from the address bar: route changes report only the path.
  const pageAddress = base => (publicAnalyticsUrl(win.location.href, origin) === base ? googlePageLocation(win.location.href, origin) : base);
  // Every hit from a page (events, saved leads, Ads tags) reports this filtered address instead of
  // the raw one, which can carry a lead reference.
  function setPageContext(base) {
    if (!(consent || advertising) || base === contextPage) return;
    contextPage = base;
    command("set", { page_location: pageAddress(base), page_referrer: previousPage });
  }
  for (const id of BLOCKED_GA4_IDS) win[`ga-disable-${id}`] = true;
  command("consent", "default", { ...CONSENT_DENIED });
  command("set", "ads_data_redaction", true);
  function setConsent(granted, adsGranted = false, conversions = false) {
    consent = granted === true;
    advertising = adsGranted === true;
    adsConversions = conversions === true;
    if (!consent) { lastPage = ""; contextPage = ""; }
    if (config.ga4Id) win[`ga-disable-${config.ga4Id}`] = !consent;
    command("consent", "update", { ...googleConsentSignals({ analytics: consent, advertising }) });
    if (!config.enabled || (!consent && !advertising) || initialized) return;
    const location = publicAnalyticsUrl(win.location.href, origin);
    if (!location) return;
    initialized = true;
    const cookieless = config.cookieless ? { client_storage: "none", client_id: pageClientId() } : {};
    if (config.cookieless) shieldAnalyticsCookies(doc);
    setPageContext(location);
    const address = pageAddress(location);
    if (config.mode === "gtm") {
      // The container's Google tag reads these before its config: keep it
      // cookieless with Google signals and ad personalisation off.
      if (config.cookieless) command("set", { ...cookieless, allow_google_signals: false, allow_ad_personalization_signals: false });
      win.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js", page_location: address });
    }
    else {
      command("js", new Date());
      command("config", config.ga4Id, { send_page_view: false, page_location: address, page_referrer: previousPage, allow_google_signals: false, allow_ad_personalization_signals: false, ...cookieless });
    }
    // The dataLayer already holds the consent, page and event commands; the script that reads them starts at the
    // first interaction or 5 s after load (whenEngaged above), so measuring every visitor does not slow the first seconds.
    const load = (id, src) => {
      if (doc.getElementById(id)) return;
      whenEngaged(win, () => {
        if (doc.getElementById(id)) return;
        const script = doc.createElement("script"); script.id = id; script.async = true; script.src = src;
        doc.head.appendChild(script);
      });
    };
    load("oqc-google-analytics", config.mode === "gtm" ? `https://www.googletagmanager.com/gtm.js?id=${config.gtmId}` : `https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}`);
    // With Tag Manager the container's Google tag owns the Ads ID: no loader, `js` or `config` from
    // the site. A second `config` made Google drop every conversion fired after page load (website
    // forms and phone clicks). Ad personalisation stays off through consent and the `set` above.
    if (config.adsId && config.mode !== "gtm") {
      command("js", new Date());
      command("config", config.adsId, { allow_ad_personalization_signals: false });
      load("oqc-google-ads", `https://www.googletagmanager.com/gtag/js?id=${config.adsId}`);
    }
  }
  function pageView(path) {
    const base = publicAnalyticsUrl(path, origin);
    if (!config.enabled || !base || !publicAnalyticsUrl(win.location.href, origin)) return false;
    setPageContext(base);
    if (!consent || base === lastPage) return false;
    const pathname = new URL(base).pathname;
    const sent = emit("page_view", { page_location: pageAddress(base), page_path: pathname, page_title: doc.title, page_referrer: previousPage, page_type: pageTypeFor(pathname) });
    if (sent) { lastPage = base; previousPage = base; resetEngagement(); }
    // Confirmation pages: one named event per page view. It is not a lead signal: opening or
    // reloading a thank-you page never records a conversion.
    const thanks = sent && /^\/(contact|free-trial|usa-quran-classes)\/thank-you\/?$/.exec(pathname);
    if (thanks) emit("thank_you_view", { form_type: thanks[1] === "contact" ? "contact" : "trial", page_path: pathname });
    return sent;
  }
  // The only lead signal: dispatched after the database confirms a saved enquiry, counted once per reference.
  function leadSaved(detail) {
    const { form_type, market } = detail || {};
    if (detail?.event !== "generate_lead" || !["trial", "contact"].includes(form_type) || !LEAD_MARKETS.includes(market)) return;
    if (!config.enabled || !(consent || advertising) || !publicAnalyticsUrl(win.location.href, origin)) return;
    const reference = leadReference(detail.lead_ref, form_type);
    if (reference && leadAlreadyCounted(win, reference)) return;
    const type = form_type === "trial" ? "free_trial" : "contact";
    const destination = config.ga4Id || (config.gtmId === "GTM-W7CMZS53" ? "G-57TGPTDNT4" : "");
    // GA4: the existing Google tag consumes this command in either mode. Do not also add a GTM GA4 event tag for it.
    if (destination && consent) command("event", "generate_lead", { form_type: type, market, send_to: destination });
    if (!advertising && !adsConversions) return;
    // Google Ads: with Tag Manager the container's conversion tags listen to this one event (lead_ref is
    // their order ID). Without a container the site sends the conversion itself once a label is set.
    if (config.mode === "gtm") win.dataLayer.push({ event: "oqc_lead_saved", form_type: type, market, lead_ref: reference || undefined });
    else if (config.adsId && config.adsLabel) command("event", "conversion", { send_to: `${config.adsId}/${config.adsLabel}` });
  }
  const onLead = event => leadSaved(event.detail);
  const pagePath = () => {
    const location = publicAnalyticsUrl(win.location.href, origin);
    return location ? new URL(location).pathname : "";
  };
  const onClick = event => {
    const anchor = event.target?.closest?.("a[href]");
    const href = anchor?.getAttribute("href") || "";
    const channel = href.startsWith("tel:") ? "phone" : href.startsWith("mailto:") ? "email" : /^https:\/\/(?:wa\.me|api\.whatsapp\.com)\//.test(href) ? "whatsapp" : null;
    if (channel) emit("contact_click", { contact_channel: channel });
    const path = href.split(/[?#]/, 1)[0];
    const placement = anchor?.getAttribute?.("data-oqc-cta") || "";
    if (path === "/free-trial" || path === "/usa-quran-classes") {
      emit("trial_cta_click", {
        cta_placement: /^[a-z0-9_-]{1,48}$/i.test(placement) ? placement : "internal_link",
        destination: path === "/usa-quran-classes" ? "usa_landing_page" : "free_trial",
        page_path: pagePath(),
      });
    }
  };
  // Engagement: scroll depth milestones (once each per page view) and a "blog_read" when an article
  // is scrolled to 75% after at least 20 seconds. Only the public path, type and milestone are sent.
  let depthSeen = new Set(), pageShownAt = Date.now(), blogReadSent = false, scrollFrame = false, readTimer = null;
  function resetEngagement() { depthSeen = new Set(); pageShownAt = Date.now(); blogReadSent = false; clearTimeout(readTimer); readTimer = null; }
  function scrollPercent() {
    const root = doc.documentElement, height = win.innerHeight || 0;
    const total = Math.max(root?.scrollHeight || 0, doc.body?.scrollHeight || 0);
    if (!height || !total) return 0;
    if (total <= height * 1.15) return 0; // Nothing meaningful to scroll on a short page.
    return Math.min(100, Math.round(((win.scrollY || 0) + height) / total * 100));
  }
  function checkScroll() {
    scrollFrame = false;
    if (!allowed()) return;
    const percent = scrollPercent(), path = pagePath(), type = pageTypeFor(path);
    for (const mark of SCROLL_MILESTONES) {
      if (percent < mark || depthSeen.has(mark)) continue;
      depthSeen.add(mark);
      emit("scroll_depth", { percent_scrolled: mark, page_path: path, page_type: type, non_interaction: true });
    }
    if (type === "blog_article" && !blogReadSent && depthSeen.has(75)) {
      const wait = BLOG_READ_MIN_SECONDS * 1000 - (Date.now() - pageShownAt);
      if (wait <= 0) {
        blogReadSent = true;
        emit("blog_read", { page_path: path, article_slug: path.split("/").pop() });
      } else if (!readTimer) {
        // A reader who stops at the end of the article scrolls no more: check again when the 20 seconds are up.
        readTimer = setTimeout(() => { readTimer = null; checkScroll(); }, wait + 50);
      }
    }
  }
  const onScroll = () => { if (scrollFrame) return; scrollFrame = true; (win.requestAnimationFrame ? win.requestAnimationFrame.bind(win) : fn => setTimeout(fn, 100))(checkScroll); };
  const onOutbound = event => {
    const href = event.target?.closest?.("a[href]")?.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;
    try {
      const url = new URL(href);
      if (url.origin === origin || /^(?:wa\.me|api\.whatsapp\.com)$/.test(url.hostname)) return; // WhatsApp is already contact_click.
      emit("outbound_click", { link_domain: url.hostname, page_path: pagePath() });
    } catch { /* Malformed link: nothing to report. */ }
  };
  let trialFormStarted = false, trialFormAttempted = false;
  const onFormFocus = event => {
    if (trialFormStarted || !event.target?.closest?.('form[aria-label="Book a free trial"]')) return;
    trialFormStarted = true;
    emit("trial_form_start", { page_path: pagePath() });
  };
  const onFormSubmit = event => {
    if (trialFormAttempted || !event.target?.matches?.('form[aria-label="Book a free trial"]')) return;
    trialFormAttempted = true;
    emit("trial_form_submit_attempt", { page_path: pagePath() });
  };
  win.addEventListener("oqc:lead-saved", onLead);
  doc.addEventListener("click", onClick);
  doc.addEventListener("focusin", onFormFocus);
  doc.addEventListener("submit", onFormSubmit);
  doc.addEventListener("click", onOutbound);
  win.addEventListener("scroll", onScroll, { passive: true });
  // Core Web Vitals from real visits (Next.js useReportWebVitals). Only the
  // metric itself and the public page path are sent.
  const VITALS = new Set(["LCP", "INP", "CLS", "FCP", "TTFB"]);
  function webVital(metric) {
    if (!metric || !VITALS.has(metric.name) || !Number.isFinite(metric.value)) return false;
    const location = publicAnalyticsUrl(win.location.href, origin);
    if (!location) return false;
    return emit(metric.name, {
      value: Math.round(metric.name === "CLS" ? metric.value * 1000 : metric.value),
      metric_value: metric.value,
      metric_delta: metric.delta,
      metric_id: String(metric.id || "").slice(0, 60),
      metric_rating: ["good", "needs-improvement", "poor"].includes(metric.rating) ? metric.rating : undefined,
      page_path: new URL(location).pathname,
      non_interaction: true,
    });
  }
  return {
    setConsent, pageView, webVital, leadSaved,
    destroy() {
      win.removeEventListener("oqc:lead-saved", onLead);
      doc.removeEventListener("click", onClick);
      doc.removeEventListener("focusin", onFormFocus);
      doc.removeEventListener("submit", onFormSubmit);
      doc.removeEventListener("click", onOutbound);
      win.removeEventListener("scroll", onScroll);
      clearTimeout(readTimer);
      setConsent(false);
    },
  };
}
