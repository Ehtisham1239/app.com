// Finds the Tajweed rule at work in a piece of Quran text, so the guides can colour the letters it touches.
// Reading of Hafs by the route of ash-Shatibiyyah, joined from word to word; the end of the text counts as a stop.
// Checked against every ayah of a separate published annotation of the Quran: scripts/check-tajweed-colours.mjs.

const MARK = /[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06dc\u06df-\u06e8\u06ea-\u06ed\u08d3-\u08ff]/;
const STOP_SIGN = /[\u06d6-\u06db]/;
const SAKTAH = "\u06dc"; // the small seen that keeps two words apart
const SHADDAH = "\u0651", DAGGER_ALIF = "\u0670", MADDAH = "\u0653";
const SUKOON = /[\u0652\u06e1]/;
const FATHAH = /\u064e/, DAMMAH = /\u064f/, KASRAH = /[\u0650\u065c\u06ea]/; // the last two are the imalah sign of 11:41
const KASRAH_TANWEEN = /[\u064d\u0656\u08f2]/;
const TANWEEN = /[\u064b-\u064d\u0656\u0657\u065e\u08f0-\u08f2]/;
const SMALL_MEEM = /[\u06e2\u06ed]/; // iqlab, as the Madinah print writes it

const THROAT = new Set("ءأإآؤئهعحغخ");
const HAMZAH = new Set("ءأإآؤئ");
const YANMU = new Set("ينمو");
const IKHFA = new Set("تثجدذزسشصضطظفقك");
const ECHO = new Set("قطبجد");
const HEAVY = new Set("خصضغطقظ");
const NO_JOIN_AFTER = new Set("اأإآٱدذرزوؤةىء");
// Words that only collect the letters of a rule.
const COLLECTIONS = new Set(["قطبجد", "يرملون", "خصضغطقظ"]);

/** What a noon sakinah or a tanween does before this letter. */
export function noonRule(letter) {
  if (THROAT.has(letter)) return "clear";
  if (YANMU.has(letter) || letter === "ب" || IKHFA.has(letter)) return "nasal";
  return letter === "ل" || letter === "ر" ? "merged" : null;
}

/** Splits text into letters with their marks. Spaces and punctuation stay as entries without a letter. */
export function lettersOf(text) {
  const out = [];
  // A hamzah over the joining line is a letter of its own: يَنْـَٔوْنَ (6:26). It joins on both sides, as one on a ya does.
  const hamzahs = new Set([...text.matchAll(/\u0640(?=[\u0610-\u061a\u064b-\u065f\u0670\u06d6-\u06ed]*\u0654)/g)].map((match) => match.index));
  let at = 0;
  for (const ch of text) {
    const last = out.at(-1), hamzah = hamzahs.has(at);
    at += ch.length;
    if (hamzah) out.push({ text: ch, letter: "ئ", marks: "" });
    else if (last?.letter && (MARK.test(ch) || ch === "\u0640")) { last.text += ch; last.marks += ch; }
    else if (/[\u0621-\u063a\u0641-\u064a\u0671]/.test(ch)) out.push({ text: ch, letter: ch, marks: "" });
    else out.push({ text: ch, letter: "", marks: "", space: /\s/.test(ch) });
  }
  for (const c of out) {
    c.tanween = TANWEEN.test(c.marks) || (SMALL_MEEM.test(c.marks) && /[\u064e-\u0650]/.test(c.marks));
    c.vowel = c.tanween || /[\u064e-\u0650\u065c\u06ea]/.test(c.marks) || c.marks.includes(SHADDAH);
  }
  return out;
}

/** The next letter that is said, and whether a space lies between. Null at a stop. */
function following(list, i) {
  let gap = false;
  for (let j = i + 1; j < list.length; j++) {
    const c = list[j];
    if (c.space) { gap = true; continue; }
    if (!c.letter) return null;
    // Written but not said: the alif or ya under a fathah tanween, and the alif after a plural waw.
    if (!gap && /[اى]/.test(c.letter) && !/[^\u06d6-\u06db\u06df\u06e0\u06e4\u0652]/.test(c.marks) && (list[i].tanween || c.marks)) continue;
    return { index: j, letter: c.letter, gap };
  }
  return null;
}

/** Is this the last letter before a stop? A letter with a fathah tanween is not: its alif is said. */
function stopsOn(list, i) {
  for (const c of list.slice(i + 1)) { if (c.letter) return false; if (!c.space) return true; }
  return true;
}

/** Ra: true when heavy, false when light, null when both are accepted. */
function heavyRa(list, i) {
  const c = list[i];
  if (c.vowel && !stopsOn(list, i)) return !(KASRAH.test(c.marks) || KASRAH_TANWEEN.test(c.marks));
  let j = i - 1;
  while (j >= 0 && !list[j].letter) j--;
  if (j < 0 || list[j].letter === "ٱ") return true; // after a joining hamzah
  if (!list[j].vowel) {
    if (list[j].letter === "ي") return false;
    if (/[اىو]/.test(list[j].letter)) return true;
    if (HEAVY.has(list[j].letter) && KASRAH.test(list[j - 1]?.marks)) return null; // stopping on 12:21 or 34:12
    j--; // one letter at rest in between
  }
  if (j < 0 || !KASRAH.test(list[j].marks)) return true;
  const next = list[i + 1];
  if (!next || !HEAVY.has(next.letter)) return false;
  return KASRAH.test(next.marks) || KASRAH_TANWEEN.test(next.marks) ? null : true; // 26:63 is read both ways
}

/**
 * The long vowel of more than two counts that a maddah sign stands for: "madd-muttasil", "madd-munfasil" or "madd-lazim".
 * Null where the vowel keeps two counts: in ٱلۡأٓخِرَةُ, and at a stop, where the hamza of the next word is not reached.
 */
function maddOf(list, i) {
  const c = list[i], end = list.findIndex((x, j) => j > i && x.space), word = list.slice(i + 1, end < 0 ? undefined : end);
  if (!c.marks.includes(MADDAH)) return null;
  if (!c.vowel && !/[اويىءأؤئ]/.test(c.letter)) return { rule: "madd-lazim", to: i }; // the letters that open a surah
  const hamzah = (x) => HAMZAH.has(x.letter) || x.marks.includes("\u0655"); // تِلۡقَآيِٕ (10:15) has it under a ya
  const [next, second] = word.filter((x) => x.letter && !(x.marks.includes("\u0652") && !x.vowel)); // U+0652: a letter that is not said
  if (next && hamzah(next)) {
    // Yā and hā of address are words of their own, written joined: يَٰٓأَيُّهَا, and with a waw before it وَهَٰٓؤُلَآءِ.
    const first = !list[i - 1]?.letter || (/[وف]/.test(list[i - 1].letter) && !list[i - 2]?.letter);
    return { rule: first && /[يه]/.test(c.letter) && c.marks.includes(DAGGER_ALIF) ? "madd-munfasil" : "madd-muttasil", to: i };
  }
  const doubled = (x) => x?.marks.includes(SHADDAH);
  if (next && (doubled(next) || next.marks.includes("\u06e1") || (!next.marks && doubled(second)))) return { rule: "madd-lazim", to: i }; // the last is ءَآللَّهُ (10:59)
  const after = end < 0 ? -1 : list.findIndex((x, j) => j > end && x.letter);
  return !next && after > 0 && hamzah(list[after]) ? { rule: "madd-munfasil", to: after } : null;
}

const LONG = {
  ا: (before) => FATHAH.test(before.marks),
  و: (before) => DAMMAH.test(before.marks),
  ي: (before) => KASRAH.test(before.marks),
  ى: (before) => KASRAH.test(before.marks),
};

/**
 * The vowel that an example in the guide to madd is about: the one a hamza or a doubled letter makes longer, or the vowel of
 * "his" and "him", or the one that a stop makes long. Null when every long vowel in the example is an ordinary one.
 */
function vowelInQuestion(list) {
  const longer = list.flatMap((c, i) => (maddOf(list, i) ? [i] : []));
  if (longer.length) return longer;
  const last = list.findLastIndex((c) => c.letter), end = list[last], before = list[last - 1];
  const his = list.flatMap((c, i) => (i < last && /[\u06e5\u06e6]/.test(c.marks) ? [i] : []));
  if (his.length) return his;
  if (/[اى]/.test(end.letter) && !end.vowel && /[\u064b\u0657\u08f0]/.test(before?.marks)) return [last]; // afwājan, which ends in ā
  const soft = /[وي]/.test(before?.letter) && FATHAH.test(list[last - 2]?.marks), long = LONG[before?.letter]?.(list[last - 2] ?? { marks: "" }) && !SUKOON.test(before.marks);
  return end.vowel && before && !before.vowel && (soft || long) ? [last - 1] : null;
}

/**
 * Marks the letters a rule touches. Each topic is one of
 * "noon", "ikhfa", "meem", "hum", "ghunnah", "echo", "heavy", "stretch", "long", "madd", "stop"; where two meet, the first one named wins.
 * "hum" is "meem" without the meems that stay clear, "long" marks only the vowels held for more than two counts, and "madd" marks the
 * one vowel that an example is about.
 * Returns [{ text, rule, joined }]; the texts join back to the input, and `joined` says that the first letter is
 * written joined to the one before it.
 */
export function tajweed(text, ...topics) {
  if (topics.length > 1) return combine(text, topics);
  const list = lettersOf(text), aboutMadd = topics[0] === "madd" && list.some((c) => c.letter && c.marks);
  const inQuestion = aboutMadd ? vowelInQuestion(list) : null, topic = aboutMadd && !inQuestion ? "stretch" : topics[0];
  const rule = new Array(list.length).fill(null), hits = [];
  const mark = (name, ...at) => { for (const i of at) rule[i] ??= name; };
  const hit = (name, i, next) => { hits.push({ rule: name, index: i, next }); };
  const spelled = list.filter((c) => c.letter), bare = spelled.every((c) => !c.marks);
  // Single letters, or a word that only collects them: colour each by the group it belongs to.
  const letterList = COLLECTIONS.has(spelled.map((c) => c.letter).join("")) || (bare && !list.some((c, i) => c.letter && list[i + 1]?.letter));

  list.forEach((c, i) => {
    if (!c.letter) return;
    if (topic === "stop") { if (bare || STOP_SIGN.test(c.marks)) mark("stop", i); return; }
    if (bare && !letterList) return; // a word without its vowel signs says nothing about the rules
    if (topic === "echo" && ECHO.has(c.letter)) {
      const stopped = stopsOn(list, i) && !c.marks.includes(MADDAH); // 42:2 ends in the name of a letter
      if (letterList || SUKOON.test(c.marks) || stopped) { mark("echo", i); hit("echo", i, c.letter); }
    }
    if (topic === "heavy") {
      if (HEAVY.has(c.letter)) mark("heavy", i);
      else if (c.letter === "ر" && !letterList) { const heavy = heavyRa(list, i); if (heavy !== null) mark(heavy ? "heavy" : "light", i); }
    }
    if (letterList) {
      if (topic === "noon") mark(noonRule(c.letter), i);
      if (topic === "ikhfa" && IKHFA.has(c.letter)) mark("nasal", i);
      if (topic === "meem" && /[بم]/.test(c.letter)) mark("nasal", i);
      if (topic === "stretch" && LONG[c.letter]) mark("stretch", i);
      return;
    }
    if ((topic === "noon" || topic === "ikhfa") && (c.tanween || (c.letter === "ن" && !c.vowel && !c.marks.includes(MADDAH)))) {
      const next = following(list, i);
      if (next && (topic === "noon" || IKHFA.has(next.letter))) {
        const apart = c.marks.includes(SAKTAH) || (!next.gap && !c.tanween && YANMU.has(next.letter));
        const name = apart ? "clear" : noonRule(next.letter);
        if (name) { mark(name, i, ...(name === "merged" ? [] : [next.index])); hit(name, i, next); }
      }
    }
    if ((topic === "meem" || topic === "hum") && c.letter === "م" && !c.vowel) {
      const next = following(list, i);
      const name = next && (next.letter === "ب" || next.letter === "م" ? "nasal" : topic === "meem" && "clear");
      if (name) { mark(name, i, ...(name === "nasal" ? [next.index] : [])); hit(name, i, next); }
    }
    // A shaddah on the first letter of a phrase belongs to the word before it, which is not there.
    if (topic === "ghunnah" && (c.letter === "ن" || c.letter === "م") && c.marks.includes(SHADDAH) && (c !== spelled[0] || !list[i + 1]?.letter)) { mark("nasal", i); hit("nasal", i); }
    const madd = topic === "long" && maddOf(list, i);
    if (madd) { mark("stretch", ...(c.letter === "ا" && list[i - 1]?.letter === "ل" ? [i - 1] : []), i); hit(madd.rule, i, { index: madd.to }); }
    if (topic === "stretch") {
      const before = list[i - 1];
      const long = before?.letter && !c.vowel && !SUKOON.test(c.marks) && LONG[c.letter]?.(before);
      if (long && c.letter === "ا" && before.letter === "ل") mark("stretch", i - 1, i); // lam and alif are one shape
      else if (long || c.marks.includes(MADDAH) || c.letter === "آ" || (c.marks.includes(DAGGER_ALIF) && c.letter !== "ى")) mark("stretch", i);
    }
  });

  if (topic === "heavy" && !bare) markLamOfAllah(list, mark);
  for (const i of inQuestion ?? []) mark("stretch", ...(list[i].letter === "ا" && list[i - 1]?.letter === "ل" ? [i - 1] : []), i); // lam and alif are one shape

  const parts = [];
  list.forEach((c, i) => {
    const last = parts.at(-1);
    if (last && last.rule === rule[i]) last.text += c.text;
    else parts.push({ text: c.text, rule: rule[i], joined: i > 0 && joins(list[i - 1], c) });
  });
  return Object.assign(parts, { hits });
}

/** One colouring from several topics. */
function combine(text, topics) {
  const layers = topics.map((topic) => tajweed(text, topic));
  const cuts = new Map(); // where a part starts, and whether it is joined to the letter before it
  for (const layer of layers) { let at = 0; for (const part of layer) { cuts.set(at, part.joined); at += part.text.length; } }
  const ruleAt = (layer, at) => { let end = 0; for (const part of layer) { end += part.text.length; if (at < end) return part.rule; } return null; };
  const starts = [...cuts.keys()].sort((a, b) => a - b), parts = [];
  starts.forEach((at, i) => {
    const rule = layers.map((layer) => ruleAt(layer, at)).find(Boolean) ?? null, letters = text.slice(at, starts[i + 1]);
    const last = parts.at(-1);
    if (last && last.rule === rule) last.text += letters; else parts.push({ text: letters, rule, joined: cuts.get(at) });
  });
  return Object.assign(parts, { hits: layers.flatMap((layer) => layer.hits) });
}

/** The lam in the name of Allah is heavy after a fathah or dammah, or when you start with the name, and light after a kasrah. */
function markLamOfAllah(list, mark) {
  list.forEach((c, i) => {
    if (c.letter !== "ل" || !c.marks.includes(SHADDAH) || list[i - 1]?.letter !== "ل" || list[i + 1]?.letter !== "ه" || !/[\u064e\u0670]/.test(c.marks)) return;
    // Back to the vowel that is heard before the name; a long letter shortens and a tanween takes a kasrah.
    let j = i - 1;
    while (j >= 0 && !list[j].vowel) j--;
    mark(j >= 0 && (KASRAH.test(list[j].marks) || list[j].tanween) ? "light" : "heavy", i);
  });
}

/** Are two neighbouring letters written joined together? */
function joins(a, b) {
  return Boolean(a.letter && b.letter && !NO_JOIN_AFTER.has(a.letter) && b.letter !== "ء");
}
