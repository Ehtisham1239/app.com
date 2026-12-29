// How long the Quran takes at a reader's own speed. The sums are the ones of the tables in
// /blog/how-long-does-it-take-to-read-the-quran, and tests/article-practice.test.mjs compares both.
import { MUSHAF_PAGES } from "../juz.js";

/** Al-Mulk has 333 words and the Quran 77,428. */
export const MULKS_IN_THE_QURAN = 232;
const PAGES_IN_A_JUZ = 20;

/** Minutes for the whole Quran and for one juz, and the days it takes at so many minutes a day. */
export function readingTime(minutes, measure, daily) {
  if (!(minutes > 0)) return null;
  const mulk = measure === "mulk", juz = mulk ? (minutes * MULKS_IN_THE_QURAN) / 30 : minutes * PAGES_IN_A_JUZ;
  const exact = minutes * (mulk ? MULKS_IN_THE_QURAN : MUSHAF_PAGES);
  return { whole: juz * 30, juz, days: daily > 0 ? Math.ceil(exact / daily) : null, inAMonth: Math.ceil(exact / 30) };
}

/** 40 minutes, 1 hour 17 minutes, 19½ hours. From ten hours on it is rounded to the half hour. */
export function duration(minutes) {
  const unit = (n, name) => `${n} ${name}${n === 1 ? "" : "s"}`;
  if (minutes >= 600) { const halves = Math.round(minutes / 30); return `${Math.floor(halves / 2)}${halves % 2 ? "½" : ""} hours`; }
  const whole = Math.max(1, Math.round(minutes)), hours = Math.floor(whole / 60), rest = whole % 60;
  return [hours && unit(hours, "hour"), rest && unit(rest, "minute")].filter(Boolean).join(" ");
}
