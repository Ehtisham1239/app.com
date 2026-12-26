// Links a verse or hadith named in an article to its source, so a reader can open it, hear it and check it.
// The editor writes "(96:1)" or "Sahih al-Bukhari 5027"; nothing is stored in the CMS.
// Number of ayahs in each surah (Hafs, 6,236 in all): a reference that does not exist gets no link.
const AYAHS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];

// A verse is written "(96:1)", "Qur’an 73:4" or after the name of its surah, "al-Fatihah 1:5". A bare "4:30" is a lesson time.
const SURAH_NAME = "(?:Qur[’']?an|Surah [A-Z][\\w’'-]+|[Aa](?:l|n|r|s|sh|t|d|dh|z)-[A-Z][\\w’']+(?: [A-Z][\\w’']+)?|Al Imran|Ta-Ha|Ya-Sin|Hud|Yusuf|Ibrahim|Maryam|Luqman|Saba|Fatir|Sad|Ghafir|Fussilat|Muhammad|Qaf|Nuh)";
const VERSE = new RegExp(`(\\((?:${SURAH_NAME} )?|\\b${SURAH_NAME} )(\\d{1,3}):(\\d{1,3})(?:([–-])(\\d{1,3}))?(?!\\d|:|\\s?[ap]\\.?m)`, "g");
const HADITH = /\b(Sahih al-Bukhari|Sahih Muslim|Sunan Abi Dawud|Jami[‘’'`]? at-Tirmidhi|Sunan an-Nasa[’'`]?i|Sunan Ibn Majah) (\d{1,4}[a-z]?)\b/g;
const COLLECTIONS = [[/Bukhari/, "bukhari"], [/Muslim/, "muslim"], [/Dawud/, "abudawud"], [/Tirmidhi/, "tirmidhi"], [/Nasa/, "nasai"], [/Majah/, "ibnmajah"]];

export function verseUrl(surah, ayah, last) {
  const count = AYAHS[surah - 1];
  if (!count || ayah < 1 || ayah > count || (last && (last <= ayah || last > count))) return null;
  return `https://quran.com/${surah}/${ayah}${last ? `-${last}` : ""}`;
}
export const hadithUrl = (collection, number) => {
  const [, slug] = COLLECTIONS.find(([name]) => name.test(collection)) ?? [];
  return slug ? `https://sunnah.com/${slug}:${number}` : null;
};
const link = (href, words, label) => `<a href="${href}" class="source-link" target="_blank" rel="noopener noreferrer" title="${label}">${words}</a>`;

/** Call with cleaned article HTML. Each source is linked where it is named first; text that is already a link stays as it is. */
export function linkSources(html = "") {
  const seen = new Set([...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)].map(([, href]) => href)); // an editor may have linked it already
  let inside = 0; // inside a link or a heading
  const once = (href, words, label) => {
    if (!href || seen.has(href)) return words;
    seen.add(href);
    return link(href, words, label);
  };
  return html.replace(/<[^>]*>|[^<]+/g, (piece) => {
    if (/^<(?:a|h[1-6])\b/i.test(piece)) { inside++; return piece; }
    if (/^<\/(?:a|h[1-6])>/i.test(piece)) { inside = Math.max(0, inside - 1); return piece; }
    if (inside || piece.startsWith("<")) return piece;
    return piece
      .replace(VERSE, (_, before, surah, ayah, dash = "", last = "") => before + once(verseUrl(+surah, +ayah, +last), `${surah}:${ayah}${dash}${last}`, `Quran ${surah}:${ayah}${dash}${last} on Quran.com`))
      .replace(HADITH, (words, collection, number) => once(hadithUrl(collection, number), words, `${words} on Sunnah.com`));
  });
}
