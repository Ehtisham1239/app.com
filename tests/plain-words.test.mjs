import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

// Owner, 25 Dec 2026: the site should read as if people wrote it (docs/subsystems/site-voice.md).
// These phrases are the ones the old pages repeated on every screen. Say what happens instead.
const FORM_LETTER = /\b(?:suitable (?:teacher|time|trial|course|plan|start|starting|opportunity|opening|lesson|class)s?|suitability|eligible (?:plan|package)s?|learning (?:needs|journey|requirements)|preferred learning|tailored|seamless(?:ly)?|unlock the|empower(?:s|ing)?)\b/i;
const root = fileURLToPath(new URL("..", import.meta.url));
const PUBLIC = ["src/app/(site)", "src/app/llms.txt", "src/components/site", "public/usa-quran-classes/index.html",
  ...["search-intent", "market-guides", "country-hubs", "us-hub", "uk-hub", "guide-faqs", "course-support", "course-reading", "article-resources", "default-settings", "fee-answer", "learning-decisions"].map((name) => `src/lib/${name}.js`)];
// The words under a video have to match what the video says.
const SPOKEN = "src/app/(site)/trial-video/page.jsx";
const files = (path) => (statSync(join(root, path)).isDirectory() ? readdirSync(join(root, path)).flatMap((name) => files(join(path, name))) : /\.(?:jsx?|html)$/.test(path) ? [path] : []);

test("the site's own texts avoid form-letter phrases", () => {
  const found = PUBLIC.flatMap(files).filter((path) => path !== SPOKEN).flatMap((path) => readFileSync(join(root, path), "utf8").split("\n")
    .flatMap((line, index) => (!/^\s*(?:\/\/|\*|\{?\/\*)/.test(line) && FORM_LETTER.test(line) ? [`${relative(".", path)}:${index + 1} “${line.match(FORM_LETTER)[0]}”`] : [])));
  assert.deepEqual(found, []);
});
