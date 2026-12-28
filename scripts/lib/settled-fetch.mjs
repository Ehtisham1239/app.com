// The site keeps a page for an hour. After that the first request still gets the old copy and only starts a new one; the next request
// gets the new copy. A text changed with SQL, not in the admin panel, would be missed here or announced with its old date.
import { setTimeout as pause } from "node:timers/promises";

/** Reads a page of the site and, when the answer is an old copy, waits for the new one and reads it again. */
export async function fetchSettled(url, { fetcher = fetch, wait = 5000, timeout = 20000, ...init } = {}) {
  const read = () => fetcher(url, { ...init, signal: AbortSignal.timeout(timeout) });
  const first = await read();
  if (["HIT", "MISS"].includes(first.headers.get("x-nextjs-cache"))) return first;
  await first.arrayBuffer();
  await pause(wait);
  return read();
}
