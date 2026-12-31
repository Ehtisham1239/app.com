import { SITE_URL } from "@/lib/config";
import { getLocation, locationCmsSlug, locationIndexRecord, marketHreflang } from "@/lib/locations";
import { getPage } from "@/lib/site-data";
import { shouldIncludeInSitemap } from "@/lib/seo";

/**
 * The hreflang set of the five market hubs, with only the hubs that are open to search. Every page in the set carries
 * the whole set, x-default (/locations) included: tags that do not point back are ignored by Google.
 * For a hub (currentSlug), nothing when that hub is itself closed to search. For /locations (no currentSlug),
 * nothing when fewer than two hubs are open.
 */
export async function indexableMarketLanguages(currentSlug = null, currentPage = null) {
  const alternates = await Promise.all(Object.entries(marketHreflang(SITE_URL)).map(async ([language, url]) => {
    if (language === "x-default") return [language, url];
    const path = new URL(url).pathname;
    const country = getLocation(path.split("/").at(-1));
    const page = country.slug === currentSlug ? currentPage : await getPage(locationCmsSlug(country));
    return shouldIncludeInSitemap(locationIndexRecord(page), path, SITE_URL)
      ? [language, url]
      : null;
  }));
  const entries = alternates.filter(Boolean);
  if (currentSlug) {
    return entries.some(([, url]) => url === `${SITE_URL}/locations/${currentSlug}`) ? Object.fromEntries(entries) : undefined;
  }
  return entries.filter(([language]) => language !== "x-default").length >= 2 ? Object.fromEntries(entries) : undefined;
}
