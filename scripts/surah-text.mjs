// Writes the Quran text of the surahs that have a page of their own to src/lib/surahs/text.json, copied sign by sign, with the
// meaning of each ayah in English.
//   node scripts/surah-text.mjs quran.json api.json en.pickthall
// quran.json    dist/quran.json of the npm package "quran-json": the Hafs text of the Noble Quran Encyclopedia (quranenc.com)
// api.json      [{ verse_key, text_uthmani, page_number, juz_number }] from the public API of Quran.com, the second opinion
// en.pickthall  https://tanzil.net/trans/en.pickthall: "The Meaning of the Glorious Koran" by Marmaduke Pickthall (1930). He died in
//               1936 and the book is in the public domain in the UK, Canada, Australia and, since 1 January 2026, in the USA.
// Nothing is written unless both Arabic texts agree letter by letter in every ayah. None of these files is in the repository.
import { readFileSync, writeFileSync } from "node:fs";
import { PASSAGES, SURAH_NUMBERS } from "../src/lib/surahs/numbers.js";

const [quranPath, apiPath, englishPath] = process.argv.slice(2);
if (!quranPath || !apiPath || !englishPath) { console.error("Usage: node scripts/surah-text.mjs quran.json api.json en.pickthall"); process.exit(2); }
const quran = JSON.parse(readFileSync(quranPath, "utf8")), api = new Map(JSON.parse(readFileSync(apiPath, "utf8")).map((verse) => [verse.verse_key, verse]));
const english = new Map([...readFileSync(englishPath, "utf8").matchAll(/^(\d+)\|(\d+)\|(.+)$/gm)].map(([, surah, ayah, meaning]) => [`${surah}:${ayah}`, meaning.trim()]));
// Two slips of the digital copy that the printed book does not have.
for (const [key, slip, print] of [["18:31", "upon throne therein", "upon thrones therein"], ["100:1", "snorting courses", "snorting coursers"]]) {
  if (!english.get(key).includes(slip)) throw new Error(`${key}: the copy no longer has "${slip}"`);
  english.set(key, english.get(key).replace(slip, print));
}

// The two files write some things differently: the shape of a sukoon, the shifted strokes of a tanween, a tanween before a ba, the
// dots of a last ya, a hamza over a long alif, the joining line, spaces, and the pause signs, which changed between two editions of
// the Madinah print. Letters and vowels must be the same.
const TANWEEN = { "\u064e": "\u064b", "\u064f": "\u064c", "\u0650": "\u064d" };
const letters = (text) => text.replace(/([\u064e-\u0650])[\u06e2\u06ed]/g, (_, vowel) => TANWEEN[vowel])
  .replace(/\u0657/g, "\u064b").replace(/\u065e/g, "\u064c").replace(/\u0656/g, "\u064d")
  .replace(/\u0640?(?:\u0654\u064e|\u064e\u0654)\u0627/g, "أ\u0653")
  .replace(/[\u0652\u06e1\u0640\u06d6-\u06ed\s\u200d\u2009]/g, (sign) => (/[\u06e5\u06e6]/.test(sign) ? sign : ""))
  .replace(/\u0649(?!\u0670)/g, "\u064a");

// In 56:23 and 80:37 the first file sets a hamza under a waw and a ya. Quran.com writes the letters ؤ and ئ, which the rules can read.
const seats = (text) => text.replace(/و\u0655/g, "ؤ").replace(/[يى]\u0655/g, "ئ");

// The first file is written for the fonts of the King Fahd Complex, which draw the open tanween from three signs that mean something
// else in Unicode. The text is kept with the signs Unicode has for it, so that every font shows the strokes of the print.
const openTanween = (text) => text.replace(/\u0657/g, "\u08f0").replace(/\u065e/g, "\u08f1").replace(/\u0656/g, "\u08f2");

const out = {}, wrong = [];
const take = (number, from = 1, to = Infinity) => quran[number - 1].verses.map((verse, i) => [verse, `${number}:${i + 1}`]).slice(from - 1, to)
  .map(([verse, key]) => {
    const other = api.get(key), text = seats(verse.text.replace(/[\u200d\u2009]/g, "").replace(/\s+/g, " ").trim());
    if (letters(text) !== letters(other.text_uthmani)) wrong.push([key, letters(text), letters(other.text_uthmani)]);
    return { text: openTanween(text), en: english.get(key), page: other.page_number, juz: other.juz_number };
  });
for (const number of SURAH_NUMBERS) out[number] = take(number);
for (const key of PASSAGES) { const [surah, from, to = from] = key.split(/[:-]/).map(Number); out[key] = take(surah, from, to); }
if (wrong.length) { console.error(`${wrong.length} ayahs differ`); for (const [key, a, b] of wrong.slice(0, 12)) { console.error(key, "\n ", a, "\n ", b); const at = [...a].findIndex((c, i) => c !== [...b][i]); console.error("  first difference at", at, [...a].slice(at, at + 4).map((c) => c.codePointAt(0).toString(16)), [...b].slice(at, at + 4).map((c) => c.codePointAt(0).toString(16))); } process.exit(1); }
writeFileSync(new URL("../src/lib/surahs/text.json", import.meta.url), `${JSON.stringify(out, null, 1)}\n`);
console.log(Object.entries(out).map(([number, verses]) => `${number}: ${verses.length} ayahs, pages ${verses[0].page}-${verses.at(-1).page}`).join("\n"));
