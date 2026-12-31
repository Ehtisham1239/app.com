// The lesson plates that stand in for a picture anywhere on the site, and what each one shows.
// They are drawn by scripts/lesson-plates; tests/covers.test.mjs keeps this list equal to the picture manifest.
import { ARTICLE_CARDS, cardAlt } from "./article-cards.js";

const PLATES = {
  ...Object.fromEntries(Object.entries(ARTICLE_CARDS).map(([slug, card]) => ["lesson-" + slug, cardAlt(card)])),
  "fatihah-page": "Surah Al-Fatihah on a page with Tajweed colours: red for long vowels, navy for heavy letters and gold for a clear noon",
  "tajweed-line": "The words min sharri ma khalaq (Quran 113:2) with a teacher's notes: hide the noon, a heavy kha and an echo on the qaf",
  "article-library": "Three study notebooks for Arabic letters, Tajweed and Hifz",
  "course-paths": "Three Quran learning courses: Noorani Qaida, Quran reading and Hifz",
  "hifz-lines": "The first ayah of Surah Al-Kawthar written three times with one more word missing each time, then a blank line to say from memory",
  "word-by-word": "Quran 1:2 written word by word with the meaning under each word: all praise, is for Allah, Lord, of the worlds",
  "tartil": "Quran 73:4 in Arabic with its meaning: recite the Quran slowly and clearly",
  "hadith-intentions": "The hadith Actions are judged by intentions in Arabic, Sahih al-Bukhari 1",
  "hadith-best": "The hadith The best of you are those who learn the Quran and teach it in Arabic, Sahih al-Bukhari 5027",
  "qaida-letters": "The Arabic alphabet written on a green board, with the letter ba picked out in gold",
  "harakat": "The letter ba with its three short vowels, read ba, bi and bu",
  "joining": "The letters ba, ya and ta joined into the Arabic word bayt, a house",
  "sound-pairs": "Four pairs of Arabic letters that learners mix up: sin and sad, ta and heavy ta, ha and deep ha, kaf and qaf",
  "iqra": "The word iqra, Read, the first word of Surah Al-Alaq, 96:1",
  "zidni-ilma": "The dua My Lord, increase me in knowledge in Arabic, Quran 20:114",
  "salam": "The greeting As-salamu alaykum, peace be upon you, in Arabic",
  "chart-ramadan-dates": "Ramadan 2027 at a glance: first fast Monday 8 February, last ten nights from Saturday 27 February, 27th night Friday 5 March, Eid al-Fitr 9 or 10 March",
  "letters-to-ayah": "Bismillah built up in four steps: the letter ba, the first word, two words and the whole line",
  "juz-amma": "The last ten surahs of the Quran in a memorisation list, from An-Nas to Al-Fil, with the first four ticked",
  "arabic-root": "The Arabic root k-t-b and four words made from it: book, writer, desk and library",
  "root-knowledge": "The Arabic root ayn-lam-mim and four words made from it: knowledge, scholar, teacher and known",
  "root-mercy": "The Arabic root ra-ha-mim and three words made from it: mercy, merciful and relatives",
  "week-plan": "A handwritten practice week: lessons on Monday, Wednesday and Friday, ten minutes of practice between them, revision on Saturday and rest on Sunday",
  "siblings": "A handwritten timetable for two children: letters at 5:00, a ten-minute gap at 5:30 and a short passage at 5:40",
  "trial-questions": "A handwritten list of questions for a first Quran lesson: where to start, which rule comes first, what to practise and which days suit",
  "teacher-questions": "A handwritten list of questions for a Quran teacher: ages taught, language, how mistakes are corrected and free times",
  "fees-list": "A handwritten list for comparing Quran class fees: lessons a week, minutes a lesson, price a month and sibling discount",
  "progress-report": "A handwritten progress note: letters the child reads alone, two letters that get mixed up and what to practise this week",
  "lesson-setup": "A handwritten checklist for an online Quran lesson: test the microphone, charge the device, open the lesson link and keep the Qaida beside you",
  "feedback-slip": "A teacher's correction beside Quran 108:1: hold the noon with shaddah for two counts, then read the line again",
  "kids-letters": "Letter cards for children with the first six Arabic letters",
  "clock-usa": "Four digital clocks showing the same moment in New York, Chicago, Denver and Los Angeles: 5, 4, 3 and 2 pm",
  "clock-canada": "Four digital clocks showing the same moment in January in Halifax, Toronto, Calgary and Vancouver: 6, 5, 4 and 3 pm",
  "clock-australia": "Four digital clocks showing the same moment in January in Sydney, Adelaide, Brisbane and Perth: 5, 4:30, 4 and 2 pm",
  "clock-europe": "Three digital clocks showing the same moment in London, Paris and Athens: 4, 5 and 6 pm",
  "clock-uk": "A digital clock showing 5 pm in London",
  "clock-uae": "A digital clock showing 5 pm in Dubai",
  "clock-newzealand": "A digital clock showing 5 pm in Auckland",
  "school-board": "A green board with school work in chalk: a quadratic in brackets, a right-angled triangle, a water molecule and a sentence with its parts named",
};
// Redrawn plates get a new file name, because browsers keep the old pictures. The clocks became digital on 27 Dec 2026.
const REDRAWN = { "clock-usa": "v2", "clock-canada": "v3", "clock-australia": "v2", "clock-europe": "v2", "clock-uk": "v2", "clock-uae": "v2", "clock-newzealand": "v2" };

export const plateVisual = (name) => ({ src: `/images/plates/${name}-${REDRAWN[name] ?? "v1"}-1200.webp`, alt: PLATES[name] });
export const PLATE_NAMES = Object.keys(PLATES);
