import { readBoundedText } from "@/lib/site-health-fetch";
import { SITE_URL } from "@/lib/config";
import { htmlToMarkdown, markdownPathAllowed } from "@/lib/markdown-agent";

export const dynamic = "force-dynamic";

// Never cached by a CDN: the same address also serves HTML to browsers.
const HEADERS = { "Cache-Control": "no-store", Vary: "Accept", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff" };
const cache = new Map();
const TTL = 5 * 60 * 1000;
const MAX_HTML_BYTES = 3 * 1024 * 1024;

export async function GET(_request, { params }) {
  const { path = [] } = await params;
  // For "/" the rewrite (destination "/md") hands over ["md"] (observed on Next 16.4.6, home page checked again on 16.5.3); a direct hit on /md gives [] and
  // /md/index gives ["index"]. None of "md" and "index" is a real public page, so a lone one of them means the home page.
  const segments = path.filter(Boolean);
  const home = segments.length === 0 || (segments.length === 1 && (segments[0] === "md" || segments[0] === "index"));
  const pathname = home ? "/" : `/${segments.join("/")}`;
  if (!markdownPathAllowed(pathname)) return new Response("Not found", { status: 404, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
  const hit = cache.get(pathname);
  if (hit && Date.now() - hit.at < TTL) return new Response(hit.body, { headers: { ...HEADERS, "Content-Type": "text/markdown; charset=utf-8" } });
  let upstream;
  try {
    upstream = await fetch(`${SITE_URL}${pathname}`, { headers: { Accept: "text/html", "User-Agent": "OQC-Markdown/1.0" }, redirect: "manual", signal: AbortSignal.timeout(8000) });
  } catch {
    return new Response("Markdown copy unavailable", { status: 502, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
  }
  const type = upstream.headers.get("content-type") || "";
  if (upstream.status !== 200 || !type.includes("text/html")) {
    await upstream.body?.cancel().catch(() => {});
    return new Response("Not found", { status: upstream.status === 200 ? 502 : 404, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
  }
  let html;
  try {
    html = await readBoundedText(upstream, MAX_HTML_BYTES);
  } catch {
    return new Response("Markdown copy unavailable", { status: 502, headers: { ...HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
  }
  const body = htmlToMarkdown(html, { url: `${SITE_URL}${pathname === "/" ? "" : pathname}`, origin: SITE_URL });
  if (cache.size > 200) cache.clear();
  cache.set(pathname, { at: Date.now(), body });
  return new Response(body, { headers: { ...HEADERS, "Content-Type": "text/markdown; charset=utf-8" } });
}
