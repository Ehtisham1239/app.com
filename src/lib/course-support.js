// Two questions per course, shown when the CMS has none of its own for that course. The published
// CMS rows carry the same words (supabase/migrations/20261225210000_plain_copy.sql).
export const COURSE_QUESTIONS = {
  "noorani-qaida": [
    ["Qaida or Quran reading: which one first?", "If the letters are new, or your child knows them but can’t join them into words, start with Noorani Qaida. If they can already read a short word slowly, Quran reading with Tajweed may suit them better. The teacher hears them read in the trial and tells you."],
    ["Is Noorani Qaida only for children?", "No. Adults use the same Qaida. Tell us whether you are starting from the alphabet or coming back to it after a break, and the teacher finds the right page to begin at in the trial."],
  ],
  "quran-nazara": [
    ["What should I ask the teacher after the trial?", "Ask which mistake they would work on first, what to practise before the next lesson and how you will hear about progress. Then agree the days and the monthly plan with the coordinator."],
    ["How is Tajweed connected to Quran reading?", "Tajweed is how each letter of the Quran should be pronounced. In this course you read from the page, and the teacher explains a rule when it comes up in your line, so you learn both together."],
  ],
  "hifz-quran": [
    ["Can my child do Hifz alongside school?", "Yes. Tell us what the school week looks like. The teacher then plans how much is new (sabaq) and how much is revision, and changes the plan as you go. No finishing date is promised."],
    ["Does everyone finish Hifz in the same time?", "No. It depends on how well you read at the start, how much you revise at home and how many lessons you take each week. The teacher gives you an estimate after hearing you."],
  ],
  "arabic-language": [
    ["Can I start Arabic if I can’t read the script?", "Yes. Complete beginners start with the alphabet and pronunciation. If you also want to read the Quran aloud, ask about Noorani Qaida, which is made for that."],
    ["I can read the Quran but I don’t understand it. Is this the right course?", "Yes, if you want to understand the Arabic itself. Reading the script means you can pronounce the words; this course teaches the vocabulary and grammar behind them. If you would rather go through the meaning in English, look at Quran Translation & Tafseer."],
  ],
  "quran-translation": [
    ["Is Quran Translation the same as Arabic Language?", "No. Here you go through the meaning of the Quran in simple English. The Arabic Language course teaches vocabulary and grammar (Nahw and Sarf), so that you can understand the Arabic yourself."],
    ["Do I have to read Arabic first?", "No. The course is for English speakers with little or no Arabic: you read the translation with your teacher. If you would also like to read the Quran in Arabic, Noorani Qaida is where that begins."],
  ],
  "hadith-translation": [
    ["At what age can a child start?", "Most children can start from about 4½ to 5 years old. Tell us your child’s age and the language they follow best, and the teacher sees in the trial whether the lessons suit them."],
    ["What will my child learn?", "The steps of Wudu and Salah, daily duas, stories of the Prophets and good manners, and selected Hadith with an English translation. Ask the coordinator which topics come first at your child’s age."],
  ],
};

export function supplementalCourseFaqs(slug, existing = []) {
  const known = new Set(existing.map((f) => f.question.trim().toLowerCase()));
  return (COURSE_QUESTIONS[slug] || []).filter(([question]) => !known.has(question.toLowerCase())).map(([question, answer], i) => ({ id: `course-support-${slug}-${i}`, question, answer }));
}
