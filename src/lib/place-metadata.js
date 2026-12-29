import { placeVisual } from "@/lib/covers";
import { locationCmsSlug, locationHeading, locationIndexRecord, locationLocale, locationPath, locationSearchIntro, locationSearchTitle } from "@/lib/locations";
import { withPlaceGuide } from "@/lib/place-guides";
import { SEARCH_INTENTS } from "@/lib/search-intent";
import { contentMetadata } from "@/lib/seo-metadata";
import { getPage } from "@/lib/site-data";

/** Title, description and picture of a country, city, state or region: from its CMS page, then its guide, then the shared wording. */
export async function placeMetadata(country, city, { state, languages, page: loaded } = {}) {
  const page = withPlaceGuide(loaded === undefined ? await getPage(locationCmsSlug(country, city)) : loaded, country.slug, city?.slug);
  const path = locationPath(country, city), image = placeVisual(country);
  return contentMetadata({
    ...locationIndexRecord(page),
    cover_url: page?.cover_url || image.src,
    cover_alt: page?.cover_url ? page.cover_alt : image.alt,
    seo_title: page?.seo_title || state?.seoTitle || locationSearchTitle(country, city),
  }, {
    path, languages, locale: locationLocale(country),
    title: state ? page?.title || state.title : locationHeading(country, city, page?.title),
    description: page?.seo_description || state?.seoDescription || SEARCH_INTENTS[path]?.description || SEARCH_INTENTS[path]?.intro || locationSearchIntro(country, city),
  });
}
