import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import nextConfig from "../next.config.mjs";
import robots from "../src/app/robots.js";
import { PARENT_PORTAL_OPEN } from "../src/lib/parent-portal-open.js";

// Owner, 29 Dec 2026 (written request in chat): the parents' page becomes a draft instead of a page that search engines are kept
// out of. docs/subsystems/parent-portal-draft.md says how to open it again.
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the parent portal is a draft: its addresses lead to the contact page for now", async () => {
  assert.equal(PARENT_PORTAL_OPEN, false);
  const rules = (await nextConfig.redirects()).filter((rule) => rule.source.startsWith("/parents")).map(({ source, destination, permanent }) => ({ source, destination, permanent }));
  assert.deepEqual(rules, ["/parents", "/parents/:path*"].map((source) => ({ source, destination: "/contact", permanent: false })), "a temporary redirect: the address will be used again");
});

test("robots.txt names it only while it is open", () => {
  for (const rule of [].concat(robots().rules)) assert.deepEqual([].concat(rule.disallow), ["/admin", "/auth/", "/api/"]);
  assert.match(read("src/app/robots.js"), /\.\.\.\(PARENT_PORTAL_OPEN \? \["\/parents"\] : \[\]\)/);
});

test("no public page, chatbot fact or staff button leads to a draft", () => {
  assert.match(read("src/app/(site)/layout.jsx"), /\.\.\.\(PARENT_PORTAL_OPEN \? \[\{ label: "Parent portal \(results\)", href: "\/parents" \}\] : \[\]\)/);
  assert.match(read("src/app/llms-full.txt/route.js"), /\.\.\.\(PARENT_PORTAL_OPEN \? \[/);
  for (const page of ["results/parents/page.jsx", "parent-portal/page.jsx"]) assert.match(read(`src/app/admin/(panel)/${page}`), /PARENT_PORTAL_OPEN && <a href="\/parents"/, page);
  assert.match(read("src/components/admin/parent-portal-nav.jsx"), /\{!PARENT_PORTAL_OPEN && <p/, "staff are told that it is a draft");
});

test("the portal itself, its session check and its noindex header are kept for the day it opens", () => {
  assert.match(read("src/proxy.js"), /"\/parents", "\/parents\/:path\*"/);
  assert.match(read("src/app/parents/page.jsx"), /\S/);
});
