// Retry for read-only fetches that fail before any HTTP response arrives (connect timeout,
// reset, DNS). GitHub-hosted runners sometimes time out connecting to the site's host
// (OQC SEO Read-Only Audit 11 and 15 Dec 2026, IndexNow 14 Dec 2026), while the same
// job passes on other days. HTTP statuses, aborts and non-GET/HEAD requests are never
// retried, so an access/rate wall or a real outage still fails the run.
const RETRYABLE_CODES = new Set([
  "ETIMEDOUT", "ECONNRESET", "ECONNREFUSED", "EAI_AGAIN", "EHOSTUNREACH", "ENETUNREACH",
  "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_SOCKET",
]);

export function isRetryableNetworkError(error) {
  if (!(error instanceof TypeError) || !error.cause) return false;
  const codes = [error.cause.code, ...(error.cause.errors || []).map(e => e?.code)];
  return codes.some(code => RETRYABLE_CODES.has(code));
}

export function withRetry(baseFetch, {
  // 17 and 18 Dec 2026: three tries 10 s and 30 s apart all timed out, so the host stays
  // unreachable from the runner for longer than that. Spread four tries over about 5 minutes.
  attempts = 4,
  delaysMs = [30_000, 90_000, 180_000],
  retryTimeoutMs = 30_000,
  sleep = ms => new Promise(done => setTimeout(done, ms)),
  log = message => console.warn(message),
} = {}) {
  return async function fetchWithRetry(input, init = {}) {
    const method = String(init.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
    if (method !== "GET" && method !== "HEAD") return baseFetch(input, init);
    for (let attempt = 1; ; attempt++) {
      try {
        return await baseFetch(input, init);
      } catch (error) {
        if (attempt >= attempts || !isRetryableNetworkError(error)) throw error;
        const wait = delaysMs[Math.min(attempt - 1, delaysMs.length - 1)];
        const url = input instanceof Request ? input.url : String(input);
        log(`fetch-retry: ${url} failed before a response (${error.cause?.code || "network"}); attempt ${attempt + 1}/${attempts} in ${wait / 1000}s`);
        await sleep(wait);
        // The caller's AbortSignal.timeout has mostly run out by now, so the retry gets its own.
        init = { ...init, signal: AbortSignal.timeout(retryTimeoutMs) };
      }
    }
  };
}
