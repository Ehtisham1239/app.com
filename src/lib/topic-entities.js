// The subjects the college teaches, as entities search engines and AI answers can tie to one meaning. Each sameAs
// is an English Wikipedia article whose address was checked by search on 27 Dec 2026; a subject with no article of
// its own (Noorani Qaida) carries its name only. Add a link here only after checking it the same way.
export const TOPICS = {
  quran: { name: "Quran", sameAs: "https://en.wikipedia.org/wiki/Quran" },
  tajweed: { name: "Tajweed", alternateName: "Tajwid", sameAs: "https://en.wikipedia.org/wiki/Tajwid" },
  noorani: { name: "Noorani Qaida" },
  hifz: { name: "Hifz", alternateName: "Quran memorisation", sameAs: "https://en.wikipedia.org/wiki/Hifz" },
  arabic: { name: "Quranic Arabic", alternateName: "Classical Arabic", sameAs: "https://en.wikipedia.org/wiki/Classical_Arabic" },
  tafsir: { name: "Tafsir", sameAs: "https://en.wikipedia.org/wiki/Tafsir" },
  translation: { name: "Quran translation", sameAs: "https://en.wikipedia.org/wiki/Quran_translations" },
  hadith: { name: "Hadith", sameAs: "https://en.wikipedia.org/wiki/Hadith" },
};

export function topicThing(key) {
  const topic = TOPICS[key];
  if (!topic) return null;
  return { "@type": "Thing", name: topic.name, ...(topic.alternateName ? { alternateName: topic.alternateName } : {}), ...(topic.sameAs ? { sameAs: topic.sameAs } : {}) };
}

const things = (keys) => keys.map(topicThing).filter(Boolean);

// What each course page (and the Tajweed page under /courses/) is about.
const COURSE_TOPICS = {
  "noorani-qaida": ["noorani", "quran"],
  "quran-nazara": ["quran", "tajweed"],
  tajweed: ["tajweed", "quran"],
  "hifz-quran": ["hifz", "quran"],
  "arabic-language": ["arabic"],
  "quran-translation": ["translation", "tafsir", "quran"],
  "hadith-translation": ["hadith"],
};

export function courseTopics(slug) {
  return Object.hasOwn(COURSE_TOPICS, slug) ? things(COURSE_TOPICS[slug]) : [];
}

// Article subjects (ARTICLE_CATEGORIES in constants.js) that name one teaching subject. The others (adults,
// parents, teachers, places) describe the reader, not a subject, and get no entity.
const CATEGORY_TOPICS = {
  "First steps": ["noorani", "quran"],
  Hifz: ["hifz", "quran"],
  "Meaning & Arabic": ["arabic", "tafsir"],
  Tajweed: ["tajweed", "quran"],
};

export function categoryTopics(category) {
  return Object.hasOwn(CATEGORY_TOPICS, category) ? things(CATEGORY_TOPICS[category]) : [];
}

// What the college as a whole teaches (Organization.knowsAbout), plus one area with no single article.
export function collegeKnowsAbout() {
  return [...things(["quran", "tajweed", "noorani", "hifz", "arabic", "tafsir", "translation", "hadith"]), "Islamic studies for children"];
}
