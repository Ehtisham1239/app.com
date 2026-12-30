import { lettersOf, tajweed } from "./tajweed.js";
import { latin } from "./latin.js";

// Names every Tajweed rule in a piece of Quran text and the words it stands in. The rules of noon, meem, ghunnah, qalqalah
// and madd come from tajweed.js, which was compared with a published annotation of the whole Quran. The end of the text counts as a stop.

/** Text as it is printed on the page: no pause signs, no sign for a stop. */
const clean = (text) => text.replace(/[\u06d6-\u06db]/g, "").trim();

/** One line for each rule: what the reader does, and the guide that explains it. */
export const AYAH_RULES = {
  izhar: { name: "Izhar", does: "Say the noon clearly, without a hum", href: "/blog/izhar-letters", colour: "clear" },
  ikhfa: { name: "Ikhfa", does: "Hide the noon in a hum of two counts", href: "/blog/ikhfa-letters", colour: "nasal" },
  iqlab: { name: "Iqlab", does: "Read the noon as an m, with a hum", href: "/blog/iqlab-letter-and-examples", colour: "nasal" },
  "idgham-hum": { name: "Idgham with ghunnah", does: "Let the noon go over into the next letter, with a hum", href: "/blog/idgham-letters", colour: "nasal" },
  idgham: { name: "Idgham without ghunnah", does: "Leave the noon out and double the lam or ra", href: "/blog/idgham-letters", colour: "merged" },
  "meem-ikhfa": { name: "Ikhfa of the meem", does: "Close the lips lightly and hum before the ba", href: "/blog/tajweed-rules-for-beginners#section-2-meem-sakinah", colour: "nasal" },
  "meem-idgham": { name: "Idgham of the meem", does: "Join two meems into one and hum", href: "/blog/tajweed-rules-for-beginners#section-2-meem-sakinah", colour: "nasal" },
  ghunnah: { name: "Ghunnah", does: "Hold the doubled noon or meem for two counts", href: "/blog/tajweed-rules-for-beginners#section-4-ghunnah", colour: "nasal" },
  qalqalah: { name: "Qalqalah", does: "Let the letter echo", href: "/blog/qalqalah-letters", colour: "echo" },
  "madd-muttasil": { name: "Madd muttasil", does: "Stretch four or five counts: a hamza follows in the same word", href: "/blog/tajweed-rules-for-beginners#section-5-the-natural-madd", colour: "stretch" },
  "madd-munfasil": { name: "Madd munfasil", does: "Stretch four or five counts: the next word begins with a hamza", href: "/blog/tajweed-rules-for-beginners#section-5-the-natural-madd", colour: "stretch" },
  "madd-lazim": { name: "Madd lazim", does: "Stretch six counts: a doubled letter or a sukoon follows", href: "/blog/tajweed-rules-for-beginners#section-5-the-natural-madd", colour: "stretch" },
  "madd-arid": { name: "Madd at a stop", does: "Stretch two, four or six counts because you stop here", href: "/blog/tajweed-rules-for-beginners#section-5-the-natural-madd", colour: "stretch" },
  "madd-leen": { name: "Leen at a stop", does: "Glide on ay or aw for two, four or six counts because you stop here", href: "/blog/tajweed-rules-for-beginners#section-5-the-natural-madd", colour: "stretch" },
};

function wordsOf(list) {
  const words = [[]];
  list.forEach((c, i) => { if (c.space) words.push([]); else words.at(-1).push(i); });
  return words.filter((word) => word.some((i) => list[i].letter));
}

/** An ayah in the pieces between its pause signs. The sign for "do not stop here" does not cut. */
export const partsOf = (ayah) => ayah.split(/(?<=[\u06d6\u06d7\u06d8\u06da])\s*/).filter(Boolean);

/** Every rule in the text, in the order of the words: [{ rule, words }]. */
export function rulesOf(text) {
  const list = lettersOf(text), words = wordsOf(list);
  const wordAt = (i) => words.findIndex((word) => word.includes(i));
  const say = (from, to = from) => clean(words.slice(from, to + 1).map((word) => word.map((i) => list[i].text).join("")).join(" "));
  const found = [];
  const add = (rule, i, j = i) => found.push({ rule, at: i, words: say(wordAt(i), wordAt(j)) });

  for (const hit of tajweed(text, "noon").hits) {
    const rule = hit.rule === "clear" ? "izhar" : hit.rule === "merged" ? "idgham" : hit.next.letter === "ب" ? "iqlab" : "ينمو".includes(hit.next.letter) ? "idgham-hum" : "ikhfa";
    add(rule, hit.index, hit.next.index);
  }
  for (const hit of tajweed(text, "meem").hits) if (hit.rule === "nasal") add(hit.next.letter === "ب" ? "meem-ikhfa" : "meem-idgham", hit.index, hit.next.index);
  // The doubled meem or noon of an idgham is the same hum, so it is not counted twice.
  const hummed = new Set(found.filter(({ rule }) => rule === "idgham-hum" || rule === "meem-idgham").map(({ at }) => at));
  for (const hit of tajweed(text, "ghunnah").hits) {
    const before = [...hummed].some((at) => { const next = list.findIndex((c, i) => i > at && c.letter && !(list[at].marks && c.letter === "ا" && !c.marks)); return next === hit.index; });
    if (!before) add("ghunnah", hit.index);
  }
  for (const hit of tajweed(text, "echo").hits) add("qalqalah", hit.index);

  for (const hit of tajweed(text, "long").hits) add(hit.rule, hit.index, hit.next.index);

  // The stop at the end: a long vowel, or ay and aw, before one last letter that loses its vowel.
  const reading = latin(text), end = reading.match(/([āīū]|a[yw])(?:sh|kh|gh|th|dh|[^aiuāīū\s-])$/);
  const lastWord = words.at(-1);
  if (end && !found.some(({ rule, at }) => rule.startsWith("madd") && lastWord.includes(at) && lastWord.indexOf(at) >= lastWord.length - 3 && rule !== "madd-lazim")) add(end[1].length === 1 ? "madd-arid" : "madd-leen", lastWord.at(-1));
  return found.sort((a, b) => a.at - b.at).map(({ rule, words: said }) => ({ rule, words: said }));
}

/** Ra and the lam in the name of Allah, by weight: { heavy: [words], light: [words] }. */
export function weightOf(text, letter) {
  const list = lettersOf(text), words = wordsOf(list), out = { heavy: [], light: [] };
  let at = 0;
  const rule = [];
  for (const part of tajweed(text, "heavy")) { for (const c of lettersOf(part.text)) { rule[at] = part.rule; at += 1; if (!c) break; } }
  words.forEach((word) => word.forEach((i) => { if (list[i].letter === letter && out[rule[i]]) out[rule[i]].push(clean(word.map((k) => list[k].text).join(""))); }));
  return out;
}
