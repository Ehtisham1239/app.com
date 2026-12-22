import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("404 page fills the screen and offers the free trial and contact", () => {
  const source = read("src/app/not-found.jsx");
  assert.match(source, /min-h-dvh/);
  assert.doesNotMatch(source, /min-h-\[80vh\]/);
  assert.match(source, /href="\/free-trial"/);
  assert.match(source, /href="\/contact"/);
  assert.match(source, /3-day free trial/);
});

test("a failed certificate check links to the contact page", () => {
  const source = read("src/components/site/verify-certificate.jsx");
  assert.match(source, /<Link href="\/contact"[^>]*>contact us<\/Link>/);
});

test("the trial form's name error matches the field label", () => {
  const source = read("src/components/site/quick-trial-form.jsx");
  assert.match(source, /isChild \? "Please enter the student’s name\." : "Please enter your name\."/);
});

test("the plan comparison badge is read as a separate word", () => {
  const source = read("src/components/site/fee-compare.jsx");
  assert.match(source, /is_featured && <>\{" "\}<span[^>]*>Popular<\/span><\/>/);
});
