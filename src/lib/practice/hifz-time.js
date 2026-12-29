// How long Hifz takes at a pace of the reader's own. Same sums as the table in the article: the Madinah print with 604 pages of
// 15 lines, and 20 pages to a juz. The table counts no breaks; here the reader can take weeks out of the year.
const LINES_A_PAGE = 15, PAGES_A_JUZ = 20, PAGES = 604;

export const PACES = [
  { key: "3", label: "3 lines", lines: 3 },
  { key: "5", label: "5 lines", lines: 5 },
  { key: "half", label: "Half a page", lines: LINES_A_PAGE / 2 },
  { key: "page", label: "One page", lines: LINES_A_PAGE },
];
export const GOALS = [
  { juz: 30, label: "The whole Quran" }, { juz: 15, label: "Half of it, 15 juz" }, { juz: 10, label: "Ten juz" }, { juz: 5, label: "Five juz" }, { juz: 1, label: "One juz, for example Juz Amma" },
];

/** lines: new lines on a day; days: such days in a week; juz: 1 to 30; weeksOff: weeks in a year without new lines. */
export function hifzTime({ lines, days, juz = 30, weeksOff = 0 }) {
  const week = lines * days, weeksOn = 52 - weeksOff;
  if (!(week > 0) || !(weeksOn > 0) || !(weeksOff >= 0)) return null;
  const pages = juz === 30 ? PAGES : juz * PAGES_A_JUZ, calendar = 52 / weeksOn;
  return {
    weeks: (pages * LINES_A_PAGE / week) * calendar,
    juzInWeeks: (PAGES_A_JUZ * LINES_A_PAGE) / week,
    // Half a juz is as fine as this gets.
    knownAfterAYear: Math.min(juz, Math.round(((week * weeksOn) / LINES_A_PAGE / PAGES_A_JUZ) * 2) / 2),
  };
}
/** Pages a day, if everything is to be recited once a week. */
export const revisionADay = (juz) => Math.max(1, Math.round((juz * PAGES_A_JUZ) / 7));

const many = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
/** "7 weeks", "9 months", "2 years and 4 months": as exact as such a sum can be. */
export function span(weeks) {
  if (weeks < 27) return many(Math.max(1, Math.round(weeks)), "week");
  const months = Math.round((weeks / 52) * 12), years = Math.floor(months / 12), rest = months % 12;
  if (months < 24) return many(months, "month");
  return rest ? `${many(years, "year")} and ${many(rest, "month")}` : many(years, "year");
}
/** 3.5 is "3½ juz". */
export const juzWords = (juz) => (juz ? `${Math.floor(juz) || ""}${juz % 1 ? "½" : ""} juz` : "less than half a juz");
