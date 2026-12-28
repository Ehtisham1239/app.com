import test from "node:test";
import assert from "node:assert/strict";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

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

test("every scheduled audit of the live site gets a second machine that runs the same steps", () => {
  for (const [file, job] of [["seo-daily-readonly", "audit"], ["free-daily-seo-audit", "audit"], ["oqc-indexnow", "notify"], ["oqc-bing-seo-audit", "audit"], ["oqc-site-crawl", "crawl"]]) {
    const yml = readFileSync(new URL(`../.github/workflows/${file}.yml`, import.meta.url), "utf8");
    assert.match(yml, /id: reach\n\s+run: bash scripts\/live-site-reachable\.sh/, file);
    assert.match(yml, new RegExp(`  ${job}-second-machine:\\n    needs: ${job}\\n    if: needs\\.${job}\\.outputs\\.reachable == 'no'[\\s\\S]*steps: \\*steps`), file);
  }
});

test("an unreachable site is skipped on the first machine and fails on the second", () => {
  const dir = mkdtempSync(join(tmpdir(), "reach-"));
  const run = (curlExit, job) => {
    writeFileSync(join(dir, "curl"), `#!/bin/sh\nexit ${curlExit}\n`);
    chmodSync(join(dir, "curl"), 0o755);
    const output = join(dir, "output");
    writeFileSync(output, "");
    const { status } = spawnSync("bash", [fileURLToPath(new URL("../scripts/live-site-reachable.sh", import.meta.url))], {
      env: { ...process.env, PATH: `${dir}:${process.env.PATH}`, RETRY_DELAY: "0", GITHUB_OUTPUT: output, GITHUB_JOB: job },
    });
    return [status, readFileSync(output, "utf8").trim()];
  };
  try {
    assert.deepEqual(run(0, "audit"), [0, "reachable=yes"]);
    assert.deepEqual(run(28, "audit"), [0, "reachable=no"]);
    assert.deepEqual(run(28, "audit-second-machine"), [1, "reachable=no"]);
    assert.deepEqual(run(0, "audit-second-machine"), [0, "reachable=yes"]);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
