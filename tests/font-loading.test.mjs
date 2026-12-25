import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const layout = read("src/app/layout.jsx");
const css = read("src/app/globals.css");

// 19 Nov 2026: a "≈" beside converted prices pulled 133 KB of Latin fallback faces that do not
// contain it, and the footer verse pulled the full 109 KB Amiri. Fonts per page fell 368 KB → 99–146 KB.
test("Latin fallback faces carry unicode-range so stray symbols do not download them", () => {
  for (const family of ["--font-inter-latin", "--font-inter-translit", "--font-inter-extended", "--font-outfit-latin"]) {
    const start = layout.indexOf(`variable: "${family}"`);
    assert.notEqual(start, -1, family);
    const block = layout.slice(start, layout.indexOf("});", start));
    assert.match(block, /prop: "unicode-range", value: "U\+/, `${family} needs a unicode-range`);
    assert.doesNotMatch(block, /U\+2248/, `${family} must not claim "≈"`);
  }
  assert.doesNotMatch(layout.slice(layout.indexOf('variable: "--font-inter"'), layout.indexOf('variable: "--font-inter"') + 80), /unicode-range/, "the primary text face keeps no range");
});

test("Quran text outside the band uses Amiri Quran, already loaded for the band", () => {
  assert.match(css, /\.quran-text \{ font-family: var\(--font-amiri-quran\), var\(--font-arabic\); \}/);
  assert.match(read("src/components/site/footer.jsx"), /className="arabic quran-text [^"]*">رَبِّ زِدْنِي عِلْمًا/);
  assert.match(read("src/app/(site)/quran-study/page.jsx"), /className="arabic quran-text [^"]*">وَلَقَدْ يَسَّرْنَا/);
});

// 25 Dec 2026: the qalqalah guide loaded 457 KB of fonts and the makharij guide, the most visited article, 326 KB.
test("a Tajweed article needs no large font file for its Arabic words or for letters such as ḥ and ṣ", () => {
  const rule = css.match(/\.prose-oqc span\[lang="ar"\] \{[^}]*\}/)?.[0] ?? "";
  assert.match(rule, /font-family: var\(--font-amiri-quran\), var\(--font-arabic\);/, "the face the verse above already loads");
  assert.match(rule, /font-weight: 400;/, "Amiri Quran has one weight; a browser would smear a false bold");
  const sans = css.match(/--font-sans: ([^;]+);/)[1];
  assert.ok(sans.indexOf("--font-inter-translit") > 0 && sans.indexOf("--font-inter-translit") < sans.indexOf("--font-inter-extended"), "the small face is tried first");
  const start = layout.indexOf('variable: "--font-inter-translit"');
  const ranges = layout.slice(start, layout.indexOf("});", start)).match(/value: "([^"]+)"/)[1].split(", ").map((range) => range.slice(2).split("-").map((hex) => parseInt(hex, 16)));
  for (const letter of "āĀīĪūŪʾʿḍḌḥḤṣṢṭṬẓẒ") assert.ok(ranges.some(([from, to = from]) => letter.codePointAt(0) >= from && letter.codePointAt(0) <= to), letter);
  assert.ok(statSync(new URL("../public/fonts/oqc-inter-translit-v1.woff2", import.meta.url)).size < 12_000);
});

test("home verse shimmer (a repainting background-position animation) runs on hover only", () => {
  const motion = css.slice(css.indexOf(".verse-word { animation:"), css.indexOf("@keyframes verse-arrive"));
  assert.doesNotMatch(motion.split("@media (hover: hover)")[0], /verse-shimmer/);
  assert.match(motion, /@media \(hover: hover\) and \(pointer: fine\) and \(prefers-reduced-motion: no-preference\) \{\s*\.verse-card:hover \.verse-word \{ animation: verse-shimmer/);
});

test("the solid white header stays clear without backdrop blur at any viewport", () => {
  assert.doesNotMatch(css, /\.site-header\s*\{[^}]*backdrop-filter:\s*blur\(/);
  const header = readFileSync(new URL("../src/components/site/header.jsx", import.meta.url), "utf8");
  const stickyHeaderClasses = header.split("\n").find((line) => line.includes('scrolled ? "border-b'));
  assert.match(stickyHeaderClasses, /bg-white/);
  assert.doesNotMatch(stickyHeaderClasses, /backdrop-blur/);
});

test("the Outfit heading face is preloaded so the desktop home hero does not shift (CLS 0.098 → 0, 19 Nov 2026)", () => {
  const start = layout.indexOf('variable: "--font-outfit",');
  const block = layout.slice(start, layout.indexOf("});", start));
  assert.match(block, /preload: true/);
  const latin = layout.slice(layout.indexOf('variable: "--font-outfit-latin"'));
  assert.match(latin.slice(0, latin.indexOf("});")), /preload: false/, "only the 24 KB text subset is preloaded");
});
