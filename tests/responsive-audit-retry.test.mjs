import test from "node:test";
import assert from "node:assert/strict";
import { gotoWithRetry, MachineLeftOut, pageLoader } from "../scripts/responsive-audit.mjs";

const response = (status) => ({ status: () => status });

test("responsive navigation returns a successful response without retry", async () => {
  const calls = [];
  const waits = [];
  const page = {
    async goto(url, options) { calls.push({ url, options }); return response(200); },
    async waitForTimeout(ms) { waits.push(ms); },
  };
  const result = await gotoWithRetry(page, "https://example.com");
  assert.equal(result.status(), 200);
  assert.equal(calls.length, 1);
  assert.deepEqual(waits, []);
});

test("responsive navigation retries a 429 with bounded backoff", async () => {
  const statuses = [429, 429, 200];
  const waits = [];
  const page = {
    async goto() { return response(statuses.shift()); },
    async waitForTimeout(ms) { waits.push(ms); },
  };
  const result = await gotoWithRetry(page, "https://example.com", { retryDelays: [10, 20] });
  assert.equal(result.status(), 200);
  assert.deepEqual(waits, [10, 20]);
});

test("responsive navigation keeps a persistent 429 as a failure", async () => {
  let calls = 0;
  const waits = [];
  const page = {
    async goto() { calls++; return response(429); },
    async waitForTimeout(ms) { waits.push(ms); },
  };
  const result = await gotoWithRetry(page, "https://example.com", { retryDelays: [10, 20] });
  assert.equal(result.status(), 429);
  assert.equal(calls, 3);
  assert.deepEqual(waits, [10, 20]);
});

for (const status of [404, 500]) {
  test(`responsive navigation preserves HTTP ${status} without retry`, async () => {
    let calls = 0;
    const page = {
      async goto() { calls++; return response(status); },
      async waitForTimeout() { assert.fail('Non-transient responses must not be retried'); },
    };
    assert.equal((await gotoWithRetry(page, 'https://example.com')).status(), status);
    assert.equal(calls, 1);
  });
}

test('responsive navigation propagates network failures', async () => {
  const error = new Error('navigation failed');
  const page = {
    async goto() { throw error; },
    async waitForTimeout() { assert.fail('Network errors must stay visible'); },
  };
  await assert.rejects(gotoWithRetry(page, 'https://example.com'), error);
});

for (const status of [502, 503, 504]) {
  test(`responsive navigation retries a transient HTTP ${status} and recovers`, async () => {
    const statuses = [status, 200];
    const waits = [];
    const page = {
      async goto() { return response(statuses.shift()); },
      async waitForTimeout(ms) { waits.push(ms); },
    };
    const result = await gotoWithRetry(page, 'https://example.com', { retryDelays: [10, 20] });
    assert.equal(result.status(), 200);
    assert.deepEqual(waits, [10]);
  });
}

test('responsive navigation keeps a persistent 504 as a failure', async () => {
  let calls = 0;
  const page = {
    async goto() { calls++; return response(504); },
    async waitForTimeout() {},
  };
  const result = await gotoWithRetry(page, 'https://example.com', { retryDelays: [10, 20] });
  assert.equal(result.status(), 504);
  assert.equal(calls, 3);
});

test("the audit stops when three pages in a row give no usable answer, and says what the last one did", async () => {
  // One entry per page: a status, an error, or [status, milliseconds].
  const run = async (pages) => {
    let clock = 0; const lines = [];
    const load = pageLoader({
      log: (line) => lines.push(line), now: () => clock,
      goto: async () => { const [answer, took] = [pages.shift()].flat(); clock += took ?? 900; if (answer instanceof Error) throw answer; return response(answer); },
    });
    const statuses = [];
    try { while (pages.length) statuses.push((await load({ async waitForTimeout() {} }, "https://example.com/a"))?.status() ?? null); }
    catch (error) { return { statuses, lines, stopped: error instanceof MachineLeftOut ? error.message : error }; }
    return { statuses, lines, stopped: false };
  };
  assert.deepEqual(await run([200, 200, 404, 200]), { statuses: [200, 200, 404, 200], lines: [], stopped: false });
  const refused = new Error("page.goto: net::ERR_CONNECTION_TIMED_OUT\nCall log: …");
  const blocked = await run([200, 429, refused, [200, 37_000], 200]);
  assert.deepEqual(blocked.statuses, [200, 429, null]);
  assert.match(blocked.stopped, /^3 pages in a row gave no usable answer, the last one https:\/\/example\.com\/a: slow \(37 s\)$/);
  assert.deepEqual(blocked.lines.map((line) => line.replace("https://example.com/a: ", "")), ["HTTP 429 after every retry (1 s)", "page.goto: net::ERR_CONNECTION_TIMED_OUT (1 s)", "slow (37 s)"]);
  assert.equal((await run([refused, refused, 200, refused, refused, 200])).stopped, false, "a page that opens starts the count again");
});
