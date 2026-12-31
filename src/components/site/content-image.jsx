import { preload } from "react-dom";
import { getImageProps } from "next/image";
import manifest from "@/lib/image-manifest.json";
import cmsManifest from "@/lib/cms-image-manifest.json";

// CMS uploads in Supabase storage (often multi-megabyte PNGs) go through the
// Next image optimizer, which serves cached AVIF/WebP at the requested width.
const CMS_STORAGE = /^https:\/\/lgbwidraztavhhbnbfhr\.supabase\.co\/storage\/v1\/object\/public\//;

// One transparent point. A picture that is hidden on phones asks for this there, so a phone never downloads it and a wide
// screen can still load it at once (wideOnly, 29 Dec 2026).
const POINT = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

// Pre-encoded responsive files avoid runtime image transformation and reserve layout space.
export function ContentImage({ src, alt, className, sizes = "(max-width: 768px) 100vw, 900px", priority = false, wideOnly = false }) {
  const asset = manifest.find((item) => item.url === src || item.storage_url === src || item.previous_urls?.includes(src)) || cmsManifest.find(item => item.storage_url === src);
  if (!asset && typeof src === "string" && CMS_STORAGE.test(src)) {
    const { props } = getImageProps({ src, alt: alt ?? "", width: 1200, height: 800, sizes, quality: 75 });
    return <img {...props} data-oqc-image="" alt={props.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className={className} />;
  }
  // React preloads a priority <img> by itself, but not one inside <picture>, since it cannot know which source the
  // browser takes. Those pictures started loading only once the parser reached them: 690 ms of the 1.4 s LCP on /pricing
  // (PageSpeed mobile, 1 Jan 2027), on 74 pages. The hint names the same files, sizes and screen widths as the picture.
  const files = asset?.avif?.length > 0 ? asset.avif : asset?.variants;
  if (priority && files?.length) {
    const avif = files === asset.avif;
    preload(files[Math.min(1, files.length - 1)].url, {
      as: "image",
      ...(avif ? { type: "image/avif" } : {}),
      imageSrcSet: files.map((v) => `${v.url} ${v.width}w`).join(", "),
      imageSizes: sizes,
      fetchPriority: "high",
      ...(wideOnly ? { media: "(min-width: 1024px)" } : {}),
    });
  }
  // Keep the picture element in its native inline flow. A 100%-height wrapper
  // stretches to the whole grid column and leaves a large gap on contact pages.
  return <picture>
    {wideOnly && <source media="(max-width: 1023px)" srcSet={POINT} />}
    {asset?.avif?.length > 0 && <source type="image/avif" srcSet={asset.avif.map(v => `${v.url} ${v.width}w`).join(", ")} sizes={sizes} />}
    <img data-oqc-image="" data-image-kind={asset?.kind === "chart" ? "chart" : undefined} src={asset?.url || src} alt={asset?.replacesLegacyVisual ? asset.alt : (alt ?? asset?.alt ?? "")} width={asset?.width || 1200} height={asset?.height || 800}
    srcSet={asset ? asset.variants.map((v) => `${v.url} ${v.width}w`).join(", ") : undefined}
    sizes={asset ? sizes : undefined} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" className={className} />
  </picture>;
}
