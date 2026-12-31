import { ARTICLE_CARDS } from "./article-cards.js";
import { plateVisual } from "./plates.js";
import { isAcademicCourse } from "./academic.js";
import { slugify } from "./format.js";

// Scenes made with an image generator in October 2026. The files stay on the server for old links, but every page shows a
// lesson plate instead until an editor uploads a picture of their own (owner, 25 Dec 2026: the site should look less like AI).
const RETIRED = /\/images\/(?:learning|islamic|blog-20261028)\/|\/media\/(?:regenerated|visuals)\/2026-10\//;

function ownCover(record) {
  const src = record.cover_url?.trim();
  return src && !RETIRED.test(src) ? { src, alt: record.cover_alt?.trim() || "" } : null;
}
// The same name always gives the same plate, and neighbours in a list rarely share one.
const pick = (names, slug) => names[[...slug].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % names.length];

const COURSES = {
  "noorani-qaida": "qaida-letters",
  "quran-nazara": "fatihah-page",
  "hifz-quran": "hifz-lines",
  "arabic-language": "arabic-root",
  "quran-translation": "word-by-word",
  "hadith-translation": "hadith-intentions",
};
export const courseVisual = (course) => ownCover(course) ?? plateVisual(isAcademicCourse(course) ? "school-board" : COURSES[course.slug] ?? "letters-to-ayah");

// What an article is about decides its plate. The first line that fits wins, so the narrow topics come first.
const TOPICS = [
  [/time-zones?\b|uae-families/, null], // the clocks of the country named in the title or address
  [/hifz|memori[sz]|sabaq/, ["hifz-lines", "juz-amma"]],
  [/sibling|multiple-children/, ["siblings"]],
  [/fees|cost|pricing/, ["fees-list"]],
  [/progress|feedback|monitor/, ["progress-report", "feedback-slip"]],
  [/setup|accessib/, ["lesson-setup"]],
  [/trial|enrol|questions/, ["trial-questions"]],
  [/teacher|tutor|academy|mosque/, ["teacher-questions", "hadith-best", "zidni-ilma"]],
  [/tafseer|translation/, ["word-by-word"]],
  [/quranic-arabic|arabic-for/, ["arabic-root", "root-knowledge", "root-mercy"]],
  [/tajweed|recit|pronunciation|makharij/, ["tajweed-line", "tartil", "sound-pairs"]],
  [/qaida|cannot-read/, ["qaida-letters", "joining", "harakat"]],
  [/planner|routine|schedule|school|timings|flexible|busy|working/, ["week-plan"]],
  [/revert|new-muslim|beginner|myself|returning|starting/, ["iqra", "letters-to-ayah", "harakat"]],
  [/women/, ["fatihah-page", "tartil"]],
  [/kids|child|girls|boys|teen|what-age/, ["kids-letters", "qaida-letters", "joining"]],
  [/reading|read/, ["fatihah-page", "letters-to-ayah"]],
  [/adults?|students/, ["fatihah-page", "iqra", "tartil"]],
];
const CLOCKS = [[/usa|united-states/, "clock-usa"], [/canada/, "clock-canada"], [/australia/, "clock-australia"], [/uae|emirates/, "clock-uae"], [/uk|united-kingdom/, "clock-uk"], [/new-zealand/, "clock-newzealand"]];
const clock = (address) => CLOCKS.find(([place]) => place.test(address))?.[1] ?? "clock-europe";

export function topicVisual(title, path) {
  const normalTitle = slugify(title ?? "");
  const [, names] = TOPICS.find(([topic]) => topic.test(normalTitle)) ??
    TOPICS.find(([topic]) => topic.test(path)) ?? [null, ["letters-to-ayah", "zidni-ilma", "iqra"]];
  return plateVisual(names ? pick(names, path) : clock(`${normalTitle} ${path}`));
}
export function contentVisual(record) {
  const own = ownCover(record);
  const card = ARTICLE_CARDS[record.slug];
  if (card && (!own || own.src === "/images/plates/" + card.previous)) {
    return plateVisual("lesson-" + record.slug);
  }
  return own ?? topicVisual(record.title, record.slug ?? "");
}

const GUIDES = {
  about: "hadith-best",
  "learning-tajweed": "tajweed-line",
  "learning-quran-for-kids": "kids-letters",
  "learning-quran-for-adults": "letters-to-ayah",
  "learning-islamic-studies-for-kids": "hadith-intentions",
  "learning-female-quran-teacher": "teacher-questions",
  "learning-quran-for-reverts": "iqra",
};
/** Policies have no picture; guides and places get theirs when an editor has not uploaded one. */
export function pageVisual(page) {
  const own = ownCover(page);
  if (own) return own;
  if (page.slug?.startsWith("locations-")) return plateVisual(clock(page.slug));
  return GUIDES[page.slug] ? plateVisual(GUIDES[page.slug]) : null;
}
/** A row from the CMS with the picture the site shows for it, so pages, previews, structured data and the sitemap agree. */
export function withCover(row, visual) {
  if (!row) return row;
  const picture = visual(row);
  return { ...row, cover_url: picture?.src ?? null, cover_alt: picture?.alt ?? null };
}
/** The clock plate of a country, for previews in search and chat apps; the page itself draws its own clocks. */
export const placeVisual = (country) => plateVisual(clock(country.slug));
/** A picture an editor uploaded for a place page. Without one the page draws the clocks of the place. */
export const ownPlacePicture = (page, country) => (page?.cover_url && page.cover_url !== placeVisual(country).src ? { src: page.cover_url, alt: page.cover_alt } : null);
