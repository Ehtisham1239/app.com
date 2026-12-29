import { SITE_URL } from "@/lib/config";
import { MOVED_ADDRESSES } from "@/lib/moved-addresses";

// A sitemap of addresses that redirect, for a few months only: see src/lib/moved-addresses.js.
export const dynamic = "force-static";

export function GET() {
  const urls = MOVED_ADDRESSES.map(([path, changed]) => `<url><loc>${SITE_URL}${path}</loc><lastmod>${changed}</lastmod></url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=0, s-maxage=3600" },
  });
}
