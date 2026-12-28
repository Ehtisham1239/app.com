import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { admissionsForCountry, admissionsForTimeZone, placeName, trialWhatsAppHref, TRIAL_WHATSAPP_MESSAGE } from "../src/lib/admissions-contacts.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// Owner, 26 Dec 2026: a WhatsApp button on every page of every country that opens WhatsApp at once.
test("each market reaches its own admissions WhatsApp number", () => {
  assert.equal(admissionsForCountry("united-states").phone, "+17869645678");
  assert.equal(admissionsForCountry("australia").phone, "+61480810761");
  for (const slug of ["united-kingdom", "canada", "united-arab-emirates", "ireland", undefined]) assert.equal(admissionsForCountry(slug).phone, "+447864710821", String(slug));
  assert.equal(admissionsForTimeZone("America/Chicago").phone, "+17869645678");
  assert.equal(admissionsForTimeZone("America/Indiana/Indianapolis").phone, "+17869645678");
  assert.equal(admissionsForTimeZone("Pacific/Honolulu").phone, "+17869645678");
  assert.equal(admissionsForTimeZone("Australia/Perth").phone, "+61480810761");
  assert.equal(admissionsForTimeZone("America/Toronto").phone, "+447864710821", "Canada uses the general number");
  assert.equal(admissionsForTimeZone("").phone, "+447864710821");
});

test("the link opens a WhatsApp chat with the trial message and the place", () => {
  const href = trialWhatsAppHref(admissionsForCountry("united-states"), `${placeName("new-york")}, ${placeName("united-states")}`);
  assert.match(href, /^https:\/\/wa\.me\/17869645678\?text=/);
  const text = decodeURIComponent(href.split("?text=")[1]);
  assert.ok(text.startsWith(TRIAL_WHATSAPP_MESSAGE));
  assert.ok(text.endsWith(" I am in New York, United States."));
  assert.equal(decodeURIComponent(trialWhatsAppHref(admissionsForCountry("canada")).split("?text=")[1]), TRIAL_WHATSAPP_MESSAGE);
});

test("the floating button is on every public page and every location page has a WhatsApp button", () => {
  const layout = read("src/app/(site)/layout.jsx"), float = read("src/components/site/whatsapp-float.jsx"), location = read("src/components/site/location-page.jsx");
  assert.match(layout, /<WhatsAppFloat \/>/);
  assert.match(float, /target="_blank"/);
  assert.match(float, /aria-label=\{`Message us on WhatsApp, \$\{contact\.display\}`\}/);
  assert.match(float, /section !== "locations"/);
  assert.match(float, /const HIDDEN_ON = \["\/free-trial", "\/contact"\];/, "the form pages carry their own WhatsApp link");
  assert.match(location, /data-cta-placement="location_hero_whatsapp" href=\{trialWhatsAppHref\(admissionsForCountry\(country\.slug\)/);
  assert.match(location, /isAustralia && <div className="mt-4"><AustraliaWhatsApp \/>/, "Australia keeps its own WhatsApp button");
});

test("the trial form is quicker: calling code filled in, WhatsApp ticked, WhatsApp offered beside the button", () => {
  const form = read("src/components/site/quick-trial-form.jsx");
  assert.match(form, /phone_is_whatsapp: true,/);
  assert.match(form, /next\.phone = phoneWithCode\(current\.phone, country\);/, "a ?country= in the address fills the calling code");
  assert.match(form, /return \{ \.\.\.current, browser_tz: tz, country, phone: phoneWithCode\(current\.phone, country\) \};/, "so does the browser's country");
  assert.match(form, /phone: phoneWithCode\(f\.phone, e\.target\.value\)/);
  assert.match(form, /if \(phone && !AUTO_CODE\.test\(phone\)\) return phone;/, "a number the visitor typed is never replaced");
  assert.match(form, /data-cta-placement="trial_form_whatsapp"/);
  assert.match(form, /"3 days free", "No card needed", "Female teachers available"/);
});
