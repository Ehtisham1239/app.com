import { test } from "node:test";
import assert from "node:assert/strict";
import nextConfig from "../next.config.mjs";

test("the opener policy is relaxed only for a Tag Assistant address in an opted-in browser", async () => {
  const rules = (await nextConfig.headers()).flatMap((rule) =>
    rule.headers.filter((h) => h.key === "Cross-Origin-Opener-Policy").map((h) => ({ ...rule, value: h.value })));
  assert.deepEqual(rules.map((r) => r.value), ["same-origin-allow-popups", "unsafe-none"]);
  assert.deepEqual(rules[1].has, [{ type: "query", key: "gtm_debug" }, { type: "cookie", key: "oqc_tag_debug", value: "1" }]);
  for (const area of ["api", "admin", "auth", "parents", "login"]) assert.match(rules[1].source, new RegExp(area));
});
