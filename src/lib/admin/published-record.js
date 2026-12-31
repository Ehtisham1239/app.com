import { locationFromCmsSlug } from "../locations.js";
import { withPlaceGuide } from "../place-guides/index.js";

/**
 * A CMS row as the public page shows it. A place page whose text box is empty shows its built-in local guide
 * (src/lib/place-guides), so the SEO checklist must read that guide, not the empty box: reading the empty box
 * reported "0 words" on pages that show 300-460 words, and staff (or an assistant working through the list)
 * then replaced a page's own guide with a short general text. `place_guide` tells the screen the text came from
 * the guide.
 */
export function asPublished(record) {
  const place = record?.slug ? locationFromCmsSlug(record.slug) : null;
  if (!place) return record;
  const shown = withPlaceGuide(record, place.country.slug, place.city?.slug);
  return shown === record ? record : { ...shown, place_guide: true };
}
