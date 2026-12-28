import { whatsappLink } from "./format.js";

// Admissions numbers that answer on WhatsApp (top bar since 20 Nov 2026). Families in the US and Australia
// reach their own team; everyone else, Canada included, reaches the general admissions number.
export const UK_ADMISSIONS = { display: "+44 7864 710821", phone: "+447864710821" };
export const US_ADMISSIONS = { display: "+1 (786) 964-5678", phone: "+17869645678" };
export const AU_ADMISSIONS = { display: "+61 480 810 761", phone: "+61480810761" };

// Prefilled message the visitor sends when they tap a WhatsApp number (owner request, 21 Nov 2026).
// It carries no name or request ID: the visitor adds their own details after it opens.
export const TRIAL_WHATSAPP_MESSAGE =
  "Assalamu alaikum, I would like to start a 3-day free trial at Online Quran College today. Please let me know which time today is available in my time zone, and help me arrange a teacher and the class link. JazakAllah khair.";

/** @param {string} [countrySlug] slug of a location page, e.g. "united-states" */
export function admissionsForCountry(countrySlug) {
  if (countrySlug === "united-states") return US_ADMISSIONS;
  if (countrySlug === "australia") return AU_ADMISSIONS;
  return UK_ADMISSIONS;
}

// US time zones only: Canadian zones also start with "America/" and go to the general number.
const US_ZONE = /^(?:America\/(?:New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Yakutat|Metlakatla|Adak|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+)|Pacific\/Honolulu)$/;

/** @param {string} [timeZone] IANA zone from the browser */
export function admissionsForTimeZone(timeZone = "") {
  if (US_ZONE.test(timeZone)) return US_ADMISSIONS;
  if (/^Australia\//.test(timeZone)) return AU_ADMISSIONS;
  return UK_ADMISSIONS;
}

/** "new-york" -> "New York" */
export const placeName = (slug = "") => slug.split("-").map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word)).join(" ");

/** WhatsApp link with the trial message, naming the place when the visitor is on a location page. */
export function trialWhatsAppHref(contact, place) {
  return whatsappLink(contact.phone, place ? `${TRIAL_WHATSAPP_MESSAGE} I am in ${place}.` : TRIAL_WHATSAPP_MESSAGE);
}
