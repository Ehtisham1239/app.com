import { tajweed } from "./tajweed.js";

const LETTERS = "\\u0600-\\u06ff\\u0750-\\u077f\\u08a0-\\u08ff\\ufb50-\\ufdff\\ufe70-\\ufeff";
const ARABIC_RUN = new RegExp(`[${LETTERS}]+(?:\\s+[${LETTERS}]+)*`, "g");
const VOID = /^<(?:br|hr|img|col)\b/i;

/**
 * Gives Arabic typed straight into an article its language and direction, so it is shaped and read aloud as Arabic.
 * A phrase of two or three words stays on one line: a Tajweed rule often joins the end of one word to the next.
 */
export function markArabic(html = "") {
  const open = [];
  const marked = html.replace(/<[^>]*>|[^<]+/g, (piece) => {
    if (piece.startsWith("</")) { open.pop(); return piece; }
    if (piece.startsWith("<")) {
      if (!VOID.test(piece)) open.push(Boolean(open.at(-1)) || /\slang="ar"/i.test(piece));
      return piece;
    }
    return open.at(-1) ? piece : piece.replace(ARABIC_RUN, '<span lang="ar" dir="rtl">$&</span>');
  });
  return marked.replace(/<span lang="ar" dir="rtl">(\S+(?: [^\s<]+){1,2})<\/span>/g, '<span lang="ar" dir="rtl" class="whitespace-nowrap">$1</span>');
}

// The guides whose examples are coloured, the rule each one teaches and the sentence that explains its colours.
// Only guides whose Arabic was checked letter by letter belong here: a rule is read from the vowel signs.
const shade = (rule, word) => `<b class="tajweed-swatch tj-${rule}">${word}</b>`;
const GUIDES = {
  "qalqalah-letters": { topic: "echo", key: `${shade("echo", "blue")} marks the letter that echoes.` },
  "ikhfa-letters": { topic: "ikhfa", key: `${shade("nasal", "green")} marks the hidden noon or tanween and the letter that hides it.` },
  "noon-sakinah-and-tanween-rules": {
    topic: "noon",
    key: `${shade("clear", "gold")} is a noon you say clearly, ${shade("nasal", "green")} is a nasal sound and ${shade("merged", "grey")} is a noon that merges and is not heard.`,
  },
  "izhar-letters": { topic: "noon", key: `${shade("clear", "gold")} marks the noon or tanween you say clearly and the letter that follows it.` },
  "idgham-letters": {
    topic: "noon",
    key: `${shade("nasal", "green")} is a sound you hold in the nose, ${shade("merged", "grey")} is a noon that is not heard and ${shade("clear", "gold")} is one that stays clear.`,
  },
  "iqlab-letter-and-examples": { topic: "noon", key: `${shade("nasal", "green")} marks the noon or tanween that you read as an m, and the ba after it.` },
  "heavy-letters-in-arabic": { topic: "heavy", key: `${shade("heavy", "navy")} letters are heavy and ${shade("light", "gold")} marks a ra or a lam that is light in that word.` },
  "quran-stop-signs": { topic: "stop", key: `${shade("stop", "gold")} marks a stop sign, or the letter that carries one.` },
  "madd-rules": { topic: "madd", key: `${shade("stretch", "red")} marks the long vowel that the example is about.` },
  "meem-sakinah-rules": { topic: "meem", key: `${shade("nasal", "green")} marks a hum on the lips and the letter that causes it, ${shade("clear", "gold")} marks a meem you say clearly.` },
  "ghunnah-letters-and-rules": {
    topic: ["noon", "meem", "ghunnah"],
    key: `${shade("nasal", "green")} is a hum of two counts, ${shade("clear", "gold")} is a noon or meem you say clearly and ${shade("merged", "grey")} is a noon that is not heard.`,
  },
  "tajweed-rules-for-beginners": {
    // Each section teaches one rule, so its examples show that rule alone.
    topic: (heading) => ({ noon: "noon", meem: "meem", qalqalah: "echo", ghunnah: "ghunnah", madd: "stretch" })[heading.match(/noon|meem|qalqalah|ghunnah|madd/i)?.[0].toLowerCase()],
    key: `${shade("clear", "gold")} is a noon or meem said clearly, ${shade("nasal", "green")} is a nasal sound, ${shade("merged", "grey")} is not heard, ${shade("echo", "blue")} echoes and ${shade("stretch", "red")} is a long vowel.`,
  },
};

const ZWJ = "\u200d"; // Safari shapes each coloured part on its own; this keeps the letters joined there

/** Quran text as HTML with a class for each rule. */
export function colourWord(text, ...topics) {
  const parts = tajweed(text, ...topics);
  if (!parts.some((part) => part.rule)) return text;
  return parts.map(({ text: letters, rule, joined }, i) => {
    const body = `${joined ? ZWJ : ""}${letters}${parts[i + 1]?.joined ? ZWJ : ""}`;
    return rule ? `<span class="tj-${rule}">${body}</span>` : body;
  }).join("");
}

/** A whole ayah with every rule that changes how it sounds. Long vowels are red only where they are held for more than two counts. */
export const colourAyah = (text) => colourWord(text, "noon", "hum", "ghunnah", "echo", "long");

/** Colours the Arabic of a Tajweed guide by rule and explains the colours above its first section. */
export function colourTajweed(html, slug) {
  const guide = GUIDES[slug];
  if (!guide) return html;
  const [intro, ...sections] = html.split(/(?=<h2\b)/);
  const colour = (section) => {
    const topic = typeof guide.topic === "function" ? guide.topic(section.match(/^<h2\b[^>]*>(.*?)<\/h2>/s)?.[1] ?? "") : guide.topic;
    return topic ? section.replace(/(<span lang="ar"[^>]*>)([^<]+)(<\/span>)/g, (_, open, text, close) => open + colourWord(text, ...[topic].flat()) + close) : section;
  };
  return [colour(intro), `<p class="tajweed-key">In the Arabic examples, ${guide.key}</p>`, ...sections.map(colour)].join("");
}
