import { lettersOf } from "./tajweed.js";

// Quran text in Latin letters, the way it is read aloud: joined from word to word, with a stop at the end of the text.
// It is worked out from the vowel signs, so it needs the full Uthmani spelling, where U+06E1 is a sukoon and U+0652 marks a
// letter that is written and not said. tests/latin-reading.test.mjs holds it against readings checked by hand.
// Latin letters cannot show every sound: they are here to compare with, not to learn from.

const CONSONANT = { ء: "ʾ", أ: "ʾ", إ: "ʾ", ؤ: "ʾ", ئ: "ʾ", ب: "b", ت: "t", ث: "th", ج: "j", ح: "ḥ", خ: "kh", د: "d", ذ: "dh", ر: "r", ز: "z", س: "s", ش: "sh", ص: "ṣ", ض: "ḍ", ط: "ṭ", ظ: "ẓ", ع: "ʿ", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m", ن: "n", ه: "h", و: "w", ي: "y", ى: "y", ة: "t" };
const LONG = { a: "ā", i: "ī", u: "ū" };
const SHORT = { ā: "a", ī: "i", ū: "u" };
const has = (c, ...signs) => signs.some((sign) => c?.marks.includes(sign));
const SHADDAH = "\u0651", DAGGER = "\u0670", SMALL_WAW = "\u06e5", SMALL_YA = "\u06e6", SILENT = "\u0652", MADDAH = "\u0653";
const TANWEEN = [["a", "\u064b", "\u0657", "\u08f0"], ["u", "\u064c", "\u065e", "\u08f1"], ["i", "\u064d", "\u0656", "\u08f2"]];
const VOWEL = [["a", "\u064e"], ["i", "\u0650"], ["u", "\u064f"]];
const pick = (table, c) => table.find(([, ...signs]) => has(c, ...signs))?.[0] ?? null;
const vowelOf = (c) => pick(VOWEL, c);
/** The vowel of a tanween. Before a ba it is written as one vowel with a small meem beside it. */
const tanweenOf = (c) => pick(TANWEEN, c) ?? (has(c, "\u06e2", "\u06ed") ? vowelOf(c) : null);
/** The second lam of the name of Allah carries a long a that is not written. */
const ofAllah = (word, i) => word[i]?.letter === "ل" && has(word[i], SHADDAH) && word[i - 1]?.letter === "ل" && word[i + 1]?.letter === "ه" && vowelOf(word[i]) === "a";
// Words that begin with a waw of their own and a vowel after it. Every other wa- at the start of a word means "and" and is written apart.
const OWN_WAW = /^(?:وقب$|وسع$|وسق$|ولد|وعد(?!د)|وجوه|وجد|ودع|وثاق|وكيل|والد|وقع|وضع|وهاج|وقود|وفاق|وزر$|وزن|واحد|وصية|واد|وراء|ورائ|وارد|واقع|وسواس)/;
/** Waliyy, a protector, has a doubled ya; wa liya means "and for me". */
const isWaliyy = (word) => /^ول[يى]/.test(skeleton(word)) && has(word[2], "\u0651");
const skeleton = (word) => word.map((c) => c.letter).join("").replace(/[أإآ]/g, "ا");
const isAl = (word) => word[0]?.letter === "ٱ" && word[1]?.letter === "ل" && !vowelOf(word[1]) && (has(word[1], "\u06e1") || has(word[2], SHADDAH) || has(word[1], SHADDAH) || word[2]?.letter === "ل");

/** What a noon at rest or a tanween turns into before this letter. */
const noonBefore = (letter) => ({ ب: "m", م: "m", ن: "n", و: "w", ي: "y", ل: "l", ر: "r" })[letter] ?? "n";

// The letters that open 29 surahs are said by their names.
const OPENING = { "يس": "yā sīn", "طه": "ṭā hā", "طس": "ṭā sīn", "طسم": "ṭā sīn mīm", "حم": "ḥā mīm", "عسق": "ʿayn sīn qāf", "الم": "alif lām mīm", "المص": "alif lām mīm ṣād", "الر": "alif lām rā", "المر": "alif lām mīm rā", "كهيعص": "kāf hā yā ʿayn ṣād", "ص": "ṣād", "ق": "qāf", "ن": "nūn" };

export function latin(text) {
  const words = [];
  for (const c of lettersOf(text)) {
    if (c.space || !c.letter) { if (c.space && words.at(-1)?.length) words.push([]); continue; }
    if (!words.length) words.push([]);
    words.at(-1).push(c);
  }
  while (words.length && !words.at(-1).length) words.pop();

  const out = [];
  words.forEach((word, w) => {
    const next = words[w + 1], last = w === words.length - 1;
    const name = OPENING[skeleton(word)];
    if (name && !word.some((c) => vowelOf(c) || has(c, SHADDAH, "\u06e1"))) { out.push(name); return; }
    let said = "", glued = false;
    // The article, or a verb that begins with a joining hamzah.
    const start = word.findIndex((c) => c.letter === "ٱ");
    const joinedWord = start === 0 && w > 0;
    if (joinedWord) {
      // The vowel before it shortens and closes on the next letter: fī + al-ʿuqad = fil-ʿuqad.
      const before = out.pop() ?? "";
      const closed = /[āīū]$/.test(before) ? before.slice(0, -1) + SHORT[before.at(-1)] : /[ʾbtjḥdrzsṣḍṭẓʿfqklmnhwy]$/.test(before) ? `${before}i` : before;
      said = closed; glued = true;
    }
    for (let i = 0; i < word.length; i++) {
      const c = word[i], prev = word[i - 1], after = word[i + 1], stop = last && !word.slice(i + 1).some((x) => !silent(x, word, word.indexOf(x)));
      if (c.letter === "ٱ") {
        const relative = after?.letter === "ل" && has(after, SHADDAH), al = relative || isAl(word.slice(i));
        if (i === 0 && !joinedWord) said += al ? "a" : vowelOf(word.slice(i + 2).find((x) => vowelOf(x)) ?? {}) === "u" ? "u" : "i";
        else if (i > 0 && /[āīū]$/.test(said)) said = said.slice(0, -1) + SHORT[said.at(-1)];
        if (relative) { said += i === 0 && !joinedWord ? "ll" : "l-l"; said += tail(word, i + 1); i += 1; continue; } // ٱلَّذِي is written with one lam
        if (ofAllah(word, i + 2)) { said += (i === 0 && !joinedWord ? "ll" : "l-l") + "ā"; i += 2; continue; }
        if (al) {
          const first = word[i + 2];
          if (first && has(first, SHADDAH)) { const sound = CONSONANT[first.letter]; said += `${sound}-${sound}` + tail(word, i + 2); i += 2; }
          else { said += "l-"; i += 1; }
        } else if (joinedWord && i === 0 && after) {
          const sound = consonant(after, word, 1, w, next);
          said += has(after, SHADDAH) ? `${sound}-${sound}${tail(word, 1)}` : `${sound}-`; i += 1;
        }
        continue;
      }
      if (silent(c, word, i)) continue;
      // Long vowels: the letter only stretches the vowel before it.
      if (!vowelOf(c) && !tanweenOf(c) && !has(c, SHADDAH, "\u06e1")) {
        const stretch = { ا: "a", ي: "i", ى: "i", و: "u" }[c.letter];
        if (stretch && said.endsWith(stretch) && (prev && vowelOf(prev) === stretch)) { said = said.slice(0, -1) + LONG[stretch]; continue; }
        if ((c.letter === "ى" || c.letter === "و" || c.letter === "ي") && (has(c, DAGGER) || (c.letter === "ى" && vowelOf(prev ?? {}) === "a"))) { if (said.endsWith("a")) said = said.slice(0, -1) + "ā"; continue; }
        if (c.letter === "ا") { if (said.endsWith("a")) said = said.slice(0, -1) + "ā"; continue; }
      }
      // Li- or la- before the article: the alif of the article is not written.
      if (i === 1 && c.letter === "ل" && prev.letter === "ل" && !vowelOf(c) && after) {
        if (has(after, SHADDAH)) { const twin = CONSONANT[after.letter]; said += `${twin}-${twin}${tail(word, 2)}`; i = 2; } else said += "l-";
        continue;
      }
      const sound = consonant(c, word, i, w, next, said);
      // d and h side by side are two letters and not dh: mud-hāmmatān.
      if (c.letter === "ه" && /[tdskg]$/.test(said) && prev && !vowelOf(prev)) said += "-";
      // A shaddah on the first letter of a word belongs to the word before it, which has already changed its last sound.
      const twice = has(c, SHADDAH) && !(i === 0 && !glued);
      said += twice ? sound + sound : sound;
      said += tail(word, i);
      // "O" and "and" are written joined to the next word in Arabic and apart in Latin letters.
      if (i === 0 && c.letter === "ي" && has(c, DAGGER)) said += " ";
      if (i === 0 && c.letter === "و" && vowelOf(c) === "a" && !has(c, DAGGER) && after && after.letter !== "ٱ" && !has(after, "\u06e1") && !OWN_WAW.test(skeleton(word)) && !isWaliyy(word)) said += " ";
    }
    out.push(said);
    /** The vowel or tanween of a letter, as it is said in this place. */
    function tail(list, i) {
      const c = list[i], end = last && list.slice(i + 1).every((x, j) => silent(x, list, i + 1 + j) || (x.letter === "ا" && !x.marks.replace(/[\u06d6-\u06dc]/g, "")));
      const rest = list.slice(i + 1);
      if (tanweenOf(c)) {
        const v = tanweenOf(c);
        if (end) return v === "a" && c.letter !== "ة" ? "ā" : "";
        const follows = next?.[0]?.letter;
        if (follows === "ٱ") return `${v}ni`;
        return v + (follows ? noonBefore(follows) : "n");
      }
      const v = vowelOf(c);
      if (!v) return /[أءئؤ]/.test(c.letter) && has(c, MADDAH) ? "ā" : "";
      if (has(c, DAGGER) || ofAllah(list, i)) return "ā";
      if (has(c, SMALL_WAW)) return end ? "" : "ū";
      if (has(c, SMALL_YA)) return end ? "" : "ī";
      if (end && !rest.some((x) => x.letter === "ا" || x.letter === "ى")) return "";
      return v;
    }
  });
  return tidy(out.join(" "));

  function consonant(c, word, i, w, next) {
    const lastOfWord = i === word.length - 1;
    if (c.letter === "ة" && w === words.length - 1 && lastOfWord) return "h";
    if (c.letter === "ن" && !vowelOf(c) && !tanweenOf(c) && !has(c, SHADDAH)) {
      if (has(c, "\u06e2")) return "m";
      if (lastOfWord && next?.[0] && !has(c, "\u06e1")) return noonBefore(next[0].letter);
      return "n";
    }
    // A letter without any sign before a doubled one is written and not said: ʿabadtum is read ʿabattum.
    const follows = lastOfWord ? next?.[0] : word[i + 1];
    if (has(follows, SHADDAH) && !c.marks.replace(/[\u06d6-\u06dc]/g, "")) return lastOfWord ? CONSONANT[follows.letter] : "";
    return CONSONANT[c.letter] ?? "";
  }
}

/** Written but not said: an alif after a plural waw or a fathah tanween, the seat of a dagger alif, a letter with the small circle. */
function silent(c, word, i) {
  const bare = c.marks.replace(/[\u06d6-\u06dc\u0640]/g, "");
  if (has(c, SILENT, "\u06e0") && !vowelOf(c)) return true;
  if ((c.letter === "ا" || c.letter === "ى") && i > 0) {
    const before = word[i - 1];
    if (tanweenOf(before) && !bare) return true;
    if (c.letter === "ا" && before.letter === "و" && i === word.length - 1 && !bare && !vowelOf(before)) return true;
  }
  return false;
}

/** The same line in the spelling most people know: long vowels doubled, no dots under the letters. It loses the difference between two h, two s, two t. */
const EASY = { ā: "aa", ī: "ee", ū: "oo", ḥ: "h", ṣ: "s", ḍ: "d", ṭ: "t", ẓ: "z", ʿ: "\u2019", ʾ: "\u2019" };
export const easy = (reading) => reading.replace(/[āīūḥṣḍṭẓʿʾ]/g, (letter) => EASY[letter]);

function tidy(text) {
  return text.replace(/(^|[ -])ʾ/g, "$1").replace(/(^| )allāh/g, "$1Allāh").replace(/  +/g, " ").trim();
}
