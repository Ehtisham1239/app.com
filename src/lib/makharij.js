// Where each Arabic letter is formed, in the count of seventeen places that the guide to makharij uses, and what the letter
// does in the Tajweed rules the other guides explain. The words are the ones of the guide to sun and moon letters, copied from
// the Hafs text by surah and ayah. tests/letter-finder.test.mjs compares all of this with the rules in tajweed.js.

/** The article that shows the letter finder, and the heading its contents list and the links from other pages use. */
export const LETTER_FINDER = { slug: "makharij-explained-for-beginners", id: "find-a-letter", title: "Tap a letter to see where it is formed" };

/** The five areas, in the colours of the drawn chart (scripts/lesson-plates/plates.mjs). */
export const AREAS = {
  mouth: { name: "Open mouth", colour: "#8a5a00" },
  throat: { name: "Throat", colour: "#b5302a" },
  tongue: { name: "Tongue", colour: "#187a0b" },
  lips: { name: "Lips", colour: "#1a69b4" },
  nose: { name: "Nose", colour: "#1f3b82" },
};

/** x and y mark where the letter is formed in the drawing of letter-finder.jsx. */
export const PLACES = {
  1: { area: "mouth", text: "in the empty space of the mouth and throat", x: 226, y: 276 },
  2: { area: "throat", text: "in the deepest part of the throat", x: 326, y: 470 },
  3: { area: "throat", text: "in the middle of the throat", x: 328, y: 415 },
  4: { area: "throat", text: "at the top of the throat, nearest the mouth", x: 331, y: 360 },
  5: { area: "tongue", text: "with the back of the tongue, against the soft palate", x: 300, y: 288 },
  6: { area: "tongue", text: "with the back of the tongue, a little further forward than qaf", x: 268, y: 270 },
  7: { area: "tongue", text: "with the middle of the tongue, against the hard palate", x: 206, y: 266 },
  8: { area: "tongue", text: "with the side of the tongue, against the upper back teeth", x: 226, y: 295 },
  9: { area: "tongue", text: "with the front edge of the tongue, at the gums of the upper front teeth", x: 143, y: 274 },
  10: { area: "tongue", text: "with the tip of the tongue, just below the place of lam", x: 135, y: 281 },
  11: { area: "tongue", text: "with the tip of the tongue, a little further back than noon", x: 154, y: 271 },
  12: { area: "tongue", text: "with the tip of the tongue, at the roots of the upper front teeth", x: 127, y: 293 },
  13: { area: "tongue", text: "with the tip of the tongue, at the edges of the upper front teeth", x: 119, y: 319 },
  14: { area: "tongue", text: "with the tip of the tongue, near the lower front teeth", x: 127, y: 332 },
  15: { area: "lips", text: "with the inside of the lower lip, at the tips of the upper front teeth", x: 105, y: 321 },
  16: { area: "lips", text: "with both lips", x: 89, y: 316 },
  17: { area: "nose", text: "in the nose", x: 232, y: 210 },
};

// letter, name, place, a word with it, surah:ayah, how the word is read, letters it is easily confused with
export const LETTERS = [
  ["ا", "alif", 1, "قَالَ", "12:4", "qāla", ""],
  ["ب", "ba", 16, "ٱلْبَلَدِ", "90:1", "al-balad", ""],
  ["ت", "ta", 12, "وَٱلتِّينِ", "95:1", "wat-tīn", "ط"],
  ["ث", "tha", 13, "ٱلثَّاقِبُ", "86:3", "ath-thāqib", "س"],
  ["ج", "jim", 7, "ٱلْجِبَالُ", "81:3", "al-jibāl", ""],
  ["ح", "ḥa", 3, "ٱلْحَمْدُ", "1:2", "al-ḥamd", "ه"],
  ["خ", "kha", 4, "ٱلْخَيْرِ", "100:8", "al-khayr", ""],
  ["د", "dal", 12, "ٱلدِّينِ", "1:4", "ad-dīn", "ض"],
  ["ذ", "dhal", 13, "ٱلذَّكَرَ", "92:3", "adh-dhakar", "زظ"],
  ["ر", "ra", 11, "ٱلرَّحْمَٰنِ", "1:3", "ar-raḥmān", ""],
  ["ز", "zay", 14, "وَٱلزَّيْتُونِ", "95:1", "waz-zaytūn", "ذ"],
  ["س", "sin", 14, "ٱلسَّمَآءُ", "78:19", "as-samāʾ", "صث"],
  ["ش", "shin", 7, "وَٱلشَّمْسِ", "91:1", "wash-shams", ""],
  ["ص", "ṣad", 14, "ٱلصِّرَٰطَ", "1:6", "aṣ-ṣirāṭ", "س"],
  ["ض", "ḍad", 8, "وَٱلضُّحَىٰ", "93:1", "waḍ-ḍuḥā", "د"],
  ["ط", "ṭa", 12, "وَٱلطَّارِقِ", "86:1", "waṭ-ṭāriq", "ت"],
  ["ظ", "ẓa", 13, "ٱلظُّلُمَٰتِ", "2:257", "aẓ-ẓulumāt", "ذ"],
  ["ع", "ʿayn", 3, "ٱلْعَٰلَمِينَ", "1:2", "al-ʿālamīn", "ء"],
  ["غ", "ghayn", 4, "ٱلْغَٰشِيَةِ", "88:1", "al-ghāshiyah", ""],
  ["ف", "fa", 15, "ٱلْفَجْرِ", "97:5", "al-fajr", ""],
  ["ق", "qaf", 5, "ٱلْقَدْرِ", "97:1", "al-qadr", "ك"],
  ["ك", "kaf", 6, "ٱلْكَوْثَرَ", "108:1", "al-kawthar", "ق"],
  ["ل", "lam", 9, "ٱلَّيْلُ", "36:37", "al-layl", ""],
  ["م", "meem", 16, "ٱلْمُسْتَقِيمَ", "1:6", "al-mustaqīm", ""],
  ["ن", "noon", 10, "ٱلنَّاسِ", "114:1", "an-nās", ""],
  ["ه", "ha", 2, "ٱلْهُدَىٰٓ", "96:11", "al-hudā", "ح"],
  ["و", "waw", 16, "ٱلْوَسْوَاسِ", "114:4", "al-waswās", ""],
  ["ي", "ya", 7, "ٱلْيَتِيمَ", "107:2", "al-yatīm", ""],
  ["ء", "hamza", 2, "ٱلْإِنسَٰنَ", "103:2", "al-insān", "ع"],
].map(([letter, name, place, word, ref, said, near]) => ({ letter, name, place, word, ref, said, near: [...near] }));

const HEAVY = "خصضغطقظ", ECHO = "قطبجد", SUN = "تثدذرزسشصضطظلن";
const CLEAR = "ءهعحغخ", MERGE_WITH_HUM = "ينمو", MERGE = "لر", TURN = "ب";
const has = (set, letter) => set.includes(letter);

function weight(letter) {
  if (letter === "ا") return "It takes the weight of the letter before it. After qaf, as in this word, it is heavy.";
  if (letter === "ر") return "Heavy or light. The vowel decides.";
  if (letter === "ل") return "Light. It is heavy only in the name Allah, after a fatha or a damma.";
  return has(HEAVY, letter) ? "Heavy. The back of the tongue rises." : "Light.";
}

function afterNoon(letter) {
  if (has(CLEAR, letter)) return { text: "Izhar: you say the noon clearly.", href: "/blog/izhar-letters" };
  if (has(MERGE_WITH_HUM, letter)) return { text: "Idgham: the noon merges into it, with a hum.", href: "/blog/idgham-letters" };
  if (has(MERGE, letter)) return { text: "Idgham: the noon merges into it, without a hum.", href: "/blog/idgham-letters" };
  if (letter === TURN) return { text: "Iqlab: the noon becomes a meem.", href: "/blog/iqlab-letter-and-examples" };
  return { text: "Ikhfa: the noon is hidden, with a hum.", href: "/blog/ikhfa-letters" };
}

/** What a learner needs to know about one letter, each line with the guide that explains it. */
export function letterFacts(letter) {
  const facts = [{ label: "Heavy or light", text: weight(letter), href: "/blog/heavy-letters-in-arabic" }];
  if (letter === "ا") return facts; // a long vowel: it never follows a noon at rest and al- never stands before it
  facts.push({ label: "After a noon at rest or a tanween", ...afterNoon(letter) });
  facts.push({ label: "After al-", text: has(SUN, letter) ? "Sun letter: you skip the l of al-." : "Moon letter: you say the l of al-.", href: "/blog/sun-and-moon-letters" });
  if (has(ECHO, letter)) facts.push({ label: "With a sukoon", text: "It echoes (qalqalah).", href: "/blog/qalqalah-letters" });
  return facts;
}

/** A second place that belongs to the letter. */
export function secondPlace(letter) {
  if (letter === "و" || letter === "ي") return { place: 1, text: "As a long vowel it comes from the open mouth instead." };
  if (letter === "ن" || letter === "م") return { place: 17, text: "Its hum, the ghunnah, comes through the nose." };
  return null;
}
