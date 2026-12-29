// The search box on /locations. It looks through every country, city and US state that has a page.
const ALIASES = { "/locations/united-kingdom": "uk britain england scotland wales", "/locations/united-states": "usa us america", "/locations/australia": "aus", "/locations/united-arab-emirates": "uae emirates" };

/** Builds the search text of each place once and returns the search itself, so typing stays quick. */
export function placeSearch(places) {
  const texts = places.map(({ name, country, path, also }) => `${name} ${country || ""} ${also || ""} ${ALIASES[path] || ""}`.toLocaleLowerCase());
  return (query) => {
    const term = query.trim().toLocaleLowerCase();
    return term ? places.filter((place, index) => texts[index].includes(term)) : [];
  };
}
