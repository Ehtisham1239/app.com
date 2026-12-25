const WEB_PAGE_TYPES = new Set([
  "AboutPage",
  "CheckoutPage",
  "CollectionPage",
  "ContactPage",
  "FAQPage",
  "ItemPage",
  "MedicalWebPage",
  "ProfilePage",
  "QAPage",
  "SearchResultsPage",
  "WebPage",
]);

export function isWebPageIdentity(node, canonicalUrl) {
  const types = Array.isArray(node?.["@type"]) ? node["@type"] : [node?.["@type"]];
  if (!types.some((type) => WEB_PAGE_TYPES.has(type))) return false;
  if (typeof node?.url !== "string") return false;
  try {
    return new URL(node.url).href === new URL(canonicalUrl).href;
  } catch {
    return false;
  }
}

// Courses sold in several plans carry an AggregateOffer (lowPrice/highPrice); a single price stays an Offer.
function hasPricedOffer(offer) {
  if (!offer?.priceCurrency) return false;
  if (offer["@type"] !== "AggregateOffer") return offer.price != null;
  const low = Number(offer.lowPrice), high = Number(offer.highPrice);
  return offer.lowPrice != null && offer.highPrice != null && low > 0 && low <= high;
}

export function isCompleteCourse(node) {
  return Boolean(
    node?.name && node.description && node.provider
    && node.hasCourseInstance?.courseMode === "Online"
    && !node.startDate
    && (!node.offers || hasPricedOffer(node.offers)),
  );
}
