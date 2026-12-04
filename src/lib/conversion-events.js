// First-party success signal: no personal form values, only the form type, a broad market and
// the saved lead's reference (the once-per-lead key). The optional adapters consume it only
// when configured and the visitor has allowed measurement.
const announcedReferences = new Set();

export function announceLeadSaved({ formType, country, reference, honeypot = "" } = {}) {
  if (typeof window === "undefined" || !["trial", "contact"].includes(formType) || honeypot) return false;
  const prefix = formType === "trial" ? "TR-" : "MSG-";
  if (typeof reference !== "string" || !reference.startsWith(prefix) || reference === `${prefix}RECEIVED`) return false;
  if (announcedReferences.has(reference)) return false;
  const marketByCountry = {
    "United Kingdom": "UK",
    "United States": "USA",
    Canada: "Canada",
    Australia: "Australia",
    "United Arab Emirates": "UAE",
  };
  const market = marketByCountry[country] || "Other";
  try {
    announcedReferences.add(reference);
    window.dispatchEvent(new CustomEvent("oqc:lead-saved", { detail: { event: "generate_lead", form_type: formType, market, lead_ref: reference } }));
    return true;
  } catch { announcedReferences.delete(reference); return false; } // Optional instrumentation must never interrupt a saved enquiry.
}
