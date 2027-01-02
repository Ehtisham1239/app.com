// The English a page is written for, as a BCP 47 tag: the hreflang of its market hub (src/lib/locations.js) and the
// lang of its content (location pages set <div lang>). 2 Jan 2027: the page schema said en-GB everywhere, also on the US,
// Australian, Canadian and UAE pages whose hreflang names their own English.
export const MARKET_LANGUAGES = {
  "united-states": "en-US",
  "united-kingdom": "en-GB",
  canada: "en-CA",
  australia: "en-AU",
  "united-arab-emirates": "en-AE",
};

export const DEFAULT_LANGUAGE = "en-GB";

/** The language tag of a market (country slug), en-GB for every other place. */
export const marketLanguage = (countrySlug) => MARKET_LANGUAGES[countrySlug] ?? DEFAULT_LANGUAGE;

/** Open Graph writes the same tag with an underscore. */
export const ogLocale = (language) => String(language || DEFAULT_LANGUAGE).replace("-", "_");

// Words in an article's address that name one market. An article about the USA is written in US English (the editor's
// spelling rule), so its schema and Open Graph say so; an article for everyone stays en-GB.
const ARTICLE_MARKETS = [
  ["united-states", /(?:^|-)(?:usa|us|america|american|united-states)(?:-|$)/],
  ["australia", /(?:^|-)(?:australia|australian|sydney|melbourne|brisbane|perth|adelaide)(?:-|$)/],
  ["canada", /(?:^|-)(?:canada|canadian|toronto|ontario)(?:-|$)/],
  ["united-arab-emirates", /(?:^|-)(?:uae|emirates|dubai|abu-dhabi|sharjah)(?:-|$)/],
  ["united-kingdom", /(?:^|-)(?:uk|britain|british|england|london|scotland|wales)(?:-|$)/],
];

/** The market an article is written for, from its address; null for an article for everyone. */
export function articleMarket(slug = "") {
  const found = ARTICLE_MARKETS.find(([, pattern]) => pattern.test(String(slug).toLowerCase()));
  return found ? found[0] : null;
}

export const articleLanguage = (slug) => marketLanguage(articleMarket(slug));
