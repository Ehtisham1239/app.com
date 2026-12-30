// Questions for the quizzes in the guides to the noon rules, the meem, madd and the stop signs. A script copied the phrases from the guides,
// letter for letter, and compared each with the Quran text at its surah and ayah. The answer follows from the letter after the noon.
// tests/article-practice.test.mjs asks the rule engine in tajweed.js the same questions.
import { LETTERS, letterFacts } from "../makharij.js";

export const PHRASES = {
  izhar: [
    ["وَيَنْـَٔوْنَ", "6:26", "ئ"],
    ["مَنْ ءَامَنَ", "2:62", "ء"],
    ["يَنْهَوْنَ", "6:26", "ه"],
    ["مِنْ هَادٍ", "13:33", "ه"],
    ["أَنْعَمْتَ", "1:7", "ع"],
    ["مِنْ عَلَقٍ", "96:2", "ع"],
    ["وَٱنْحَرْ", "108:2", "ح"],
    ["وَمِنْ حَيْثُ", "2:149", "ح"],
    ["فَسَيُنْغِضُونَ", "17:51", "غ"],
    ["مِّنْ غِلٍّ", "7:43", "غ"],
    ["وَٱلْمُنْخَنِقَةُ", "5:3", "خ"],
    ["مِّنْ خَوْفٍ", "106:4", "خ"],
    ["سَلَٰمٌ هِيَ", "97:5", "ه"],
    ["نَارٌ حَامِيَةٌ", "101:11", "ح"],
    ["جَنَّةٍ عَالِيَةٍ", "88:10", "ع"],
    ["كُفُوًا أَحَدٌ", "112:4", "أ"],
    ["أَجْرٌ غَيْرُ", "95:6", "غ"],
  ],
  idgham: [
    ["مِن وَرَآئِهِم", "85:20", "و"],
    ["وَفَٰكِهَةً وَأَبًّا", "80:31", "و"],
    ["مِن مَّآءٍ", "86:6", "م"],
    ["سُرُرٌ مَّرْفُوعَةٌ", "88:13", "م"],
    ["فَمَن يَعْمَلْ", "99:7", "ي"],
    ["وُجُوهٌ يَوْمَئِذٍ", "88:2", "ي"],
    ["مِن نِّعْمَةٍ", "92:19", "ن"],
    ["يَوْمَئِذٍ نَّاعِمَةٌ", "88:8", "ن"],
    ["يَكُن لَّهُۥ", "112:4", "ل"],
    ["وَيْلٌ لِّكُلِّ", "104:1", "ل"],
    ["مِّن رَّبِّهِمْ", "2:5", "ر"],
    ["عِيشَةٍ رَّاضِيَةٍ", "101:7", "ر"],
    ["أَشْتَاتًا لِّيُرَوْاْ", "99:6", "ل"],
  ],
  iqlab: [
    ["مِنۢ بَعْدِ", "98:4", "ب"],
    ["ٱنۢبَعَثَ", "91:12", "ب"],
    ["مَنۢ بَخِلَ", "92:8", "ب"],
    ["حِلُّۢ بِهَٰذَا", "90:2", "ب"],
    ["كِرَامِۭ بَرَرَةٍ", "80:16", "ب"],
    ["لَنَسْفَعَۢا بِٱلنَّاصِيَةِ", "96:15", "ب"],
    ["أَنۢبِئْهُم", "2:33", "ب"],
    ["فَأَنۢبَتْنَا", "80:27", "ب"],
    ["ذَنۢبٍ", "81:9", "ب"],
    ["مِنۢ بَيْنِ", "86:7", "ب"],
    ["يَوْمَئِذِۭ بِجَهَنَّمَ", "89:23", "ب"],
    ["بِذَنۢبِهِمْ", "91:14", "ب"],
    ["لَيُنۢبَذَنَّ", "104:4", "ب"],
  ],
  ikhfa: [
    ["كُنتُم", "83:17", "ت"],
    ["جَنَّـٰتٌ تَجْرِي", "85:11", "ت"],
    ["وَٱلْأُنثَىٰٓ", "92:3", "ث"],
    ["مَآءً ثَجَّاجًا", "78:14", "ث"],
    ["مِن جُوعٍ", "88:7", "ج"],
    ["حُبًّا جَمًّا", "89:20", "ج"],
    ["عِندَ", "81:20", "د"],
    ["دَكًّا دَكًّا", "89:21", "د"],
    ["مُنذِرُ", "79:45", "ذ"],
    ["يَتِيمًا ذَا", "90:15", "ذ"],
    ["أَنزَلْنَٰهُ", "97:1", "ز"],
    ["نَفْسًا زَكِيَّةً", "18:74", "ز"],
    ["ٱلْإِنسَٰنَ", "95:4", "س"],
    ["قَوْلًا سَدِيدًا", "4:9", "س"],
    ["مِن شَرِّ", "113:2", "ش"],
    ["سَبْعًا شِدَادًا", "78:12", "ش"],
    ["فَٱنصَبْ", "94:7", "ص"],
    ["صَفًّا صَفًّا", "89:22", "ص"],
    ["مِن ضَرِيعٍ", "88:6", "ض"],
    ["عَن طَبَقٍ", "84:19", "ط"],
    ["صَعِيدًا طَيِّبًا", "4:43", "ط"],
    ["يَنظُرُ", "78:40", "ظ"],
    ["ظِلًّا ظَلِيلًا", "4:57", "ظ"],
    ["يُنفَخُ", "78:18", "ف"],
    ["عُمْيٌ فَهُمْ", "2:18", "ف"],
    ["أَنقَضَ", "94:3", "ق"],
    ["كُتُبٌ قَيِّمَةٌ", "98:3", "ق"],
    ["عَنكَ", "94:2", "ك"],
    ["كِرَامًا كَٰتِبِينَ", "82:11", "ك"],
  ],
};

// The same for the guides to the meem and to madd (30 Dec 2026).
export const MEEM_PHRASES = {
  ikhfa: [
    ["تَرْمِيهِم بِحِجَارَةٍ", "105:4", "ب"],
    ["يَعْلَم بِأَنَّ", "96:14", "ب"],
    ["كُنتُم بِهِۦ", "83:17", "ب"],
    ["فَبَشِّرْهُم بِعَذَابٍ", "84:24", "ب"],
    ["هُم بِٱلسَّاهِرَةِ", "79:14", "ب"],
    ["صَاحِبُكُم بِمَجْنُونٍ", "81:22", "ب"],
  ],
  idgham: [
    ["أَطْعَمَهُم مِّن", "106:4", "م"],
    ["رَبِّهِم مِّن", "97:4", "م"],
    ["عَلَيْهِم مُّؤْصَدَةٌ", "104:8", "م"],
    ["وَءَامَنَهُم مِّنْ", "106:4", "م"],
    ["أَنَّهُم مَّبْعُوثُونَ", "83:4", "م"],
    ["قُلُوبِهِم مَّا", "83:14", "م"],
  ],
  izhar: [
    ["عَلَيْهِمْ وَلَا", "1:7", "و"],
    ["فَلَهُمْ أَجْرٌ", "95:6", "أ"],
    ["كَيْدَهُمْ فِي", "105:2", "ف"],
    ["أَلَمْ يَجْعَلْ", "105:2", "ي"],
    ["عَلَيْكُمْ لَحَٰفِظِينَ", "82:10", "ل"],
    ["أَلَمْ تَرَ", "105:1", "ت"],
    ["هُمْ عَن", "107:5", "ع"],
    ["فَجَعَلَهُمْ كَعَصْفٍ", "105:5", "ك"],
    ["صَلَاتِهِمْ سَاهُونَ", "107:5", "س"],
    ["أَلَمْ نَشْرَحْ", "94:1", "ن"],
    ["رَأَوْهُمْ قَالُوٓاْ", "83:32", "ق"],
    ["رَبِّهِمْ جَنَّـٰتُ", "98:8", "ج"],
    ["عَلَيْهِمْ حَٰفِظِينَ", "83:33", "ح"],
    ["عَلَيْهِمْ غَيْرِ", "1:7", "غ"],
    ["عَلَيْهِمْ طَيْرًا", "105:3", "ط"],
    ["كُنتُمْ صَٰدِقِينَ", "36:48", "ص"],
  ],
};

export const MADD_PHRASES = {
  natural: [
    ["قَالَ", "2:30"],
    ["يَقُولُ", "2:8"],
    ["قِيلَ", "2:11"],
    ["أُوذِينَا", "7:129"],
    ["ءَادَمَ", "2:31"],
  ],
  muttasil: [
    ["جَآءَ", "110:1"],
    ["وَٱلسَّمَآءِ", "85:1"],
    ["أُوْلَـٰٓئِكَ", "98:7"],
    ["ٱلْمَلَـٰٓئِكَةُ", "97:4"],
  ],
  munfasil: [
    ["إِنَّآ أَعْطَيْنَٰكَ", "108:1"],
    ["مَآ أَعْبُدُ", "109:3"],
    ["فِيٓ أَحْسَنِ", "95:4"],
    ["إِنَّآ أَنزَلْنَٰهُ", "97:1"],
    ["يَـٰٓأَيُّهَا", "109:1"],
    ["مَالَهُۥٓ أَخْلَدَهُۥ", "104:3"],
  ],
  lazim: [
    ["ٱلضَّآلِّينَ", "1:7"],
    ["ٱلْحَآقَّةُ", "69:1"],
    ["ٱلطَّآمَّةُ", "79:34"],
    ["ٱلصَّآخَّةُ", "80:33"],
    ["لَضَآلُّونَ", "83:32"],
    ["تَحَـٰٓضُّونَ", "89:18"],
    ["ضَآلًّا", "93:7"],
    ["ءَآمِّينَ", "5:2"],
  ],
};

export const RULES = [
  { key: "izhar", label: "Izhar", hint: "the noon is clear" },
  { key: "idgham", label: "Idgham", hint: "it merges" },
  { key: "iqlab", label: "Iqlab", hint: "it becomes an m" },
  { key: "ikhfa", label: "Ikhfa", hint: "it is hidden" },
];

export const SIGN_MEANINGS = {
  stop: { label: "Stop here", why: "Reading on could join two statements that must be kept apart." },
  rather: { label: "Better to stop", why: "You may go on if your breath allows." },
  either: { label: "Stop or go on, as you like", why: "Both are equal here." },
  onward: { label: "Better to go on", why: "You may stop if you need to breathe." },
  one: { label: "Stop at one of the two places", why: "The dots are a pair. Never stop at both." },
  never: { label: "Do not stop here", why: "If you run out of breath, go back a few words and join them." },
  pause: { label: "Pause without breathing", why: "It is called saktah and comes in four set places." },
};
/** The sign as the guide writes it, or as it stands above the line in a phrase. */
export const SIGNS = [
  ["م", null, "stop"], ["قلى", null, "rather"], ["ج", null, "either"], ["صلى", null, "onward"], ["∴ ∴", null, "one"], ["لا", null, "never"], ["س", null, "pause"],
  ["ٱلْحَيُّ ٱلْقَيُّومُۚ", "2:255", "either"],
  ["وَلَا نَوْمٌۚ", "2:255", "either"],
  ["فِي ٱلْأَرْضِۗ", "2:255", "rather"],
  ["إِلَّا بِإِذْنِهِۦۚ", "2:255", "either"],
  ["وَمَا خَلْفَهُمْۖ", "2:255", "onward"],
  ["بِمَا شَآءَۚ", "2:255", "either"],
  ["ٱلسَّمَٰوَٰتِ وَٱلْأَرْضَۖ", "2:255", "onward"],
  ["يَـُٔودُهُۥ حِفْظُهُمَاۚ", "2:255", "either"],
  ["ٱلَّذِينَ يَسْمَعُونَۘ", "6:36", "stop"],
  ["لَا رَيْبَۛ فِيهِۛ", "2:2", "one"],
];

// A small random generator with a start value: the first round is the same on the server and in the browser.
function dice(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

const plain = (letter) => ("أإؤئ".includes(letter) ? "ء" : letter);
const GUIDES = { izhar: "/blog/izhar-letters", idgham: "/blog/idgham-letters", iqlab: "/blog/iqlab-letter-and-examples", ikhfa: "/blog/ikhfa-letters" };

function noonRound(random) {
  const share = { izhar: 2, idgham: 3, iqlab: 2, ikhfa: 3 };
  return shuffle(Object.entries(share).flatMap(([rule, count]) => shuffle(PHRASES[rule], random).slice(0, count).map(([show, verse, letter]) => {
    const { name } = LETTERS.find((entry) => entry.letter === plain(letter));
    return { show, verse, options: RULES, answer: rule, why: `The next letter is ${name}. ${letterFacts(plain(letter)).find(({ label }) => label.startsWith("After a noon")).text}`, href: GUIDES[rule] };
  })), random);
}

const MEEM_RULES = {
  izhar: { label: "Izhar", hint: "say it clearly", why: "Izhar: you close the lips and go on at once, without a hum." },
  ikhfa: { label: "Ikhfa", hint: "hide it in a hum", why: "Ikhfa: the lips touch lightly and you hum for two counts." },
  idgham: { label: "Idgham", hint: "join the two", why: "Idgham: the two become one doubled meem with a hum of two counts." },
};
const MADD_RULES = {
  natural: { label: "Natural madd", hint: "two counts", why: "No hamza and no sukoon follows the long vowel, so it keeps two counts." },
  muttasil: { label: "Madd muttasil", hint: "joined, four or five", why: "The hamza follows in the same word: four or five counts." },
  munfasil: { label: "Madd munfasil", hint: "separate, four or five", why: "The hamza begins the next word: four or five counts." },
  lazim: { label: "Madd lazim", hint: "always six", why: "A doubled letter follows in the same word: six counts, always." },
};
/** Ten questions from one guide: so many of each rule, and a wrong answer is explained on the spot. */
function guideRound(random, rules, phrases, share, href, before = () => "") {
  const options = Object.entries(rules).map(([key, { label, hint }]) => ({ key, label, hint }));
  return shuffle(Object.entries(share).flatMap(([rule, count]) => shuffle(phrases[rule], random).slice(0, count).map((phrase) => ({
    show: phrase[0], verse: phrase[1], options, answer: rule, why: before(phrase) + rules[rule].why, href,
  }))), random);
}
const nextLetter = ([, , letter]) => `The next letter is ${LETTERS.find((entry) => entry.letter === plain(letter)).name}. `;

function signRound(random) {
  const alone = shuffle(SIGNS.filter(([, verse]) => !verse), random).slice(0, 4), printed = shuffle(SIGNS.filter(([, verse]) => verse), random);
  // Four different signs from the page: half of the phrases carry the jeem.
  const inPlace = printed.filter((sign, i) => printed.findIndex(([, , meaning]) => meaning === sign[2]) === i).slice(0, 4);
  return shuffle([...alone, ...inPlace], random).map(([show, verse, answer]) => ({
    show, verse, answer, why: SIGN_MEANINGS[answer].why,
    options: shuffle([answer, ...shuffle(Object.keys(SIGN_MEANINGS).filter((key) => key !== answer), random).slice(0, 3)], random).map((key) => ({ key, label: SIGN_MEANINGS[key].label })),
  }));
}

export const QUIZZES = {
  noon: { task: "What happens to the noon or the tanween in these words? Read them together and stop at the end.", round: (seed) => noonRound(dice(seed)) },
  meem: { task: "What do you do with the meem that has no vowel? Read the words together and stop at the end.", round: (seed) => guideRound(dice(seed), MEEM_RULES, MEEM_PHRASES, { izhar: 4, ikhfa: 3, idgham: 3 }, "/blog/meem-sakinah-rules", nextLetter) },
  madd: { task: "Which madd is the longest vowel in these words? Read on after them, without a stop.", round: (seed) => guideRound(dice(seed), MADD_RULES, MADD_PHRASES, { natural: 2, muttasil: 2, munfasil: 3, lazim: 3 }, "/blog/madd-rules") },
  signs: { task: "What does this sign tell you?", taskInPlace: "What does the small sign above these words tell you?", round: (seed) => signRound(dice(seed)) },
};
