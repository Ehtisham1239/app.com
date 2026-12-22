import test from "node:test";
import assert from "node:assert/strict";
import { isRetryableNetworkError, withRetry } from "../scripts/lib/fetch-retry.mjs";

const connectTimeout = () => Object.assign(new TypeError("fetch failed"), {
  cause: Object.assign(new AggregateError([Object.assign(new Error("connect ETIMEDOUT"), { code: "ETIMEDOUT" })]), { code: "ETIMEDOUT" }),
});
const quiet = { sleep: async () => {}, log: () => {} };

test("a connect timeout is retried and the later response is returned", async () => {
  let calls = 0;
  const fetch = withRetry(async () => { calls++; if (calls < 4) throw connectTimeout(); return new Response("ok"); }, quiet);
  assert.equal(await (await fetch("https://example.test/")).text(), "ok");
  assert.equal(calls, 4);
});

test("it gives up after the last attempt with the original error", async () => {
  let calls = 0;
  const fetch = withRetry(async () => { calls++; throw connectTimeout(); }, quiet);
  await assert.rejects(fetch("https://example.test/"), error => isRetryableNetworkError(error));
  assert.equal(calls, 4);
});

test("HTTP error statuses, aborts and POST requests are never retried", async () => {
  let calls = 0;
  const status = withRetry(async () => { calls++; return new Response("", { status: 503 }); }, quiet);
  assert.equal((await status("https://example.test/")).status, 503);
  const abort = withRetry(async () => { calls++; throw new DOMException("timed out", "TimeoutError"); }, quiet);
  await assert.rejects(abort("https://example.test/"));
  const post = withRetry(async () => { calls++; throw connectTimeout(); }, quiet);
  await assert.rejects(post("https://example.test/", { method: "POST" }));
  assert.equal(calls, 3);
});

test("a retry gets a fresh deadline instead of the caller's spent signal", async () => {
  const signals = [];
  const spent = AbortSignal.abort();
  const fetch = withRetry(async (_url, init) => { signals.push(init.signal); if (signals.length === 1) throw connectTimeout(); return new Response("ok"); }, quiet);
  await fetch("https://example.test/", { signal: spent });
  assert.equal(signals[0], spent);
  assert.equal(signals[1].aborted, false);
});
