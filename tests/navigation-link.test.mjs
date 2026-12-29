import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { plainChoiceLink } from "../src/lib/plain-choice-link.js";
import { cleanHtml } from "../src/lib/sanitize.js";

const root = fileURLToPath(new URL("..", import.meta.url));

// 25 Dec 2026: Next's own link preloads every page it scrolls past. Search Console showed Google spending
// many of its requests on those preloads, and the server errors it met were on them.
test("public pages use the shared link, which preloads only the page a visitor points at", () => {
  const files = ["src/components/site", "src/app/(site)"]
    .flatMap((dir) => readdirSync(root + dir, { recursive: true }).map((file) => `${dir}/${file}`))
    .concat("src/app/not-found.jsx")
    .filter((file) => /\.jsx?$/.test(file) && !file.endsWith("site/navigation-link.jsx"));
  assert.ok(files.length > 60, `found only ${files.length} files`);
  const direct = files.filter((file) => /from ["']next\/link["']/.test(readFileSync(root + file, "utf8")));
  assert.deepEqual(direct, [], 'import { NavigationLink as Link } from "@/components/site/navigation-link" instead');
});

test("a shared link starts without a preload and shows search engines the trial form and the fees under one address each", async () => {
  const link = `import { createElement } from "react";
    export default function Link({ prefetch, ...props }) { return createElement("a", { ...props, "data-prefetch": String(prefetch) }); }
    export const useLinkStatus = () => ({ pending: false });`;
  const bundle = await build({
    entryPoints: [`${root}src/components/site/navigation-link.jsx`],
    bundle: true, write: false, format: "cjs", platform: "node", packages: "external", jsx: "automatic",
    plugins: [{
      name: "plain-link",
      setup(b) {
        b.onResolve({ filter: /^next\/link$/ }, () => ({ path: "link", namespace: "stub" }));
        b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: link, resolveDir: root }));
      },
    }],
  });
  const source = readFileSync(`${root}src/components/site/navigation-link.jsx`, "utf8");
  const compiled = { exports: {} };
  new Function("module", "exports", "require", bundle.outputFiles[0].text)(compiled, compiled.exports, createRequire(import.meta.url));
  const render = (props) => renderToStaticMarkup(createElement(compiled.exports.NavigationLink, props, "x"));

  assert.equal(render({ href: "/pricing" }), '<a href="/pricing" data-prefetch="false">x</a>');
  assert.equal(render({ href: "/free-trial" }), '<a href="/free-trial" data-prefetch="false">x</a>');
  assert.equal(render({ href: "/free-trial#trial-form" }), '<a href="/free-trial#trial-form" data-prefetch="false">x</a>');
  // The choices join the address when a visitor points at the link, so a crawler never sees one address per country or plan.
  assert.equal(render({ href: "/free-trial?country=Canada&currency=USD" }), '<a href="/free-trial" data-prefetch="false">x</a>');
  assert.equal(render({ href: "/free-trial?plan=1#trial-form", rel: "noopener" }), '<a rel="noopener" href="/free-trial#trial-form" data-prefetch="false">x</a>');
  assert.equal(render({ href: "/pricing?currency=AUD" }), '<a href="/pricing" data-prefetch="false">x</a>');
  assert.equal(render({ href: "/free-trial?utm_source=partner" }), '<a href="/free-trial?utm_source=partner" data-prefetch="false">x</a>', "a campaign link is left alone");
  assert.match(source, /onPointerDown=\{event => \{ setIntent\(true\)/, "a finger or a mouse button brings the choices before the click");
});

test("a link written in the CMS loses the choices, and nothing else", () => {
  for (const [href, shown] of [
    ["/free-trial?country=Canada&currency=USD", "/free-trial"], ["/pricing?currency=AED#plans", "/pricing#plans"], ["/free-trial?plan=1&utm_source=mail", "/free-trial?plan=1&utm_source=mail"],
    ["/free-trial", "/free-trial"], ["/blog?category=Hifz", "/blog?category=Hifz"], ["https://example.test/pricing?currency=USD", "https://example.test/pricing?currency=USD"],
  ]) assert.equal(plainChoiceLink(href), shown, href);
  assert.equal(cleanHtml('<a href="https://www.onlinequrancollege.com/free-trial/?country=Canada&amp;currency=USD">Try</a>'), '<a href="/free-trial">Try</a>');
});
