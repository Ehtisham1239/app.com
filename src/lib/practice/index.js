// Things to do inside an article: a test, a quiz or a calculator. A search result can give the answer away; it cannot give the reader
// a test, and a test shows them at once whether they know it.
// "before" counts the section headings: the tool stands before that one, after the lesson it belongs to.
const letters = (set, count, before) => ({ tool: "letters", set, before, id: "test-yourself", title: `Test yourself: find all ${count} letters`, invite: `Know them already? Find all ${count}` });

export const ARTICLE_PRACTICE = {
  "ikhfa-letters": letters("ikhfa", 15, 2),
  "izhar-letters": letters("izhar", 6, 1),
  "idgham-letters": letters("idgham", 6, 1),
  "qalqalah-letters": letters("qalqalah", 5, 2),
  "heavy-letters-in-arabic": letters("heavy", 7, 2),
  "sun-and-moon-letters": { ...letters("sun", 14, 2), title: "Test yourself: find the 14 sun letters", invite: "Know them already? Find the 14 sun letters" },
  "noon-sakinah-and-tanween-rules": { tool: "quiz", set: "noon", before: 6, id: "test-yourself", title: "Test yourself: which rule is it?", invite: "Know the four rules? Try ten words from the Quran" },
  "iqlab-letter-and-examples": { tool: "quiz", set: "noon", before: 2, id: "test-yourself", title: "Test yourself: iqlab or another rule?", invite: "Know the rule? Try ten words from the Quran" },
  "meem-sakinah-rules": { tool: "quiz", set: "meem", before: 4, id: "test-yourself", title: "Test yourself: hide it, join it or say it clearly?", invite: "Know the three rules? Try ten words from the Quran" },
  "madd-rules": { tool: "quiz", set: "madd", before: 4, id: "test-yourself", title: "Test yourself: which madd is it?", invite: "Know the kinds? Try ten words from the Quran" },
  "quran-stop-signs": { tool: "quiz", set: "signs", before: 1, id: "test-yourself", title: "Test yourself: what does the sign tell you?", invite: "Know the signs? Try eight of them" },
  "how-many-juz-in-the-quran": { tool: "juz", before: 0, id: "find-your-juz", title: "Which juz is my page or surah in?", invite: "Find the juz of a page or a surah" },
  "how-long-does-hifz-take-online": { tool: "hifz", before: 1, id: "your-hifz-time", title: "Work out your own Hifz time", invite: "Work out how long it would take you" },
  "noorani-qaida-or-quran-reading": { tool: "start", before: 1, id: "check-your-level", title: "Take the check step by step", invite: "Take the check step by step" },
  "how-long-does-it-take-to-read-the-quran": { tool: "time", before: 1, id: "your-own-time", title: "Work out your own time", invite: "Work out your own time" },
};
