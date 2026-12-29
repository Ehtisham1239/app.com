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

test("the certificate page puts the number box before the picture on phones", () => {
  const hero = read("src/components/site/chrome.jsx");
  assert.match(hero, /visualOnMobile = true(, [a-zA-Z, ]+)? \}\) \{/);
  assert.match(hero, /visualOnMobile \? "" : " max-lg:hidden"/);
  // The picture is hidden on phones, so a phone must not download it; a wide screen shows it first and loads it at once.
  assert.match(hero, /priority wideOnly=\{!visualOnMobile\}/);
  assert.match(read("src/components/site/content-image.jsx"), /\{wideOnly && <source media="\(max-width: 1023px\)" srcSet=\{POINT\} \/>\}/);
  assert.match(read("src/app/(site)/verify-certificate/page.jsx"), /<PageHero path="\/verify-certificate" visualOnMobile=\{false\}/);
});

test("package cards and the comparison table use the same badge word", () => {
  assert.match(read("src/components/site/pricing-cards.jsx"), />Popular<\/span>/);
  assert.doesNotMatch(read("src/components/site/pricing-cards.jsx"), />Featured<\/span>/);
});

test("teacher languages migration splits the one-string entry", () => {
  const sql = read("supabase/migrations/20261222080000_teacher_profile_text_cleanup.sql");
  assert.match(sql, /array\['English', 'Urdu', 'Hindi'\]/);
  assert.match(sql, /where slug = 'saba-urooj'\s+and languages = array\['English urdu and Hindi'\]/);
});
