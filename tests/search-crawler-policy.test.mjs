import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
import robots from "../src/app/robots.js";
import { SITE_URL } from "../src/lib/config.js";

const NAMED = ["Googlebot", "bingbot", "Applebot", "DuckDuckBot", "YandexBot", "OAI-SearchBot", "Claude-SearchBot", "Claude-User", "PerplexityBot"];
const UNNAMED = ["GPTBot", "ClaudeBot", "ChatGPT-User", "Google-Extended", "SomeNewBot"];
const agentsOf = (rule) => [].concat(rule.userAgent);

// A crawler obeys one group only: the one that names it, otherwise the wildcard. In that group the longest path wins.
function mayCrawl(bot, path) {
  const { rules } = robots();
  const group = rules.find((rule) => agentsOf(rule).some((agent) => agent.toLowerCase() === bot.toLowerCase())) ?? rules.find((rule) => agentsOf(rule).includes("*"));
  const matching = [...[].concat(group.allow ?? []).map((p) => [p, true]), ...[].concat(group.disallow ?? []).map((p) => [p, false])].filter(([p]) => path.startsWith(p));
  return matching.sort((a, b) => b[0].length - a[0].length || Number(b[1]) - Number(a[1]))[0]?.[1] ?? true;
}

test("search and AI search crawlers are named, and every crawler may read the public pages", () => {
  const agents = robots().rules.flatMap(agentsOf);
  for (const bot of [...NAMED, "*"]) assert.equal(agents.filter((agent) => agent === bot).length, 1, `${bot} is named once`);
  for (const bot of [...NAMED, ...UNNAMED]) {
    for (const path of ["/", "/courses/tajweed", "/blog", "/locations/united-states", "/free-trial", "/llms.txt"]) assert.equal(mayCrawl(bot, path), true, `${bot} ${path}`);
  }
});

test("no crawler may read the private paths, whichever group it follows (28 Dec 2026)", () => {
  for (const bot of [...NAMED, ...UNNAMED]) {
    for (const path of ["/admin", "/admin/leads", "/auth/callback", "/api/lead-notification", "/parents", "/parents/results"]) assert.equal(mayCrawl(bot, path), false, `${bot} ${path}`);
  }
});

test("no private path blocks a public section that begins with the same letters (/auth blocked /authors until 28 Dec 2026)", () => {
  const sections = readdirSync(new URL("../src/app/(site)", import.meta.url), { withFileTypes: true }).filter((entry) => entry.isDirectory() && /^[a-z]/.test(entry.name)).map((entry) => entry.name);
  assert.ok(sections.includes("authors") && sections.includes("courses"));
  assert.deepEqual(sections.filter((name) => !mayCrawl("Googlebot", `/${name}`) || !mayCrawl("Googlebot", `/${name}/any-page`)), []);
});

test("robots.txt has only fields that Google reads (owner, 28 Dec 2026: no Content-Signal)", () => {
  assert.deepEqual(Object.keys(robots()).sort(), ["rules", "sitemap"]);
  for (const rule of robots().rules) assert.deepEqual(Object.keys(rule).sort(), ["allow", "disallow", "userAgent"]);
});

test("both sitemaps are listed under the address the site itself uses", () => {
  assert.deepEqual(robots().sitemap, [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap.txt`]);
});
