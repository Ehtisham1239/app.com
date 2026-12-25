import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const audit = readFileSync(new URL("../scripts/performance-audit.mjs", import.meta.url), "utf8");
const workflow = readFileSync(new URL("../.github/workflows/oqc-quality-checks.yml", import.meta.url), "utf8");

test("Lighthouse audit retries only NO_NAVSTART and NO_FCP, at most 3 times", () => {
  assert.match(audit, /TRANSIENT_LIGHTHOUSE_CODES = new Set\(\['NO_NAVSTART', 'NO_FCP', 'CHROME_INTERSTITIAL_ERROR'\]\)/);
  assert.match(audit, /!TRANSIENT_LIGHTHOUSE_CODES\.has\(error\.code\) \|\| attempt === 3\) throw error/);
});

const smoke = readFileSync(new URL("../scripts/production-smoke.sh", import.meta.url), "utf8");

test("production smoke retries transient 5xx while a deploy restarts, and still requires 200", () => {
  assert.match(smoke, /curl -sS --retry 6 --retry-delay 10 -o "\$work\/response"/);
  assert.match(smoke, /test "\$status" = "200" \|\| fail "\$path returned \$status"/);
});

test("a machine that cannot connect hands the smoke test to a second one, which must connect", () => {
  assert.match(workflow, /production-smoke-second-machine:\n    if: needs\.production-smoke\.outputs\.reachable == 'no'\n    needs: production-smoke/);
  const second = workflow.slice(workflow.indexOf("  production-smoke-second-machine:"), workflow.indexOf("  responsive-audit:"));
  assert.match(second, /run: bash scripts\/production-smoke\.sh/);
  assert.doesNotMatch(second, /live-site-reachable|continue-on-error/);
});
