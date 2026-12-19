export const GOOGLE_CONSENT_KEY = "oqc-google-consent-v2";
export const DENIED_GOOGLE_CHOICE = { analytics: false, advertising: false };

// Campaign labels and Google ad click IDs are the only query values Google may receive:
// they are what GA4 and Google Ads attribute a visit with. Lead references, form values
// and everything else in an address stay on the site.
export const CAMPAIGN_PARAMETERS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id", "gclid", "gbraid", "wbraid", "dclid"];

export function campaignQuery(search) {
  const kept = new URLSearchParams();
  try {
    const params = new URLSearchParams(search);
    for (const key of CAMPAIGN_PARAMETERS) {
      const value = params.get(key);
      if (value && /^[A-Za-z0-9 ._~|:+-]{1,512}$/.test(value)) kept.set(key, value);
    }
  } catch { return ""; }
  const text = kept.toString();
  return text ? `?${text}` : "";
}

export function googleConsentSignals(choice = DENIED_GOOGLE_CHOICE) {
  const advertising = choice.advertising === true ? "granted" : "denied";
  return {
    analytics_storage: choice.analytics === true ? "granted" : "denied",
    ad_storage: advertising,
    ad_user_data: advertising,
    ad_personalization: "denied",
  };
}

export function readGoogleChoice(win) {
  try {
    const saved = JSON.parse(win.localStorage.getItem(GOOGLE_CONSENT_KEY) || "null");
    if (saved?.expires > Date.now() && typeof saved.analytics === "boolean" && typeof saved.advertising === "boolean") {
      return { analytics: saved.analytics, advertising: saved.advertising };
    }
  } catch { /* Browsing can continue with optional consent denied. */ }
  return null;
}

export function saveGoogleChoice(win, choice) {
  try {
    win.localStorage.setItem(GOOGLE_CONSENT_KEY, JSON.stringify({ ...choice, expires: Date.now() + 180 * 86400000 }));
  } catch { /* The choice still applies to the open document. */ }
}

function deleteAdvertisingCookies(win) {
  const doc = win.document;
  try {
    const names = doc.cookie.split(";").map(cookie => cookie.split("=")[0].trim()).filter(name => name.startsWith("_gcl"));
    const domains = win.location.hostname.split(".").map((_, index, parts) => parts.slice(index).join(".")).filter(domain => domain.includes("."));
    for (const name of names) {
      doc.cookie = `${name}=; Max-Age=0; Path=/`;
      for (const domain of domains) doc.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}`;
    }
  } catch { /* Consent still applies when the browser blocks cookie access. */ }
}

// Owner decision (7 Dec 2026, answered in chat: "Cookieless GA4, banner nahi"): no Google preference
// control. Google Analytics measures every visitor cookielessly (the cookie shield keeps _ga* in page
// memory only); Google Ads storage, user data and personalization stay denied. Set this to false to bring
// back the opt-in control of the 30 Nov 2026 decision.
export const COOKIELESS_GOOGLE_ANALYTICS = true;
// `conversions` only lets the saved-lead event reach the container's Google Ads conversion tags; with ad storage
// denied those tags send cookieless conversion pings and write nothing to the device.
export const COOKIELESS_GOOGLE_CHOICE = { analytics: true, advertising: false, conversions: true };

// Runs fn once the page has loaded and the browser is idle (at most 2 s later), so measurement never
// competes with first paint; at once when the visitor leaves first. Without idle scheduling it runs now.
export function whenIdle(win, fn) {
  const doc = win.document;
  const later = typeof win.requestIdleCallback === "function"
    ? run => win.requestIdleCallback(run, { timeout: 2000 })
    : typeof win.setTimeout === "function" ? run => win.setTimeout(run, 200) : null;
  if (!later) { fn(); return; }
  let done = false;
  const onHide = () => { if (doc.visibilityState === "hidden") run(); };
  function run() {
    if (done) return;
    done = true;
    win.removeEventListener("pagehide", run);
    doc.removeEventListener("visibilitychange", onHide);
    fn();
  }
  win.addEventListener("pagehide", run);
  doc.addEventListener("visibilitychange", onHide);
  if (doc.readyState === "complete") later(run); else win.addEventListener("load", () => later(run), { once: true });
}

export function mountGooglePreferences(win, onChoice) {
  if (COOKIELESS_GOOGLE_ANALYTICS) {
    onChoice({ ...COOKIELESS_GOOGLE_CHOICE });
    return () => {};
  }
  const doc = win.document;
  const wrapper = doc.createElement("aside");
  wrapper.setAttribute("aria-label", "Google privacy preferences");
  // Kept short and above any bottom action bar (--oqc-consent-bottom) so the first visit
  // never covers "Register for free" on a phone (3 Dec 2026).
  wrapper.style.cssText = "position:fixed;z-index:65;bottom:var(--oqc-consent-bottom,.5rem);left:.5rem;right:.5rem;width:max-content;max-width:calc(100% - 1rem);font:13px/1.35 system-ui,sans-serif;color:#173426";
  wrapper.innerHTML = `
    <button type="button" data-open>Cookie settings</button>
    <form aria-label="Optional Google measurement" style="box-sizing:border-box;max-width:25rem;max-height:70vh;overflow:auto;background:white;padding:.55rem .65rem;border:1px solid #73937d;border-radius:.8rem;box-shadow:0 .25rem 1.25rem #0002" hidden>
      <p style="margin:0 0 .45rem"><strong>Privacy:</strong> May we use Google to measure visits and ads? Ad personalization stays off. <a href="/privacy-policy" style="text-decoration:underline">Privacy policy</a></p>
      <div data-options hidden>
        <label style="display:block;padding:.3rem 0"><input type="checkbox" name="analytics"> Google Analytics</label>
        <label style="display:block;padding:.3rem 0"><input type="checkbox" name="advertising"> Google Ads measurement</label>
        <button type="submit" style="margin:.2rem 0 .45rem">Save choices</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:.4rem">
        <button type="button" data-all>Accept all</button>
        <button type="button" data-reject>Reject optional</button>
        <button type="button" data-customize aria-expanded="false">Choose</button>
      </div>
    </form>`;
  const form = wrapper.querySelector("form");
  const open = wrapper.querySelector("[data-open]");
  const analytics = form.elements.namedItem("analytics");
  const advertising = form.elements.namedItem("advertising");
  const options = wrapper.querySelector("[data-options]");
  const customize = wrapper.querySelector("[data-customize]");
  let choice = readGoogleChoice(win);
  for (const button of wrapper.querySelectorAll("button")) {
    button.style.cssText = "background:#fff;color:#0d4a1c;border:1px solid #0d4a1c;border-radius:.4rem;padding:.4rem .65rem;min-height:2.25rem;font:inherit;cursor:pointer";
  }
  function showOptions(visible) {
    options.hidden = !visible;
    customize.hidden = visible;
    customize.setAttribute("aria-expanded", String(visible));
  }
  function show(expanded, focus = false) {
    form.hidden = !expanded;
    // A first visit gets the short question; a saved choice reopens with its checkboxes.
    showOptions(Boolean(expanded && choice));
    open.hidden = expanded;
    analytics.checked = choice?.analytics === true;
    advertising.checked = choice?.advertising === true;
    if (focus) (!expanded ? open : choice ? analytics : customize).focus();
  }
  const apply = next => {
    onChoice(next);
    if (!next.advertising) deleteAdvertisingCookies(win);
  };
  function choose(next) {
    choice = next;
    saveGoogleChoice(win, choice);
    apply(choice);
    show(false, true);
  }
  open.addEventListener("click", () => show(true, true));
  customize.addEventListener("click", () => { showOptions(true); analytics.focus(); });
  wrapper.querySelector("[data-all]").addEventListener("click", () => choose({ analytics: true, advertising: true }));
  wrapper.querySelector("[data-reject]").addEventListener("click", () => choose({ ...DENIED_GOOGLE_CHOICE }));
  form.addEventListener("submit", event => {
    event.preventDefault();
    choose({ analytics: analytics.checked, advertising: advertising.checked });
  });
  form.addEventListener("keydown", event => {
    if (event.key === "Escape" && choice) show(false, true);
  });
  const sync = event => {
    if (event.key !== GOOGLE_CONSENT_KEY && event.key !== null) return;
    choice = readGoogleChoice(win);
    apply(choice || DENIED_GOOGLE_CHOICE);
    show(!choice);
  };
  win.addEventListener("storage", sync);
  doc.body.append(wrapper);
  show(!choice);
  apply(choice || DENIED_GOOGLE_CHOICE);
  return () => {
    win.removeEventListener("storage", sync);
    wrapper.remove();
  };
}
