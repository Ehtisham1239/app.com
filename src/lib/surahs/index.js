// The surahs that have a page of their own under /surahs. The text and its meaning are in text.json (scripts/surah-text.mjs copied
// them); the rules, the counts and the reading in Latin letters are worked out from it. Only the notes in notes/ are written by hand:
//   description, intro  the line for search results and the sentence under the title
//   plain               what the surah says, in a few plain sentences. It is a summary and not a translation.
//   listen, learn, faqs what a teacher listens for, how to learn it, questions people ask
// [[4:3]] stands for the third word of the fourth ayah on the page and [[4:3-5]] for three words. The page puts the Arabic there, so no
// word of the Quran is ever typed. {{length}} and {{rules}} are written from the text. A hadith is named with its collection and number.
import { AYAH_RULES, partsOf, rulesOf } from "../ayah-rules.js";
import TEXT from "./text.json" with { type: "json" };
import { JUZ_AMMA_1 } from "./notes/juz-amma-1.js";
import { JUZ_AMMA_2 } from "./notes/juz-amma-2.js";
import { LAST_TEN_NOTES } from "./notes/last-ten.js";
import { LONG } from "./notes/long.js";
import { PASSAGES } from "./notes/passages.js";

export const SURAHS_PATH = "/surahs";
export const LAST_TEN_PATH = `${SURAHS_PATH}/last-10-surahs`;
export const SURAHS_UPDATED = "2026-12-30";
export const BISMILLAH = TEXT["1"][0];

export const wordsIn = (text) => text.split(" ").filter((word) => /[\u0621-\u064a\u0671]/.test(word));
/** The ayahs of a surah or a passage: [{ number, text, en, page, juz }]. In a passage `meanings` has the translation of each part. */
export const ayahsOf = ({ key, cuts }) => TEXT[key].map((ayah, i) => ({ number: Number(key.split(/[:-]/)[1] ?? 1) + i, ...ayah, ...(cuts ? { meanings: cutAt(ayah.en, cuts[i]) } : {}) }));
function cutAt(text, beginnings) {
  const places = beginnings.map((words) => text.indexOf(words));
  if (places.some((place, i) => place <= (places[i - 1] ?? 0))) throw new Error(`The translation has no "${beginnings[places.findIndex((place, i) => place <= (places[i - 1] ?? 0))]}" in this place`);
  return [0, ...places].map((from, i) => text.slice(from, places[i]).replace(/ -\s*$/, "").trim());
}
export const wordCount = (surah) => ayahsOf(surah).reduce((sum, { text }) => sum + wordsIn(text).length, 0);

const WORDS = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const inWords = (n) => WORDS[n] || String(n);
const capital = (text) => text[0].toUpperCase() + text.slice(1);
const ordinal = (n) => `${n}${[11, 12, 13].includes(n % 100) ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] ?? "th"}`;
const list = (items) => (items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : items[0]);

/** Every rule in the text with the places where it stands: Map(rule → [ayah number, …]). A single ayah is counted by its parts. */
export function countRules(ayahs) {
  const tally = new Map(Object.keys(AYAH_RULES).map((rule) => [rule, []]));
  for (const ayah of ayahs) partsOf(ayah.text).forEach((part, i) => { for (const { rule } of rulesOf(part)) tally.get(rule).push(ayahs.length === 1 ? i + 1 : ayah.number); });
  return new Map([...tally].filter(([, places]) => places.length));
}

const IN_A_SENTENCE = [
  [["izhar"], "clear noon (izhar)", "clear noons (izhar)"],
  [["ikhfa"], "hidden noon (ikhfa)", "hidden noons (ikhfa)"],
  [["iqlab"], "noon that becomes an m (iqlab)", "noons that become an m (iqlab)"],
  [["idgham-hum"], "noon that goes over into the next letter with a hum (idgham)", "noons that go over into the next letter with a hum (idgham)"],
  [["idgham"], "noon that is not heard at all (idgham without ghunnah)", "noons that are not heard at all (idgham without ghunnah)"],
  [["meem-ikhfa"], "hidden meem", "hidden meems"],
  [["meem-idgham"], "pair of meems read as one", "pairs of meems read as one"],
  [["ghunnah"], "doubled letter that you hold with a hum (ghunnah)", "doubled letters that you hold with a hum (ghunnah)"],
  [["qalqalah"], "echo (qalqalah)", "echoes (qalqalah)"],
  [["madd-muttasil", "madd-munfasil"], "long vowel before a hamza (madd of four or five counts)", "long vowels before a hamza (madd of four or five counts)"],
  [["madd-lazim"], "long vowel of six counts (madd lazim)", "long vowels of six counts (madd lazim)"],
];
function rulesSentence(surah) {
  const counts = countRules(ayahsOf(surah));
  const found = IN_A_SENTENCE.map(([rules, one, many]) => [rules.reduce((sum, rule) => sum + (counts.get(rule)?.length ?? 0), 0), one, many]).filter(([n]) => n).sort((a, b) => b[0] - a[0]);
  return `Counted with a stop at every ayah and every pause sign: ${list(found.map(([n, one, many]) => `${inWords(n)} ${n === 1 ? one : many}`))}.`;
}
function lengthSentence(surah) {
  const ayahs = ayahsOf(surah), [from, to] = [ayahs[0].page, ayahs.at(-1).page];
  return `${capital(inWords(ayahs.length))}, with ${wordCount(surah)} words. It is the ${ordinal(Number(surah.key))} surah, on ${from === to ? `page ${from}` : `pages ${from} ${to - from > 1 ? "to" : "and"} ${to}`} of the Madinah print.`;
}

function finish(note) {
  const surah = { say: `Surah ${note.name}`, title: `${note.popular} Transliteration, Meaning and Tajweed`, ...note };
  surah.faqs = note.faqs.map(([question, answer]) => [question, answer.replace("{{length}}", () => lengthSentence(surah)).replace("{{rules}}", () => rulesSentence(surah))]);
  return surah;
}

export const SURAHS = [...LONG, ...JUZ_AMMA_1, ...JUZ_AMMA_2, ...LAST_TEN_NOTES, ...PASSAGES].map(finish);
export const surahPath = (surah) => `${SURAHS_PATH}/${surah.slug}`;
export const surahBySlug = (slug) => SURAHS.find((surah) => surah.slug === slug) ?? null;
/** The ten surahs at the end of the Quran, in their order. */
export const LAST_TEN = SURAHS.filter(({ key }) => Number(key) >= 105);
/** The eight pages that stand next to this one in the list. */
export function neighbours(surah) {
  const at = SURAHS.indexOf(surah), from = Math.min(Math.max(0, at - 4), SURAHS.length - 9);
  return SURAHS.slice(from, from + 9).filter((other) => other !== surah);
}
