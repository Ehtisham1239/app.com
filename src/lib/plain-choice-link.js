// "/free-trial?country=Canada&currency=USD" is the trial form with two fields filled in, not another page. Search engines fetched one
// copy for each country, city, plan and course and listed them as addresses they could not index (owner, 29 Dec 2026). So no page
// shows them such an address: NavigationLink adds the choices when a visitor points at the link, and links written in the CMS
// lose them (cleanHtml). The form works out the country from the visitor's clock anyway.
const CHOICES = new Set(["country", "city", "currency", "plan", "course", "teacher", "lesson_date", "lesson_time", "lesson_timezone"]);

export function plainChoiceLink(href) {
  const [, page, query, hash = ""] = /^(\/(?:free-trial|pricing))\?([^#]*)(#.*)?$/.exec(href) ?? [];
  return page && [...new URLSearchParams(query).keys()].every((key) => CHOICES.has(key)) ? page + hash : href;
}
