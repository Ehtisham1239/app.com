export const ANALYTICS_CONSENT_KEY = "oqc-analytics-consent-v1";
export const ANALYTICS_CONSENT_EVENT = "oqc:analytics-consent";
export const CONSENT_DENIED = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

// Owner request, 18 Nov 2026 (written, in chat): a second Tag Manager container and the
// Google Ads tag run site-wide, including the contact and free-trial thank-you pages and
// the USA trial pages. They load through the same cookieless, consent-denied loader as
// GTM-W7CMZS53; the CMS setting can override either ID (an explicit empty value turns it off).
export const DEFAULT_SECONDARY_GTM_ID = "GTM-52PTXDRF";
export const DEFAULT_GOOGLE_ADS_ID = "AW-16564445897";

export function analyticsConfig(value = {}) {
  value = value && typeof value === "object" ? value : {};
  const pick = (key, fallback) => (typeof value[key] === "string" ? value[key].trim() : fallback);
  const gtm2 = pick("gtm_secondary_container_id", DEFAULT_SECONDARY_GTM_ID);
  const ads = pick("google_ads_id", DEFAULT_GOOGLE_ADS_ID);
  const label = pick("google_ads_conversion_label", "");
  const ga4 = typeof value.ga4_measurement_id === "string" ? value.ga4_measurement_id.trim() : "";
  const gtm = typeof value.gtm_container_id === "string" ? value.gtm_container_id.trim() : "";
  const ga4Id = /^G-[A-Z0-9]{6,20}$/.test(ga4) ? ga4 : "";
  const gtmId = /^GTM-[A-Z0-9]{5,12}$/.test(gtm) ? gtm : "";
  const gtm2Id = /^GTM-[A-Z0-9]{5,12}$/.test(gtm2) && gtm2 !== gtmId ? gtm2 : "";
  const adsId = /^AW-[0-9]{6,15}$/.test(ads) ? ads : "";
  const adsLabel = adsId && /^[A-Za-z0-9_-]{6,40}$/.test(label) ? label : "";
  return { enabled: value.enabled === true && Boolean(gtmId || ga4Id), mode: gtmId ? "gtm" : ga4Id ? "ga4" : "off", ga4Id, gtmId, gtm2Id, adsId, adsLabel };
}

// Site-wide mode since 26 Oct 2026: no consent banner, analytics granted, all ad
// signals denied. When a GTM container is set it owns GA4 (the live container
// already holds the G- tag), so the direct gtag script is not loaded: loading
// both double-counts, and the standalone G- tag currently answers 404.
// Cookieless: Google analytics cookies live only in page memory (see shieldAnalyticsCookies).
export function cookielessAnalyticsConfig(config) {
  const ga4Id = config?.ga4Id || "", gtmId = config?.gtmId || "";
  const mode = gtmId ? "gtm" : ga4Id ? "ga4" : "off";
  return { ...config, enabled: Boolean(config?.enabled && mode !== "off"), mode, ga4Id, gtmId, gtm2Id: config?.gtm2Id || "", adsId: config?.adsId || "", adsLabel: config?.adsLabel || "", cookieless: true };
}

export function analyticsSettingsError(value = {}) {
  const config = analyticsConfig(value);
  if (value.ga4_measurement_id && !config.ga4Id) return "Enter only a valid GA4 Measurement ID beginning G-, without script code.";
  if (value.gtm_container_id && !config.gtmId) return "Enter only a valid Google Tag Manager Container ID beginning GTM-, without script code.";
  if (value.gtm_secondary_container_id && !config.gtm2Id) return "Enter only a valid second Tag Manager Container ID beginning GTM- (different from the main one), without script code.";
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
const GOOGLE_COOKIE = /^\s*(?:_ga|_gid|_gat|_gcl)/;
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

const countedLeads = new Set();
function leadAlreadyCounted(win, ref) {
  const key = `lead_sent_${ref}`;
  try { if (win.sessionStorage.getItem(key)) return true; win.sessionStorage.setItem(key, "1"); return false; }
  catch { if (countedLeads.has(key)) return true; countedLeads.add(key); return false; } // Storage blocked: once per page session.
}

export function pageClientId(random = Math.random, now = Date.now) {
  return `${Math.floor(random() * 2147483647) + 1}.${Math.floor(now() / 1000)}`;
}

// One transport per page. Banner mode: do not load Google before opt-in.
// Cookieless mode (owner decision, 26 Oct 2026 — keep): GA4 loads straight away
// with client_storage "none", so no cookie or identifier is written, and
// analytics_storage is granted so page views and leads appear in GA4 reports.
// With analytics_storage "denied" Google keeps hits only for modelling and the
// reports stay almost empty. Ad storage, ad data and personalisation stay denied.
export function createAnalyticsController(win, config) {
  let consent = false, initialized = false, lastPage = "", previousPage = "";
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
  command("consent", "default", { ...CONSENT_DENIED });
  function setConsent(granted) {
    consent = granted === true;
    if (config.ga4Id) win[`ga-disable-${config.ga4Id}`] = !consent;
    command("consent", "update", { ...CONSENT_DENIED, analytics_storage: consent ? "granted" : "denied" });
    if (!allowed() || initialized) return;
    initialized = true;
    const location = publicAnalyticsUrl(win.location.href, origin);
    const cookieless = config.cookieless ? { client_storage: "none", client_id: pageClientId() } : {};
    if (config.cookieless) shieldAnalyticsCookies(doc);
    if (config.mode === "gtm") {
      // The container's Google tag reads these before its config: keep it
      // cookieless with Google signals and ad personalisation off.
      if (config.cookieless) command("set", { ...cookieless, allow_google_signals: false, allow_ad_personalization_signals: false });
      // Ads click IDs travel in the page URL between pages instead of a cookie, so a landing page
      // can still be tied to its thank-you page while ad storage stays denied (nothing is stored).
      if (config.adsId) command("set", "url_passthrough", true);
      win.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js", page_location: location });
    }
    else {
      command("js", new Date());
      command("config", config.ga4Id, { send_page_view: false, page_location: location, page_referrer: previousPage, allow_google_signals: false, allow_ad_personalization_signals: false, ...cookieless });
    }
    const load = (id, src) => {
      if (doc.getElementById(id)) return;
      const script = doc.createElement("script"); script.id = id; script.async = true; script.src = src;
      doc.head.appendChild(script);
    };
    load("oqc-google-analytics", config.mode === "gtm" ? `https://www.googletagmanager.com/gtm.js?id=${config.gtmId}` : `https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}`);
    // One gtm.js event above serves every container: each one replays the dataLayer on load,
    // so a second loader never pushes a second page-load event.
    if (config.mode === "gtm" && config.gtm2Id) load("oqc-google-tag-manager-2", `https://www.googletagmanager.com/gtm.js?id=${config.gtm2Id}`);
    if (config.adsId) {
      // Google Ads tag. Ad storage, ad data and personalisation stay denied (owner decision,
      // 26 Oct 2026), so it sends cookieless pings only and sets no advertising cookie.
      command("js", new Date());
      command("config", config.adsId, { allow_ad_personalization_signals: false, ...cookieless });
      // With Tag Manager both containers already carry this Ads tag, so a separate gtag.js only
      // loaded it a third time (155 KB, ~250 ms of mobile script). Owner approved removal, 19 Nov 2026.
      if (config.mode !== "gtm") load("oqc-google-ads", `https://www.googletagmanager.com/gtag/js?id=${config.adsId}`);
    }
  }
  function pageView(path) {
    const location = publicAnalyticsUrl(path, origin);
    if (!allowed() || !location || location === lastPage) return false;
    const sent = emit("page_view", { page_location: location, page_path: new URL(location).pathname, page_title: doc.title, page_referrer: previousPage, page_type: pageTypeFor(new URL(location).pathname) });
    if (sent) { lastPage = location; previousPage = location; resetEngagement(); }
    // Confirmation pages: one named event per page view so GTM triggers do not have to match URLs.
    const thanks = sent && /^\/(contact|free-trial|usa-quran-classes)\/thank-you\/?$/.exec(new URL(location).pathname);
    if (thanks) emit("thank_you_view", { form_type: thanks[1] === "contact" ? "contact" : "trial", page_path: new URL(location).pathname });
    // The Tag Manager container counts a lead (GA4 generate_lead and the Google Ads conversion) when it sees
    // `thanku_generate_lead`. It pushes that itself on /contact/thank-you only, so the free-trial thank-you page
    // sends the same event here, once per lead reference (same sessionStorage key, so the two never double up).
    if (sent && new URL(location).pathname.replace(/\/$/, "") === "/free-trial/thank-you") {
      const ref = new URL(win.location.href).searchParams.get("ref") || "";
      if (/^TR-[A-Z0-9-]{4,32}$/.test(ref) && ref !== "TR-RECEIVED" && !leadAlreadyCounted(win, ref)) win.dataLayer.push({ event: "thanku_generate_lead", lead_ref: ref });
    }
    return sent;
  }
  function leadSaved(detail) {
    const { form_type, market } = detail || {};
    if (detail?.event !== "generate_lead" || !["trial", "contact"].includes(form_type) || !["UK", "USA", "Canada", "Australia", "UAE", "Other"].includes(market)) return;
    const destination = config.ga4Id || (config.gtmId === "GTM-W7CMZS53" ? "G-57TGPTDNT4" : "");
    if (!allowed()) return;
    // The existing Google tag consumes this command in either mode. Do not also trigger a GTM GA4 event tag.
    if (destination) command("event", "generate_lead", { form_type: form_type === "trial" ? "free_trial" : "contact", market, send_to: destination });
    // Google Ads conversion: only once the owner supplies the label. Fired from the saved-lead signal, never from a page view, so reloads do not count twice.
    if (config.adsId && config.adsLabel) command("event", "conversion", { send_to: `${config.adsId}/${config.adsLabel}` });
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
