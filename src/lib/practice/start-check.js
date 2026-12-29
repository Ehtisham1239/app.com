// "Where should I start?" in five steps. The reader reads aloud, compares, and stops at the first step that does not go well.
// The first three samples are the ones of the article noorani-qaida-or-quran-reading; the two ayat were copied from the Quran text by a script.
export const START_STEPS = [
  { show: "ج خ ح ع غ", ask: "Read these five letters aloud, from right to left.", read: "jim, kha, ḥa, ʿayn, ghayn", stuck: "letters" },
  { show: "بِ تُ جَ سِ", ask: "Now with short vowels.", read: "bi, tu, ja, si", stuck: "vowels" },
  { show: "خَلَقَ نَصَرَ كُتِبَ", ask: "Three words with joined letters.", read: "khalaqa, naṣara, kutiba", stuck: "joined" },
  { show: "وَنَمَارِقُ مَصْفُوفَةٌ", verse: "88:15", ask: "An ayah that few people know by heart. Take your time.", read: "wa namāriqu maṣfūfah", stuck: "reading" },
  { show: "مِن شَرِّ مَا خَلَقَ", verse: "113:2", ask: "Read it, and say what happens to the noon and to the last letter.", read: "min sharri mā khalaq. The noon is hidden before the sheen, with a hum (ikhfa). The qaf echoes when you stop on it (qalqalah).", stuck: "rules" },
];

/** What fits, by the step at which the reader stopped. "course" is the short name of a course on the site. */
export const START_RESULTS = {
  letters: { title: "Noorani Qaida, from the first page", text: "The letters come first, and everything else rests on them. The teacher shows you where each one is made and hears you say it.", courses: [["noorani-qaida", "Noorani Qaida"]], more: ["The 17 lessons of the Qaida", "/blog/noorani-qaida-lessons"] },
  vowels: { title: "Noorani Qaida, from the short vowels", text: "You know the letters. Next come the small signs above and below them, and then the long vowels.", courses: [["noorani-qaida", "Noorani Qaida"]], more: ["All the signs, with examples", "/blog/arabic-harakat"] },
  joined: { title: "Noorani Qaida, the second half", text: "Single letters are fine, and joined ones still slow you down. The second half of the Qaida is about that, so you don’t have to repeat the first.", courses: [["noorani-qaida", "Noorani Qaida"]], more: ["How long the Qaida takes", "/blog/how-long-to-learn-noorani-qaida"] },
  reading: { title: "Quran reading with Tajweed, slowly at first", text: "You can read words, so you don’t need the Qaida again. What is missing is practice with pages you don’t know, and somebody who stops you at the right moment.", courses: [["quran-nazara", "Quran reading with Tajweed"]], more: ["A four-week plan for smoother reading", "/blog/online-quran-reading-improvement-classes-for-adults-and-children"] },
  rules: { title: "Quran reading, now with the rules", text: "You read well. Learn why you hold, merge or echo, one rule at a time, on the lines you read anyway.", courses: [["quran-nazara", "Quran reading with Tajweed"]], more: ["The first five Tajweed rules", "/blog/tajweed-rules-for-beginners"] },
  done: { title: "Hifz, or the meaning of what you read", text: "You read an ayah you didn’t know, and you could name the rules. You can begin to memorise, or learn to understand the words.", courses: [["hifz-quran", "Hifz"], ["quran-translation", "Translation and Tafseer"]], more: ["How long Hifz would take you", "/blog/how-long-does-hifz-take-online#your-hifz-time"] },
};
