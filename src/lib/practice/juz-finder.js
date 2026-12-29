// Which juz is a page or a surah in? The 604-page Madinah print. The surahs were worked out from the page and juz numbers of the
// Quran.com data (28 Dec 2026); tests/article-practice.test.mjs checks them against the table of the thirty juz.
import { JUZ_STARTS, MUSHAF_PAGES } from "../juz.js";

/** Surah, first page, first juz, last juz where it is another one. */
export const SURAHS = [
  ["Al-Fatihah", 1, 1], ["Al-Baqarah", 2, 1, 3], ["Al Imran", 50, 3, 4], ["An-Nisa", 77, 4, 6],
  ["Al-Maidah", 106, 6, 7], ["Al-Anam", 128, 7, 8], ["Al-Araf", 151, 8, 9], ["Al-Anfal", 177, 9, 10],
  ["At-Tawbah", 187, 10, 11], ["Yunus", 208, 11], ["Hud", 221, 11, 12], ["Yusuf", 235, 12, 13], ["Ar-Rad", 249, 13],
  ["Ibrahim", 255, 13], ["Al-Hijr", 262, 14], ["An-Nahl", 267, 14], ["Al-Isra", 282, 15], ["Al-Kahf", 293, 15, 16],
  ["Maryam", 305, 16], ["Taha", 312, 16], ["Al-Anbiya", 322, 17], ["Al-Hajj", 332, 17], ["Al-Muminun", 342, 18],
  ["An-Nur", 350, 18], ["Al-Furqan", 359, 18, 19], ["Ash-Shuara", 367, 19], ["An-Naml", 377, 19, 20],
  ["Al-Qasas", 385, 20], ["Al-Ankabut", 396, 20, 21], ["Ar-Rum", 404, 21], ["Luqman", 411, 21],
  ["As-Sajdah", 415, 21], ["Al-Ahzab", 418, 21, 22], ["Saba", 428, 22], ["Fatir", 434, 22], ["Ya-Sin", 440, 22, 23],
  ["As-Saffat", 446, 23], ["Sad", 453, 23], ["Az-Zumar", 458, 23, 24], ["Ghafir", 467, 24],
  ["Fussilat", 477, 24, 25], ["Ash-Shura", 483, 25], ["Az-Zukhruf", 489, 25], ["Ad-Dukhan", 496, 25],
  ["Al-Jathiyah", 499, 25], ["Al-Ahqaf", 502, 26], ["Muhammad", 507, 26], ["Al-Fath", 511, 26],
  ["Al-Hujurat", 515, 26], ["Qaf", 518, 26], ["Adh-Dhariyat", 520, 26, 27], ["At-Tur", 523, 27],
  ["An-Najm", 526, 27], ["Al-Qamar", 528, 27], ["Ar-Rahman", 531, 27], ["Al-Waqiah", 534, 27], ["Al-Hadid", 537, 27],
  ["Al-Mujadilah", 542, 28], ["Al-Hashr", 545, 28], ["Al-Mumtahanah", 549, 28], ["As-Saf", 551, 28],
  ["Al-Jumuah", 553, 28], ["Al-Munafiqun", 554, 28], ["At-Taghabun", 556, 28], ["At-Talaq", 558, 28],
  ["At-Tahrim", 560, 28], ["Al-Mulk", 562, 29], ["Al-Qalam", 564, 29], ["Al-Haqqah", 566, 29],
  ["Al-Maarij", 568, 29], ["Nuh", 570, 29], ["Al-Jinn", 572, 29], ["Al-Muzzammil", 574, 29],
  ["Al-Muddaththir", 575, 29], ["Al-Qiyamah", 577, 29], ["Al-Insan", 578, 29], ["Al-Mursalat", 580, 29],
  ["An-Naba", 582, 30], ["An-Naziat", 583, 30], ["Abasa", 585, 30], ["At-Takwir", 586, 30], ["Al-Infitar", 587, 30],
  ["Al-Mutaffifin", 587, 30], ["Al-Inshiqaq", 589, 30], ["Al-Buruj", 590, 30], ["At-Tariq", 591, 30],
  ["Al-Ala", 591, 30], ["Al-Ghashiyah", 592, 30], ["Al-Fajr", 593, 30], ["Al-Balad", 594, 30],
  ["Ash-Shams", 595, 30], ["Al-Layl", 595, 30], ["Ad-Duha", 596, 30], ["Ash-Sharh", 596, 30], ["At-Tin", 597, 30],
  ["Al-Alaq", 597, 30], ["Al-Qadr", 598, 30], ["Al-Bayyinah", 598, 30], ["Az-Zalzalah", 599, 30],
  ["Al-Adiyat", 599, 30], ["Al-Qariah", 600, 30], ["At-Takathur", 600, 30], ["Al-Asr", 601, 30],
  ["Al-Humazah", 601, 30], ["Al-Fil", 601, 30], ["Quraysh", 602, 30], ["Al-Maun", 602, 30], ["Al-Kawthar", 602, 30],
  ["Al-Kafirun", 603, 30], ["An-Nasr", 603, 30], ["Al-Masad", 603, 30], ["Al-Ikhlas", 604, 30],
  ["Al-Falaq", 604, 30], ["An-Nas", 604, 30],
];

// On these pages a juz ends above the line on which the next one begins.
const SHARED = new Set([62, 121, 201, 502]);
const lastPage = (juz) => (juz === 30 ? MUSHAF_PAGES : JUZ_STARTS[juz][2] - (SHARED.has(JUZ_STARTS[juz][2]) ? 0 : 1));

/** What to say about a page from 1 to 604, or null. */
export function pagePlace(page) {
  if (!Number.isInteger(page) || page < 1 || page > MUSHAF_PAGES) return null;
  const juz = JUZ_STARTS.findLastIndex(([, , start]) => start <= page) + 1, [surah, verse, start] = JUZ_STARTS[juz - 1], end = lastPage(juz), left = end - page;
  if (page === start) return { juz, text: `It begins on page ${page}, with ${surah} ${verse}, and runs to page ${end}.${SHARED.has(page) ? ` The lines above that ayah still belong to juz ${juz - 1}.` : ""}` };
  return { juz, text: `It runs from page ${start} to page ${end}. ${left ? `After page ${page} there ${left === 1 ? "is one page" : `are ${left} pages`} left.` : `Page ${page} is its last page.`}` };
}

/** What to say about a surah from 1 to 114, or null. */
export function surahPlace(number) {
  const row = SURAHS[number - 1];
  if (!row) return null;
  const [name, page, juz, last = juz] = row;
  return { juz, text: `${name} begins on page ${page}${last === juz ? "" : ` and ends in juz ${last}`}.` };
}
