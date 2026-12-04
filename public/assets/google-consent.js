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

export function mountGooglePreferences(win, onChoice) {
  const doc = win.document;
  const wrapper = doc.createElement("aside");
  wrapper.setAttribute("aria-label", "Google privacy preferences");
  wrapper.style.cssText = "position:fixed;z-index:65;bottom:1rem;left:1rem;right:1rem;width:max-content;max-width:calc(100% - 2rem);font:14px/1.5 system-ui,sans-serif;color:#173426";
  wrapper.innerHTML = `
    <button type="button" data-open>Cookie settings</button>
    <form aria-label="Optional Google measurement" style="max-width:25rem;background:white;padding:1rem;border:1px solid #73937d;border-radius:.8rem;box-shadow:0 .25rem 1.25rem #0002" hidden>
      <strong>Privacy preferences</strong>
      <p>Choose whether we may use Google to measure website usage or advertising results. Advertising personalization is off.</p>
      <label style="display:block;margin:.5rem 0"><input type="checkbox" name="analytics"> Google Analytics</label>
      <label style="display:block;margin:.5rem 0"><input type="checkbox" name="advertising"> Google Ads measurement</label>
      <p><a href="/privacy-policy">Privacy policy</a></p>
      <div style="display:flex;flex-wrap:wrap;gap:.5rem">
        <button type="button" data-all>Accept all</button>
        <button type="button" data-reject>Reject optional</button>
        <button type="submit">Save choices</button>
      </div>
    </form>`;
  const form = wrapper.querySelector("form");
  const open = wrapper.querySelector("[data-open]");
  const analytics = form.elements.namedItem("analytics");
  const advertising = form.elements.namedItem("advertising");
  let choice = readGoogleChoice(win);
  for (const button of wrapper.querySelectorAll("button")) {
    button.style.cssText = "background:#fff;color:#0d4a1c;border:1px solid #0d4a1c;border-radius:.4rem;padding:.4rem .65rem;font:inherit;cursor:pointer";
  }
  function show(expanded, focus = false) {
    form.hidden = !expanded;
    open.hidden = expanded;
    analytics.checked = choice?.analytics === true;
    advertising.checked = choice?.advertising === true;
    if (focus) (expanded ? analytics : open).focus();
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
