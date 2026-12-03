import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// The HighLevel funnel pages (iq., hiring., registration., calendar.onlinequrancollege.com)
// load their header logo from https://www.onlinequrancollege.com/logo_.webp, an address
// left over from the old WordPress site. Keep a copy of the current brand logo there so
// those pages never show a broken image.
test("legacy /logo_.webp used by HighLevel funnels serves the current brand logo", () => {
  const legacy = readFileSync(new URL("../public/logo_.webp", import.meta.url));
  const brand = readFileSync(new URL("../public/brand/oqc-logo-v3-320.webp", import.meta.url));
  assert.ok(legacy.length > 0, "public/logo_.webp exists");
  assert.equal(legacy.subarray(0, 4).toString("ascii"), "RIFF", "is a RIFF/WebP file");
  assert.equal(legacy.subarray(8, 12).toString("ascii"), "WEBP", "is a WebP image");
  assert.ok(legacy.equals(brand), "matches the current brand logo");
});
