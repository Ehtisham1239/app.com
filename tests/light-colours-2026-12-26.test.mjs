// Owner, 26 Dec 2026: the colours from before 25 Dec evening, with the other changes kept.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const usa = readFileSync(new URL("../public/usa-quran-classes/index.html", import.meta.url), "utf8");

test("the board, the footer and the contact line sit on the light ground again", () => {
  assert.match(css, /\.board \{\n    position: relative; isolation: isolate; overflow: hidden; color: var\(--color-ink\);\n    background: linear-gradient\(135deg, var\(--color-leaf-50\)/);
  assert.match(css, /\.site-footer \{ background: linear-gradient\(150deg, #f6f9ee, #fffaf0\)/);
  assert.match(css, /\.site-announcement \{ background: var\(--color-leaf-50\); color: var\(--color-mushaf-900\);/);
  assert.match(css, /:is\(\.board, \.site-footer\) :is\(\.text-white, \.text-cream\) \{ color: var\(--color-mushaf-900\) !important; \}/);
  assert.doesNotMatch(css, /#083314/, "no dark green board or footer gradient");
});

test("the US landing page's course labels and closing box are light too", () => {
  assert.match(usa, /\.course-visual \{[^}]*background: linear-gradient\(135deg, var\(--leaf-50\), var\(--cream\)\)/);
  assert.match(usa, /\.final-card \{[^}]*background: linear-gradient\(135deg, var\(--leaf-50\)/);
  assert.match(usa, /\.final h2 \{ color: var\(--mushaf-900\); \}/);
});
