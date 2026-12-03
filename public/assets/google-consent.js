export const GOOGLE_CONSENT_KEY = "oqc-google-consent-v2";
export const DENIED_GOOGLE_CHOICE = { analytics: false, advertising: false };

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
