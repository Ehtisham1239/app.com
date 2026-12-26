import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

// I-036 (26 Dec 2026): the /free-trial form must be in the cached page HTML, not added after JavaScript runs.
test("only the small address reader calls useSearchParams, inside its own Suspense boundary", () => {
  const form = read("src/components/site/quick-trial-form.jsx");
  const calls = form.match(/useSearchParams\(\)/g) || [];
  assert.equal(calls.length, 1, "one useSearchParams call, in AddressReader");
  assert.match(form, /function AddressReader\(\{ onChange \}\) \{\n  const params = useSearchParams\(\);/);
  assert.match(form, /<Suspense fallback=\{null\}><AddressReader onChange=\{setParams\} \/><\/Suspense>/);
  assert.match(form, /useState\(NO_PARAMS\)/, "server and first browser render see the same empty address");
});

test("address values fill only the fields the visitor has not touched", () => {
  const form = read("src/components/site/quick-trial-form.jsx");
  assert.match(form, /function withAddress\(current, params, \{ courses, plans, touched \}\)/);
  assert.match(form, /const set = \(k, v\) => \{ touched\.current\.add\(k\);/);
  assert.match(form, /\["country", "city", "zone_choice"\]\.forEach\(\(k\) => touched\.current\.add\(k\)\)/);
});

test("the free-trial page renders the form without a loading placeholder", () => {
  const page = read("src/app/(site)/free-trial/page.jsx");
  assert.doesNotMatch(page, /Loading trial form/);
  assert.match(page, /\n\s+<QuickTrialForm /);
});
