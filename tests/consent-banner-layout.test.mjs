import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the first-visit privacy choice stays compact and clear of the trial buttons", () => {
  const script = read("public/assets/google-consent.js");
  // Checkboxes stay folded away until "Choose", so the banner cannot grow over the hero button.
  assert.match(script, /<div data-options hidden>/);
  assert.match(script, /data-customize/);
  assert.match(script, /bottom:var\(--oqc-consent-bottom,\.5rem\)/);
  assert.match(read("src/app/globals.css"), /body:has\(\.mobile-action-bar\[data-shown="true"\]\) \{ --oqc-consent-bottom/);
  assert.match(read("public/usa-quran-classes/index.html"), /body:has\(\.sticky-cta\.show\) \{ --oqc-consent-bottom/);
});
