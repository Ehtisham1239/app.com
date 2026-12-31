import { SITE_URL } from "@/lib/config";
import { BRAND_NAME, canonicalUrl } from "@/lib/seo";
import imageManifest from "@/lib/image-manifest.json";
import cmsImageManifest from "@/lib/cms-image-manifest.json";

const publicImages = [...imageManifest, ...cmsImageManifest];
import { heroArt } from "./hero-art";
export function publicImageUrl(src) {
  if (!src) return undefined;
  const image = publicImages.find(item => item.url === src || item.storage_url === src || item.previous_urls?.includes(src));
  return image ? `${SITE_URL}${image.url}` : src;
}
const TITLE_SUFFIX = " · Online Quran College";
const SHORT_SUFFIX = " · OQC";
// Any brand ending an editor typed ("| Online Quran College", "- OQC", "· OQC" …).
const BRAND_SUFFIX = /\s*[|·–—-]\s*(?:Online Quran College|OQC)\s*$/i;
// One title format site-wide: "<topic> · Online Quran College". Search results cut titles
// at roughly 60 characters, so the brand shortens to "OQC" and then drops when the topic
// is long. Returned as absolute titles so the layout template does not add it twice.
export function fitTitle(seoTitle, plainTitle) {
  const topic = String(seoTitle || plainTitle || "").replace(BRAND_SUFFIX, "").trim();
  if (!topic) return seoTitle || plainTitle;
  // A topic that already names the brand ("About Online Quran College") gets no suffix.
  if (/Online Quran College|\bOQC\b/i.test(topic)) return { absolute: topic };
  if ((topic + TITLE_SUFFIX).length <= 60) return { absolute: topic + TITLE_SUFFIX };
  if ((topic + SHORT_SUFFIX).length <= 60) return { absolute: topic + SHORT_SUFFIX };
  return { absolute: topic };
}

export function contentMetadata(record, { path, title, description, type = "website", locale = "en_GB", languages }) {
  const canonical = canonicalUrl(record.canonical_url, path, SITE_URL);
  const displayTitle = record.seo_title || title || record.title;
  const cover = publicImageUrl(record.cover_url || heroArt(path, title || record.title || displayTitle).src);
  const coverAsset = publicImages.find(item => `${SITE_URL}${item.url}` === cover);
  const coverAlt = coverAsset?.replacesLegacyVisual ? coverAsset.alt : (record.cover_alt || coverAsset?.alt || displayTitle);
  return {
    title: fitTitle(record.seo_title, title || record.title),
    description,
    alternates: { canonical, ...(languages && !record.seo_noindex ? { languages } : {}), types: { "application/rss+xml": [{ url: "/blog/feed.xml", title: "Online Quran College articles" }] } },
    robots: { index: !record.seo_noindex, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1, googleBot: { index: !record.seo_noindex, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type, siteName: BRAND_NAME, locale, title: displayTitle, description, url: canonical, images: cover ? [{ url: cover, alt: coverAlt, ...(coverAsset ? { width: coverAsset.width, height: coverAsset.height } : {}) }] : [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: BRAND_NAME }], ...(type === "article" ? { publishedTime: record.published_at, modifiedTime: record.updated_at } : {}) },
    twitter: { card: "summary_large_image", title: displayTitle, description, images: [{ url: cover || `${SITE_URL}/opengraph-image`, alt: cover ? coverAlt : BRAND_NAME }] },
  };
}
