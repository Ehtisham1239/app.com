import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { cleanHtml } from "../src/lib/sanitize.js";
import { FIXED_LINK_TITLES, linkTitleIndex } from "../src/lib/link-titles.js";

// 31 Dec 2026: 75 CMS links on 22 published pages showed only an address of our own site, and
// PageSpeed gave those pages SEO 92 ("Links do not have descriptive text").
const titles = linkTitleIndex({
  posts: [{ slug: "heavy-letters-in-arabic", title: "Heavy letters in Arabic: a chart with Quran words" }],
  courses: [{ slug: "tajweed", title: "Online Tajweed Course" }, { slug: "noorani-qaida", title: "Noorani Qaida <for> beginners & adults" }],
});
const editorLink = (href, words) => `<p>See <a target="_blank" rel="noopener noreferrer nofollow" href="${href}">${words}</a> now</p>`;

test("a link whose words are only our own address shows the title of the page", () => {
  assert.equal(
    cleanHtml(editorLink("https://www.onlinequrancollege.com/blog/heavy-letters-in-arabic", "https://www.onlinequrancollege.com/blog/heavy-letters-in-arabic"), { titles }),
    '<p>See <a href="/blog/heavy-letters-in-arabic">Heavy letters in Arabic: a chart with Quran words</a> now</p>',
  );
  assert.equal(cleanHtml(editorLink("/courses/tajweed", "https://onlinequrancollege.com/courses/tajweed/"), { titles }), '<p>See <a href="/courses/tajweed">Online Tajweed Course</a> now</p>');
  assert.equal(cleanHtml(editorLink("/free-trial", "/free-trial"), { titles }), `<p>See <a href="/free-trial">${FIXED_LINK_TITLES["/free-trial"]}</a> now</p>`);
});

test("titles are escaped, and a query on the link does not hide the page", () => {
  assert.equal(
    cleanHtml(editorLink("https://www.onlinequrancollege.com/courses/noorani-qaida?ref=x#top", "https://www.onlinequrancollege.com/courses/noorani-qaida"), { titles }),
    '<p>See <a href="/courses/noorani-qaida?ref=x#top">Noorani Qaida &lt;for&gt; beginners &amp; adults</a> now</p>',
  );
});

test("words an editor wrote, other sites, unknown pages and a mismatched address stay as written", () => {
  for (const [href, words] of [
    ["/courses/tajweed", "our Tajweed course"],
    ["/courses/tajweed", "Tajweed: https://www.onlinequrancollege.com/courses/tajweed"],
    ["/blog/not-a-post", "https://www.onlinequrancollege.com/blog/not-a-post"],
    ["/courses/tajweed", "https://www.onlinequrancollege.com/courses/noorani-qaida"],
  ]) {
    assert.equal(cleanHtml(editorLink(href, words), { titles }), `<p>See <a href="${href}">${words}</a> now</p>`, words);
  }
  assert.match(cleanHtml(editorLink("https://example.org/a", "https://example.org/a"), { titles }), />https:\/\/example\.org\/a<\/a>/);
  // Without titles nothing changes, as before.
  assert.match(cleanHtml(editorLink("/courses/tajweed", "https://www.onlinequrancollege.com/courses/tajweed")), />https:\/\/www\.onlinequrancollege\.com\/courses\/tajweed<\/a>/);
});

test("every public renderer of CMS HTML passes the page titles", () => {
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) { if (!path.includes("admin")) walk(path); }
      else if (/\.(jsx?|mjs)$/.test(name)) files.push(path);
    }
  };
  walk(new URL("../src/app/(site)", import.meta.url).pathname);
  walk(new URL("../src/components/site", import.meta.url).pathname);
  const calls = files.flatMap((file) => readFileSync(file, "utf8").split("\n").filter((line) => line.includes("cleanHtml(")).map((line) => [file, line.trim()]));
  assert.ok(calls.length >= 9, `found ${calls.length} calls`);
  for (const [file, line] of calls) assert.match(line, /cleanHtml\([^;]*\{ titles(?::[^}]+)? \}\)/, `${file}: ${line}`);
});
