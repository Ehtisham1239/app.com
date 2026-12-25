import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// 25 Dec 2026: the five words of Al-Alaq 96:1 ran together in the home hero, because each space sat at the end of an inline
// block, and the colour cut off the sukun of the first word and the fathah on the shaddah of the fourth.
test("the coloured verse keeps its spaces and every vowel mark", async () => {
  const bundle = await build({
    stdin: { contents: 'export { HomeHero } from "./src/components/site/hero.jsx";', resolveDir: fileURLToPath(new URL("..", import.meta.url)) },
    bundle: true, write: false, format: "cjs", platform: "node", packages: "external", jsx: "automatic",
  });
  const compiled = { exports: {} };
  new Function("module", "exports", "require", bundle.outputFiles[0].text)(compiled, compiled.exports, createRequire(import.meta.url));
  const html = renderToStaticMarkup(createElement(compiled.exports.HomeHero, { hero: {} }));
  const verse = html.match(/<p lang="ar"[^>]*>(.*?)<\/p>/)[1];
  const words = [...verse.matchAll(/<span class="verse-word"[^>]*>([^<]*)<\/span>/g)].map((match) => match[1]);
  assert.equal(words.length, 5);
  assert.ok(words.every((word) => word === word.trim()), "a space inside the inline block is dropped by the browser");
  assert.equal(verse.replace(/<[^>]+>/g, ""), "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ");
  const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.verse-word \{ display: inline-block; padding-block: \.45em; margin-block: -\.45em;/);
});
