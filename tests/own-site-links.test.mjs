import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanHtml } from "../src/lib/sanitize.js";

const link = (href) => cleanHtml(`<a target="_blank" rel="noopener noreferrer nofollow" href="${href}">x</a>`);

test("full links to our own pages become ordinary internal links", () => {
  for (const [href, path] of [
    ["https://www.onlinequrancollege.com/blog/x", "/blog/x"],
    ["http://onlinequrancollege.com/courses?a=1#b", "/courses?a=1#b"],
    ["https://onlinequrancollege.com", "/"],
    ["https://www.onlinequrancollege.com?x=1", "/?x=1"],
    ["/pricing", "/pricing"],
    ["/pricing/", "/pricing"],
    ["https://www.onlinequrancollege.com/blog/x/?a=1#b", "/blog/x?a=1#b"],
    ["/blog/x#top/", "/blog/x#top/"],
    ["/", "/"],
  ]) assert.equal(link(href), `<a href="${path}">x</a>`, href);
});

test("other sites still open in a new tab without a referrer", () => {
  for (const href of ["https://example.org/a", "https://onlinequrancollege.com.example.org/a", "https://example.org/?u=https://www.onlinequrancollege.com/"]) {
    assert.equal(link(href), `<a target="_blank" rel="noopener noreferrer" href="${href}">x</a>`, href);
  }
});

test("a path that would leave the site is not treated as our own", () => {
  assert.match(link("//example.org/a"), /target="_blank"/);
  assert.match(link("https://www.onlinequrancollege.com//example.org"), /href="https:\/\/www\.onlinequrancollege\.com\/\/example\.org"/);
});

test("spaces and stray underline tags move out of links, and empty links go", () => {
  assert.equal(cleanHtml('<p>See<a href="/blog/x"><u> our&nbsp;<strong>guide</strong> </u></a>now</p>'), '<p>See <a href="/blog/x">our\u00a0<strong>guide</strong></a> now</p>');
  assert.equal(cleanHtml('<p>A<a href="/x"> </a>B</p>'), "<p>A B</p>");
  assert.equal(cleanHtml('<p><u>kept</u> <a href="/x">plain</a></p>'), '<p><u>kept</u> <a href="/x">plain</a></p>');
  assert.match(cleanHtml('<a href="/x"><img src="https://example.org/a.png" alt="Chart"></a>'), /^<a href="\/x"><img [^>]+alt="Chart"[^>]*\/><\/a>$/);
});
