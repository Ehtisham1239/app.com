// Owner, 27 Dec 2026: the clocks on the site become digital, with a better design.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { digitalFace, SEGMENTS_BY_DIGIT } from "../src/lib/seven-segment.js";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const lit = (face, place) => face.segments.slice(place * 7, place * 7 + 7).map((s) => s.on);

test("each digit lights the right segments", () => {
  assert.deepEqual(SEGMENTS_BY_DIGIT.map((s) => s.length), [6, 2, 5, 5, 4, 5, 6, 3, 7, 6]);
  const face = digitalFace({ hour: 16, minute: 30 });
  assert.deepEqual(face.digits, [null, 4, 3, 0]);
  assert.deepEqual(lit(face, 0), [false, false, false, false, false, false, false], "before 10 o'clock the first place stays dark");
  assert.deepEqual(lit(face, 1), [false, true, true, false, false, true, true], "4 = b c f g");
  assert.equal(face.segments.length, 28);
  assert.equal(face.dots.length, 2);
});

test("12-hour time with am and pm, and a label for screen readers", () => {
  assert.equal(digitalFace({ hour: 17, minute: 0 }).label, "5\u00a0pm");
  assert.equal(digitalFace({ hour: 16, minute: 30 }).label, "4:30\u00a0pm");
  assert.equal(digitalFace({ hour: 0, minute: 5 }).label, "12:05\u00a0am");
  assert.deepEqual(digitalFace({ hour: 12, minute: 0 }).digits, [1, 2, 0, 0]);
  assert.equal(digitalFace({ hour: 9 }).meridiem, "am");
});

test("place pages draw digital clocks, with the time read aloud and no analogue face", () => {
  const clock = read("src/components/site/place-clock.jsx");
  assert.match(clock, /className="digital-clock"/);
  assert.match(clock, /<p className="sr-only">\{digitalFace\(clock\)\.label\}<\/p>/);
  assert.doesNotMatch(clock, /NUMERALS|Math\.sin/);
  assert.match(read("src/app/globals.css"), /\.digital-clock-digits \.lit \{ fill: var\(--color-mushaf-900\); \}/);
});

test("the clock pictures are digital, versioned, and the old files redirect", () => {
  const plates = read("scripts/lesson-plates/plates.mjs");
  assert.doesNotMatch(plates, /Arabic numerals/);
  assert.match(plates, /digitalFace\(\{ hour: hour \+ 12, minute \}\)/);
  const manifest = JSON.parse(read("src/lib/image-manifest.json"));
  for (const [name, version] of [["usa", "v2"], ["canada", "v3"], ["australia", "v2"], ["europe", "v2"], ["uk", "v2"], ["uae", "v2"], ["newzealand", "v2"]]) {
    const entry = manifest.find((image) => image.name === `plate-clock-${name}`);
    assert.equal(entry.url, `/images/plates/clock-${name}-${version}-1200.webp`);
    assert.match(entry.alt, /digital clock/);
    assert.ok(entry.previous_urls.length >= 1, `${name}: old pictures redirect to the new one`);
    assert.ok(existsSync(new URL(`../public${entry.url}`, import.meta.url)), entry.url);
  }
});
