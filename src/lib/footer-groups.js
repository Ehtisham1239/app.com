// The footer's links, sorted by what they are about, so each column holds one kind of link (31 Dec 2026).
// The CMS keeps one "company" menu, and staff add country pages and guides to it; sorting by address keeps the
// footer in order whatever is added there.

const LEARN = /^\/(?:learn|surahs|glossary|quran-study|ramadan-2027)(?:[/?#]|$)/;
const COUNTRIES = /^\/locations(?:[/?#]|$)/;

/** Splits the company links into the College, Learn and Countries columns; the page of all countries comes last. */
export function splitCompanyLinks(links = []) {
  const college = [], learn = [], countries = [];
  for (const link of links) (COUNTRIES.test(link.href) ? countries : LEARN.test(link.href) ? learn : college).push(link);
  countries.sort((a, b) => (a.href === "/locations") - (b.href === "/locations"));
  return { college, learn, countries };
}
