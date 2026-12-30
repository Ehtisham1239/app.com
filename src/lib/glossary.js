// Words families meet in Quran lessons, explained in a sentence or two (owner, 27 Dec 2026: publish the 26 Jan drafts
// now). Every definition restates what OQC's own published article or course page already says, and links to it, so
// the glossary adds no new religious claim. It carries no Quran or hadith text. Academics may refine the wording later.
export const GLOSSARY_PATH = "/glossary";

export const GLOSSARY = [
  { term: "Tajweed", id: "tajweed", text: "The rules for pronouncing every letter of the Quran correctly when you recite. The word means doing something well. It is about reading the Arabic letters properly, not about understanding the language.", href: "/blog/importance-of-reciting-quran-with-tajweed", source: "Why recite the Quran with Tajweed" },
  { term: "Makharij", alias: "makhraj", id: "makharij", text: "The points in the throat, mouth, lips and nose where each Arabic letter sound is formed. One point is a makhraj.", href: "/blog/makharij-explained-for-beginners", source: "Makharij explained for beginners" },
  { term: "Qalqalah", id: "qalqalah", text: "A slight bounce on five letters, qaf, ṭa, ba, jim and dal, when they carry a sukun. In Arabic the word means shaking.", href: "/blog/qalqalah-letters", source: "The qalqalah letters" },
  { term: "Noon sakinah", id: "noon-sakinah", text: "A noon with no vowel on it. What happens to it depends on the next letter: izhar, idgham, iqlab or ikhfa.", href: "/blog/noon-sakinah-and-tanween-rules", source: "Noon sakinah and tanween rules" },
  { term: "Meem sakinah", id: "meem-sakinah", text: "A meem with no vowel on it. Before ba it is hidden in a hum, before another meem the two are joined, and before every other letter it is said clearly.", href: "/blog/meem-sakinah-rules", source: "The three rules of meem sakinah" },
  { term: "Tanween", id: "tanween", text: "The doubled vowel sign at the end of a noun. It follows the same four rules as noon sakinah.", href: "/blog/tanween-in-arabic", source: "Tanween and how to read it" },
  { term: "Izhar", id: "izhar", text: "Reading a noon sakinah or tanween fully clear. It happens before the six throat letters.", href: "/blog/izhar-letters", source: "The six izhar letters" },
  { term: "Idgham", id: "idgham", text: "Merging a noon sakinah or tanween into the next letter, so the noon disappears into it. It happens before the six letters of the word yarmaloon.", href: "/blog/idgham-letters", source: "The six idgham letters" },
  { term: "Iqlab", id: "iqlab", text: "Changing a noon sakinah or tanween to a meem sound before the letter ba.", href: "/blog/iqlab-letter-and-examples", source: "Iqlab with examples" },
  { term: "Ikhfa", id: "ikhfa", text: "Hiding a noon sakinah or tanween in the nose before 15 letters. The tongue never reaches the place of the noon, so only its nasal sound is left.", href: "/blog/ikhfa-letters", source: "The 15 ikhfa letters" },
  { term: "Ghunnah", id: "ghunnah", text: "The nasal sound of noon and meem. A noon or meem with shadda holds it for about two counts.", href: "/blog/ghunnah-letters-and-rules", source: "Ghunnah: the six places where you hum" },
  { term: "Madd", id: "madd", text: "Lengthening a vowel. A natural madd, with alif, waw or ya, lasts two counts; some madd rules, such as madd before a hamza, need more. Your teacher shows which length you are learning.", href: "/blog/madd-rules", source: "Madd rules, with every kind in one table" },
  { term: "Heavy letters", alias: "tafkhim", id: "heavy-letters", text: "Seven letters that are always read with a full, heavy sound: kha, ṣad, ḍad, ghayn, ṭa, qaf and ẓa, remembered by the phrase khuṣṣa ḍaghṭin qiẓ.", href: "/blog/heavy-letters-in-arabic", source: "Heavy letters in Arabic" },
  { term: "Harakat", alias: "vowel signs", id: "harakat", text: "The small signs above and below Arabic letters that tell you the vowel. There are three: fatha (a), kasra (i) and damma (u).", href: "/blog/arabic-harakat", source: "Fatha, kasra, damma and the other signs" },
  { term: "Sun and moon letters", id: "sun-and-moon-letters", text: "The two groups of Arabic letters, fourteen each. Before a moon letter you say the l of al-, as in al-qamar. Before a sun letter you leave the l out and double the letter, as in ash-shams.", href: "/blog/sun-and-moon-letters", source: "Sun and moon letters" },
  { term: "Quran stop signs", id: "stop-signs", text: "Small signs above the line in the Quran that show where to stop, where you may stop or continue, and where not to stop.", href: "/blog/quran-stop-signs", source: "Quran stop signs" },
  { term: "Noorani Qaida", id: "noorani-qaida", text: "A beginner’s book of the Arabic letters, short vowels and joined words, read aloud with a teacher before moving on to reading the Quran.", href: "/courses/noorani-qaida", source: "The Noorani Qaida course" },
  { term: "Nazra", alias: "Nazara", id: "nazra", text: "Reading the Quran aloud from the page with a teacher, working on letter sounds, fluency and the Tajweed rules you meet in your reading.", href: "/courses/quran-nazara", source: "Quran reading with Tajweed (Nazara)" },
  { term: "Hifz", id: "hifz", text: "Memorising the Quran. A Hifz routine balances new verses with revision of recent and older ones.", href: "/courses/hifz-quran", source: "The Hifz course" },
  { term: "Hafiz", alias: "hafiza", id: "hafiz", text: "A person who has memorised the whole Quran and can recite it without looking at the page. A woman is called a hafiza.", href: "/blog/hafiz-meaning", source: "What is a hafiz?" },
  { term: "Sabaq", id: "sabaq", text: "The new portion a Hifz student memorises today.", href: "/blog/sabaq-sabqi-manzil-explained", source: "Sabaq, sabqi and manzil explained" },
  { term: "Sabqi", id: "sabqi", text: "Revision of the most recent Hifz lessons, usually the last few days or weeks, which are still fragile.", href: "/blog/sabaq-sabqi-manzil-explained", source: "Sabaq, sabqi and manzil explained" },
  { term: "Manzil", id: "manzil", text: "Revision of everything memorised before the sabqi portion.", href: "/blog/sabaq-sabqi-manzil-explained", source: "Sabaq, sabqi and manzil explained" },
  { term: "Juz", id: "juz", text: "One of the thirty parts of the Quran, of nearly equal length, so a reader can finish the whole Quran in a month. In the common 604-page Madinah print a juz is about 20 pages.", href: "/blog/how-many-juz-in-the-quran", source: "How many juz are in the Quran?" },
  { term: "Ijazah", id: "ijazah", text: "A permission. A teacher gives it to a student who has recited the Quran to them correctly, usually from beginning to end, and it allows the student to teach that recitation.", href: "/blog/ijazah-and-hafs-an-asim", source: "What is an ijazah?" },
  { term: "Tafseer", alias: "Tafsir", id: "tafseer", text: "Explanation of the Quran: how people who spent their lives with it have understood its verses, and why translators do not always choose the same word.", href: "/blog/online-tafseer-classes-what-you-learn", source: "Online Tafseer classes: what you learn" },
];

// schema.org DefinedTermSet, so search engines and AI answers can read each term with its definition.
export function glossarySchema(siteUrl) {
  const url = `${siteUrl}${GLOSSARY_PATH}`;
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${url}#terms`,
    name: "Quran learning glossary",
    url,
    inLanguage: "en",
    hasDefinedTerm: GLOSSARY.map((entry) => ({
      "@type": "DefinedTerm",
      "@id": `${url}#${entry.id}`,
      name: entry.term,
      ...(entry.alias ? { alternateName: entry.alias } : {}),
      description: entry.text,
      url: `${url}#${entry.id}`,
      inDefinedTermSet: `${url}#terms`,
      subjectOf: `${siteUrl}${entry.href}`,
    })),
  };
}
